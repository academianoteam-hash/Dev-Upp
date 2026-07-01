<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\URL;
use Symfony\Component\HttpFoundation\StreamedResponse;

use Inertia\Inertia;

class VideoController extends Controller
{
    public function engagementDashboard(Request $request)
    {
        $videos = \App\Models\Video::with(['session.group.course', 'session.group.teacher'])
            ->latest()
            ->get()
            ->map(function ($video) {
                $totalStudents = DB::table('student_group')
                    ->where('group_id', $video->group_id)
                    ->count();

                $watchData = DB::table('video_progress')
                    ->where('video_id', $video->id)
                    ->get();

                $completedCount = $watchData->filter(fn($row) => $row->is_completed)->count();
                $avgProgress = $watchData->avg('watched_percentage') ?? 0;

                return [
                    'id' => $video->id,
                    'title' => $video->title,
                    'session_topic' => $video->session?->topic,
                    'group_name' => $video->session?->group?->group_name,
                    'course_name' => $video->session?->group?->course?->course_name,
                    'teacher_name' => $video->session?->group?->teacher?->teacher_name,
                    'total_students' => $totalStudents,
                    'watched_students' => $watchData->count(),
                    'completed_students' => $completedCount,
                    'average_progress' => round($avgProgress, 1),
                    'created_at' => $video->created_at->format('Y-m-d H:i'),
                ];
            });

        return Inertia::render('Videos/EngagementDashboard', [
            'videos' => $videos
        ]);
    }

    public function videoDetails($id)
    {
        $video = \App\Models\Video::with(['session.group'])->findOrFail($id);
        
        $students = DB::table('students as s')
            ->join('student_group as sg', 's.student_id', '=', 'sg.student_id')
            ->leftJoin('video_progress as vp', function($join) use ($id) {
                $join->on('s.user_id', '=', 'vp.user_id')
                     ->where('vp.video_id', '=', $id);
            })
            ->where('sg.group_id', $video->group_id)
            ->select(
                's.student_name',
                'vp.watched_percentage',
                'vp.is_completed',
                'vp.last_watched_at',
                'vp.watched_segments'
            )
            ->get()
            ->map(function($student) {
                $student->watched_segments = $student->watched_segments ? json_decode($student->watched_segments) : [];
                return $student;
            });

        return response()->json([
            'video' => $video,
            'students' => $students
        ]);
    }

    public function store(Request $request, $sessionId)
    {
        // Increase memory limit for handling large video uploads
        ini_set('memory_limit', '512M');

        $request->validate([
            'video' => 'required_if:provider,local|mimes:mp4,mov,avi,wmv,flv,mkv|max:1024000', // 1GB max
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'provider' => 'required|in:local,youtube',
            'youtube_url' => 'required_if:provider,youtube|nullable|url',
        ]);

        try {
            DB::beginTransaction();

            $session = DB::table('sessions')
                ->where('uuid', $sessionId)
                ->orWhere('session_id', $sessionId)
                ->first();
                
            if (! $session) {
                return back()->with('error', 'Session not found.');
            }

            $provider = $request->input('provider', 'local');
            $filePath = null;
            $status = 'processing';
            $streamType = 'mp4';

            if ($provider === 'youtube') {
                $filePath = $request->youtube_url;
                $status = 'ready';
                $streamType = 'youtube';
            } else {
                $file = $request->file('video');
                $fileName = time().'_'.$file->getClientOriginalName();
                $filePath = $file->storeAs('secure_videos', $fileName, 'local');
            }

            $video = \App\Models\Video::create([
                'session_id' => $session->session_id,
                'group_id' => $session->group_id,
                'title' => $request->title,
                'description' => $request->description,
                'file_path' => $filePath,
                'provider' => $provider,
                'stream_type' => $streamType,
                'status' => $status,
            ]);
            
            $videoId = $video->id;

            DB::commit();

            if ($provider === 'local') {
                $this->processVideo($videoId);
                return back()->with('success', 'Video uploaded and processing.');
            }

            return back()->with('success', 'YouTube video added successfully.');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Video creation failed: '.$e->getMessage());

            return back()->with('error', 'Failed to add video: '.$e->getMessage());
        }
    }

