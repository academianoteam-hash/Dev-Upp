<?php

namespace App\Http\Controllers;

use App\Models\AttendanceToken;
use App\Models\Session;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Support\OptionalUuid;

class SessionAttendanceController extends Controller
{
    /**
     * Get the first 3 octets of an IP address to represent the local subnet.
     * Works for IPv4. For IPv6 or localhost, it falls back to the full IP.
     */
    private function getSubnet($ip)
    {
        if ($ip === '127.0.0.1' || $ip === '::1') {
            return 'localhost';
        }
        
        $parts = explode('.', $ip);
        if (count($parts) === 4) {
            return $parts[0] . '.' . $parts[1] . '.' . $parts[2];
        }
        
        return $ip; // Fallback for IPv6 or unusual formats
    }

    /**
     * Open the attendance window for a session, binding it to the teacher's current WiFi subnet.
     */
    public function openAttendanceWindow(Request $request, Session $session)
    {
        if (!Auth::user()->hasRole(['teacher', 'admin', 'super-admin'])) {
            return response()->json(['error' => 'Unauthorized. Only authorized staff can open attendance.'], 403);
        }

        $teacherIp = $request->ip();
        $subnet = $this->getSubnet($teacherIp);

        $token = AttendanceToken::updateOrCreate(
            ['session_id' => $session->session_id ?? $session->id],
            [
                'teacher_subnet' => $subnet,
                'is_open' => true,
                'opened_at' => now(),
                'closed_at' => null,
            ]
        );

        return response()->json([
            'success' => true,
            'is_open' => true,
            'teacher_subnet' => $subnet,
            'message' => 'Attendance window opened successfully on your current network.',
        ]);
    }

    /**
     * Close the attendance window for a session.
     */
    public function closeAttendanceWindow(Request $request, Session $session)
    {
        if (!Auth::user()->hasRole(['teacher', 'admin', 'super-admin'])) {
            return response()->json(['error' => 'Unauthorized.'], 403);
        }

        AttendanceToken::updateOrCreate(
            ['session_id' => $session->session_id ?? $session->id],
            [
                'is_open' => false,
                'closed_at' => now(),
            ]
        );

        return response()->json([
            'success' => true,
            'is_open' => false,
            'message' => 'Attendance window closed.',
        ]);
    }

    /**
     * Get the current status of the attendance window (used by teacher UI to poll).
     */
    public function getAttendanceWindowStatus(Session $session)
    {
        if (!Auth::user()->hasRole(['teacher', 'admin', 'super-admin'])) {
            return response()->json(['error' => 'Unauthorized.'], 403);
        }

        $token = AttendanceToken::where('session_id', $session->session_id ?? $session->id)->first();
        
        $presentCount = \App\Models\Attendance::where('session_id', $session->session_id ?? $session->id)
            ->where('status', 'present')
            ->count();

        return response()->json([
            'is_open' => $token ? $token->is_open : false,
            'teacher_subnet' => $token ? $token->teacher_subnet : null,
            'present_count' => $presentCount,
        ]);
    }

