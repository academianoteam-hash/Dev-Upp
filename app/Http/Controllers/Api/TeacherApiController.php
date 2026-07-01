<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Teacher;

class TeacherApiController extends Controller
{
    public function dashboard(Request $request)
    {
        $user = $request->user();
        if (!$user->isTeacher()) {
            return response()->json(['status' => 'error', 'message' => 'Unauthorized'], 403);
        }

        $teacher = $user->teacher;
        if (!$teacher) {
            return response()->json(['status' => 'error', 'message' => 'Teacher record not found'], 404);
        }

        // Get groups assigned to teacher
        $groups = $teacher->groups()->with('course')->get();

        // Get recent sessions
        $sessions = $teacher->sessions()->latest('session_date')->take(5)->get();

        return response()->json([
            'status' => 'success',
            'data' => [
                'teacher' => $teacher,
                'groups' => $groups,
                'recent_sessions' => $sessions
            ]
        ]);
    }

    public function groups(Request $request)
    {
        $user = $request->user();
        if (!$user->isTeacher()) {
            return response()->json(['status' => 'error', 'message' => 'Unauthorized'], 403);
        }

        $teacher = $user->teacher;
        $groups = $teacher->groups()->with(['course', 'students'])->get();

        return response()->json([
            'status' => 'success',
            'data' => [
                'groups' => $groups
            ]
        ]);
    }
}