    protected function processVideo($videoId)
    {
        $video = DB::table('videos')->where('id', $videoId)->first();
        if (!$video) {
            return;
        }

        $inputPath = Storage::disk('local')->path($video->file_path);
        $videoDir = dirname($video->file_path);
        $hlsBaseName = 'hls_' . $videoId;
        $hlsFolder = $videoDir . '/' . $hlsBaseName;
        $hlsPath = Storage::disk('local')->path($hlsFolder);

        if (!file_exists($hlsPath)) {
            mkdir($hlsPath, 0755, true);
        }

        // 1. Generate Encryption Key
        $encryptionKey = random_bytes(16);
        $keyFileName = 'video.key';
        $keyFilePath = $hlsPath . '/' . $keyFileName;
        file_put_contents($keyFilePath, $encryptionKey);

        // 2. Create Key Info file for FFmpeg
        // Format: key_uri \n key_path \n iv(optional)
        $keyUri = route('student.secure_video.key', ['video_id' => $videoId]);
        $keyInfoContent = "$keyUri\n$keyFilePath";
        $keyInfoPath = $hlsPath . '/key.info';
        file_put_contents($keyInfoPath, $keyInfoContent);

        // 3. Generate HLS using FFmpeg with Encryption (High Quality)
        $playlistFileName = 'playlist.m3u8';
        $playlistPath = $hlsPath . '/' . $playlistFileName;
        
        // Preserve original resolution, use comfortable crf of 23 for good quality vs size
        $ffmpegCmd = "ffmpeg -i " . escapeshellarg($inputPath) . " " .
                     "-profile:v high -level 4.0 -preset fast -crf 23 -start_number 0 -hls_time 10 -hls_list_size 0 " .
                     "-hls_key_info_file " . escapeshellarg($keyInfoPath) . " " .
                     "-f hls " . escapeshellarg($playlistPath) . " 2>&1";
        
        exec($ffmpegCmd, $output, $returnCode);

        // 4. Generate Thumbnail
        $thumbnailName = $hlsBaseName . '_thumb.jpg';
        $thumbnailPath = 'videos/thumbnails/' . $thumbnailName;
        $thumbnailFullPath = storage_path('app/public/' . $thumbnailPath);

        if (!file_exists(storage_path('app/public/videos/thumbnails'))) {
            mkdir(storage_path('app/public/videos/thumbnails'), 0755, true);
        }

        $thumbCmd = "ffmpeg -i " . escapeshellarg($inputPath) . " -ss 00:00:01 -vframes 1 " . escapeshellarg($thumbnailFullPath) . " 2>&1";
        exec($thumbCmd, $thumbOutput, $thumbReturnCode);

        if ($returnCode === 0) {
            DB::table('videos')->where('id', $videoId)->update([
                'thumbnail_url' => $thumbnailPath,
                'status' => 'ready',
                'stream_type' => 'hls',
                'hls_metadata' => json_encode([
                    'playlist' => $hlsFolder . '/' . $playlistFileName,
                    'key_file' => $hlsFolder . '/' . $keyFileName,
                ]),
                'updated_at' => now(),
            ]);
            
            // Optional: Delete original large MP4 to save space
            // Storage::disk('local')->delete($video->file_path);
        } else {
            Log::error("HLS conversion failed for video $videoId: " . implode("\n", $output));
            DB::table('videos')->where('id', $videoId)->update([
                'status' => 'error',
                'updated_at' => now(),
            ]);
        }

        // Clean up key info file
        if (file_exists($keyInfoPath)) unlink($keyInfoPath);
    }

    public function destroy($id)
    {
        $video = DB::table('videos')->where('id', $id)->first();
        if (! $video) {
            return back()->with('error', 'Video not found.');
        }

        Storage::disk('local')->delete($video->file_path);
        if ($video->thumbnail_url) {
            Storage::disk('public')->delete($video->thumbnail_url);
        }

        DB::table('videos')->where('id', $id)->delete();

        return back()->with('success', 'Video deleted successfully.');
    }

    /**
     * Generate a temporary signed URL to stream the video securely
     */
    public function getSignedUrl($videoId)
    {
        $user = auth()->user();
        if (!$user) abort(403);

        $video = DB::table('videos')->where('id', $videoId)->first();
        if (!$video) abort(404);

        // Verify access permissions
        $this->authorizeVideoAccess($user, $video);

        if ($video->provider === 'youtube') {
            return response()->json([
                'url' => $video->file_path,
                'provider' => 'youtube'
            ]);
        }

        // Generate a URL valid for 6 hours (to cover long videos and pausing)
        $url = URL::temporarySignedRoute(
            'student.secure_video.stream',
            now()->addHours(6),
            ['video_id' => $videoId]
        );

        return response()->json([
            'url' => $url,
            'provider' => 'local'
        ]);
    }

