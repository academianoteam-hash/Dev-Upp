<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\VideoProgress;
use App\Traits\StudentAccess;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use App\Support\OptionalUuid;

class VideoProgressController extends Controller
{
    use StudentAccess;

    /**
     * Record a secure heartbeat from the video player.
     */
    public function heartbeat(Request $request, $video_id)
    {
        /** @var \App\Models\User $user */
        $user = $this->currentUser();

        if (! $user || ! $user->isStudent()) {
            // Admin or Teacher viewing the video - just acknowledge
            return response()->json(['success' => true, 'message' => 'Heartbeat ignored for non-student']);
        }

        $student = $this->currentStudent();

        if (! $student) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }
        $video = OptionalUuid::applyIdOrUuidFilter(\App\Models\Video::query(), 'id', 'videos', $video_id)->first();
        if (!$video) {
            return response()->json(['error' => 'Video not found'], 404);
        }


        $request->validate([
            'current_position' => 'required|numeric|min:0',
            'is_completed' => 'sometimes|boolean'
        ]);

        $currentPosition = (int) $request->current_position;
        $isCompleted = $request->boolean('is_completed', false);

        $progress = VideoProgress::query()->firstOrCreate(
            ['student_id' => $student->student_id, 'video_id' => $video->id],
            [
                'watched_seconds' => 0,
                'watched_segments' => [],
                'last_position' => 0,
                'is_completed' => false,
                'last_heartbeat_at' => null
            ]
        );

        $now = now();
        $timeSinceLastHeartbeat = $progress->last_heartbeat_at ? $now->diffInSeconds($progress->last_heartbeat_at) : null;

        // 1. Concurrent Device / IP Restriction (Rate Limiting)
        $currentIp = $request->ip();
        
        // 30 second threshold for "currently active"
        if ($timeSinceLastHeartbeat !== null && $timeSinceLastHeartbeat <= 30) {
            if ($progress->active_ip && $progress->active_ip !== $currentIp && $currentIp !== '127.0.0.1') {
                return response()->json([
                    'error' => 'Concurrent stream detected. You can only watch this video on one device at a time.'
                ], 429);
            }
        }
        
        // Anti-cheat verification
        // Only credit time if:
        // 1. We have a previous heartbeat
        // 2. The time since last heartbeat is reasonable (e.g. <= 15 seconds)
        // 3. The position change matches roughly the time elapsed
        if ($timeSinceLastHeartbeat !== null && $timeSinceLastHeartbeat <= 15) {
            $positionDelta = $currentPosition - $progress->last_position;
            
            // Allow processing if they moved forward natively (accounting for up to 3 seconds buffer)
            if ($positionDelta > 0 && $positionDelta <= ($timeSinceLastHeartbeat + 3)) {
                $progress->watched_seconds += $positionDelta;
                
                // Track granular segments
                $segments = $progress->watched_segments ?: [];
                $start = $progress->last_position;
                $end = $currentPosition;

                $newSegment = [$start, $end];
                $mergedSegments = [];
                $inserted = false;

                foreach ($segments as $segment) {
                    // Check if new segment overlaps or is adjacent to current segment
                    if ($newSegment[1] < $segment[0]) {
                        // New segment is before current
                        if (!$inserted) {
                            $mergedSegments[] = $newSegment;
                            $inserted = true;
                        }
                        $mergedSegments[] = $segment;
                    } elseif ($newSegment[0] > $segment[1]) {
                        // New segment is after current
                        $mergedSegments[] = $segment;
                    } else {
                        // Overlap - merge
                        $newSegment[0] = min($newSegment[0], $segment[0]);
                        $newSegment[1] = max($newSegment[1], $segment[1]);
                    }
                }

                if (!$inserted) {
                    $mergedSegments[] = $newSegment;
                }

                $progress->watched_segments = $mergedSegments;

                // Calculate total watched seconds from merged segments
                $totalSeconds = 0;
                foreach ($mergedSegments as $seg) {
                    $totalSeconds += ($seg[1] - $seg[0]);
                }
                $progress->watched_seconds = $totalSeconds;

                // Calculate and update watched percentage if video duration is known
                if (isset($video->duration) && $video->duration > 0) {
                    $progress->watched_percentage = min(100, ($totalSeconds / $video->duration) * 100);
                    if ($progress->watched_percentage >= 95) {
                        $progress->is_completed = true;
                    }
                }
            }
        }

        $progress->active_ip = $currentIp;
        $progress->last_position = $currentPosition;
        $progress->last_heartbeat_at = $now;
        
        if ($isCompleted) {
            $progress->is_completed = true;
        }

        $progress->save();

        return response()->json([
            'success' => true,
            'watched_seconds' => $progress->watched_seconds,
            'watched_segments' => $progress->watched_segments,
            'last_position' => $progress->last_position,
        ]);
    }

    public function showEngagement($videoId)
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();
        if (!$user->isAdmin() && !$user->isTeacher()) {
            abort(403);
        }

        $video = DB::table('videos')->where('id', '=', $videoId)->first();
        if (!$video) abort(404);

        return Inertia::render('Videos/EngagementDashboard', [
            'videoId' => $videoId
        ]);
    }

    public function index()
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();
        if (!$user) return redirect()->route('login');
        
        return Inertia::render('Videos/Index');
    }

    public function getEngagement($videoId)
    {
        /** @var \App\Models\User $user */
        $user = auth()->user();
        if (!$user || (!$user->isAdmin() && !$user->isTeacher())) {

            abort(403);
        }

        $video = DB::table('videos')->where('id', '=', $videoId)->first();
        if (!$video) abort(404);

        $engagement = VideoProgress::query()->where('video_id', '=', $videoId)
            ->with(['student' => function($query) {
                /** @var \Illuminate\Database\Eloquent\Builder $query */
                $query->select('student_id', 'student_name', 'user_id');
            }])
            ->get();

        return response()->json([
            'video' => $video,
            'engagement' => $engagement
        ]);
    }
}