    /**
     * Student checks in. Validates if student's IP is on the same subnet as the open window.
     */
    public function checkInViaWifi(Request $request, $session_id)
    {
        $sessionQuery = Session::query();
        $session = OptionalUuid::applyIdOrUuidFilter($sessionQuery, 'session_id', 'sessions', $session_id)->firstOrFail();

        $user = Auth::user();

        // 1. Ensure caller is a Student
        if (! $user->isStudent() || ! $user->student) {
            return response()->json(['error' => 'Only enrolled students can check in.'], 403);
        }

        // 1.1 Secure Check: Is this session today?
        $now = now('Africa/Cairo');
        $sessionDate = \Carbon\Carbon::parse($session->session_date);
        
        if (!$sessionDate->isSameDay($now)) {
            \Log::info('Check-in failed: Not today. Session date: ' . $session->session_date . ', Now (Cairo): ' . $now->toDateString());
            return response()->json(['error' => 'يمكنك تسجيل الحضور فقط في نفس يوم الحصة.'], 400);
        }

        // 1.2 Secure Check: Has the session window definitively closed?
        // We use the same end time logic as the dashboard (start_time + 4 hours buffer for safety)
        $sessionStart = \Carbon\Carbon::parse($session->session_date, 'Africa/Cairo')->setTimeFromTimeString($session->start_time);
        $sessionEnd = (clone $sessionStart)->addHours(4); // 4 hours window

        if ($now->gt($sessionEnd)) {
             \Log::info('Check-in failed: Window closed. Session end: ' . $sessionEnd->toDateTimeString() . ', Now (Cairo): ' . $now->toDateTimeString());
             return response()->json(['error' => 'عذراً، لقد انتهى الوقت المسموح به لتسجيل الحضور لهذه الحصة.'], 400);
        }

        // 2. Check if attendance window is open
        $windowInfo = AttendanceToken::where('session_id', $session->session_id ?? $session->id)->first();

        if (!$windowInfo || !$windowInfo->is_open) {
            \Log::info('Check-in failed: Window not open (or missing token). Session ID: ' . ($session->session_id ?? $session->id));
            return response()->json(['error' => 'نافذة تسجيل الحضور مغلقة حالياً. يرجى طلب فتحها من الأستاذ.'], 400);
        }

        // 3. Proximity Check via Subnet
        if ($session->requires_proximity) {
            $studentIp = $request->ip();
            $studentSubnet = $this->getSubnet($studentIp);

            if ($studentSubnet !== $windowInfo->teacher_subnet) {
                // Not on same subnet
                return response()->json([
                    'error' => 'يجب أن تكون متصلاً بنفس شبكة الواي فاي (WiFi) المتصل بها الأستاذ لتتمكن من تسجيل الحضور.'
                ], 403);
            }
        }

        $studentId = $user->student->student_id ?? $user->student->id;

        // 4. Group Enrollment Validation
        $isEnrolled = \App\Models\StudentGroup::where('student_id', $studentId)
            ->where('group_id', $session->group_id)
            ->exists();

        if (!$isEnrolled) {
            // Backup check via group_users if student_groups relation is structured differently
            $isEnrolledBackup = \App\Models\GroupUser::where('user_id', $user->id)
                ->where('group_id', $session->group_id)
                ->exists();
                
            if (!$isEnrolledBackup) {
                return response()->json(['error' => 'You are not enrolled in the group assigned to this session.'], 403);
            }
        }

        $sessionId = $session->session_id ?? $session->id;
        $clientIp = $request->ip();

        // 5. IP Abuse Prevention
        $duplicateAttendance = \App\Models\Attendance::where('session_id', $sessionId)
            ->where('ip_address', $clientIp)
            ->where('student_id', '!=', $studentId)
            ->first();

        if ($duplicateAttendance && $clientIp !== '127.0.0.1') {
            \Log::warning("WiFi Check-in Blocked (Duplicate IP): IP $clientIp already used by someone else for session {$sessionId}.");
            return response()->json([
                'error' => 'عذراً، لقد تم تسجيل الحضور مسبقاً من هذا الجهاز الثابت لطالب آخر. يرجى استخدام جهازك الخاص.'
            ], 403);
        }

        // 6. Duplicate Check
        $existingAttendance = \App\Models\Attendance::where('session_id', $sessionId)
            ->where('student_id', $studentId)
            ->first();

        if ($existingAttendance) {
            if ($existingAttendance->status === 'present') {
                return response()->json(['message' => 'لقد تم تسجيل حضورك مسبقاً.']);
            }
            
            $existingAttendance->update([
                'status' => 'present',
                'ip_address' => $clientIp,
                'recorded_by' => $user->id,
                'recorded_at' => now()
            ]);
            return response()->json(['message' => 'تم تحديث حالة حضورك إلى "حاضر".']);
        }

        // 6. Record Initial Attendance
        \App\Models\Attendance::create([
            'session_id' => $sessionId,
            'student_id' => $studentId,
            'status' => 'present',
            'ip_address' => $clientIp,
            'notes' => 'Logged via WiFi Local Network Subnet match',
            'recorded_by' => $user->id,
            'recorded_at' => now(),
        ]);

        return response()->json(['message' => 'تم تسجيل الحضور بنجاح!']);
    }

    /**
     * Student marks attendance remotely (when proximity is not required).
     */
    public function markRemoteAttendance(Request $request, Session $session)
    {
        // Reuse the logic from checkInViaWifi but we can bypass subnet if preferred
        // For now, let's keep it consistent: checkInViaWifi already handles both
        return $this->checkInViaWifi($request, $session);
    }
}