    protected function authorizeVideoAccess($user, $video)
    {
        if ($user->isAdmin() || $user->isTeacher()) return true;

        $student = DB::table('students')->where('user_id', $user->id)->first();
        if (!$student) abort(403);

        $isMember = DB::table('group_user')
            ->where('group_id', $video->group_id)
            ->where('user_id', $user->id)
            ->exists();

        if (!$isMember) {
            $hasBooking = DB::table('bookings')
                ->where('student_id', $student->student_id)
                ->where('session_id', $video->session_id)
                ->where('payment_status', 'completed')
                ->exists();

            if (!$hasBooking) abort(403, 'You do not have access to this video.');
        }

        return true;
    }

    /**
     * Stream a secure video playlist or segment
     */
    public function stream(Request $request, $videoId)
    {
        // 1. Initial Validation
        if (!request()->hasValidSignature()) {
            abort(403, 'Invalid or expired video stream link.');
        }

        $user = auth()->user();
        if (!$user) abort(403);

        $video = DB::table('videos')->where('id', $videoId)->first();
        if (!$video) abort(404);

        $this->authorizeVideoAccess($user, $video);

        // 2. Anti-download Referer Check
        $referer = request()->headers->get('referer');
        $host = request()->getHost();
        if (!$referer || parse_url($referer, PHP_URL_HOST) !== $host) {
             $fetchDest = request()->headers->get('Sec-Fetch-Dest');
             if ($fetchDest === 'document' || $fetchDest === 'empty' || !$fetchDest) {
                 abort(403, 'Direct access to video stream is not allowed.');
             }
        }

        // 3. Handle HLS vs MP4
        if ($video->stream_type === 'hls') {
            $metadata = json_decode($video->hls_metadata, true);
            $segment = $request->query('segment');
            
            if ($segment) {
                // Return HLS Segment (.ts file)
                $path = dirname($metadata['playlist']) . '/' . $segment;
                if (!Storage::disk('local')->exists($path)) abort(404);
                return response()->file(Storage::disk('local')->path($path));
            } else {
                // Return M3U8 Playlist
                $path = $metadata['playlist'];
                if (!Storage::disk('local')->exists($path)) abort(404);
                
                $content = Storage::disk('local')->get($path);
                
                // Dynamically update segment URLs to include the signature for the segments themselves
                // actually we can just make segments route too, but easier is to link them here
                // We'll rewrite the .ts lines to include the signature.
                $lines = explode("\n", $content);
                foreach ($lines as &$line) {
                    // Fix hardcoded localhost key URIs from local development
                    if (str_starts_with($line, '#EXT-X-KEY:')) {
                        $line = preg_replace('/URI="[^"]+"/', 'URI="' . route('student.secure_video.key', ['video_id' => $videoId]) . '"', $line);
                    }

                    if (str_ends_with(trim($line), '.ts')) {
                        $segmentName = trim($line);
                        $line = \Illuminate\Support\Facades\URL::temporarySignedRoute(
                            'student.secure_video.stream',
                            \Carbon\Carbon::createFromTimestamp($request->query('expires')),
                            [
                                'video_id' => $videoId,
                                'segment' => $segmentName
                            ]
                        );
                    }
                }
                $content = implode("\n", $lines);

                return response($content, 200, [
                    'Content-Type' => 'application/x-mpegURL',
                    'Cache-Control' => 'no-cache',
                ]);
            }
        }

        // 4. Fallback: Legacy MP4 Streaming (Old Logic)
        $disk = str_starts_with($video->file_path, 'secure_videos/') ? 'local' : 'public';
        $path = $video->file_path;

        if (!Storage::disk($disk)->exists($path)) abort(404);

        $absolutePath = Storage::disk($disk)->path($path);
        return response()->file($absolutePath, [
            'Content-Type' => mime_content_type($absolutePath) ?: 'video/mp4',
            'Accept-Ranges' => 'bytes',
        ]);
    }

    /**
     * Deliver the encryption key securely
     */
    public function getKey(Request $request, $videoId)
    {
        // Require a valid signed request for the key too
        // We'll use the same signature as the main playlist for simplicity, 
        // OR the JS player will need to fetch a new one. 
        // For now, let's just check Auth and ownership.
        
        $user = auth()->user();
        if (!$user) abort(403);

        $video = DB::table('videos')->where('id', $videoId)->first();
        if (!$video) abort(404);

        $this->authorizeVideoAccess($user, $video);

        $metadata = json_decode($video->hls_metadata, true);
        if (!$metadata || !isset($metadata['key_file'])) abort(404);

        $path = $metadata['key_file'];
        if (!Storage::disk('local')->exists($path)) abort(404);

        return response(Storage::disk('local')->get($path), 200, [
            'Content-Type' => 'application/octet-stream',
            'Cache-Control' => 'no-cache, private',
        ]);
    }
}
