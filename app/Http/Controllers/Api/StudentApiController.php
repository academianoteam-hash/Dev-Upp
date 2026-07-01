<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Student;

class StudentApiController extends Controller
{
    public function dashboard(Request $request)
    {
        $user = $request->user();
        if (!$user->isStudent()) {
            return response()->json(['status' => 'error', 'message' => 'Unauthorized'], 403);
        }

        $student = $user->student;
        if (!$student) {
            return response()->json(['status' => 'error', 'message' => 'Student record not found'], 404);
        }

        // Get groups
        $groups = $student->groups()->with('course')->get();

        // Get recent invoices
        $invoices = $student->invoices()->latest()->take(5)->get();

        // Get recent attendances
        $attendances = $student->attendances()->with('session')->latest()->take(5)->get();

        // Payment status
        $paymentStatus = $student->payment_status;

        return response()->json([
            'status' => 'success',
            'data' => [
                'student' => $student,
                'groups' => $groups,
                'invoices' => $invoices,
                'attendances' => $attendances,
                'payment_status' => $paymentStatus,
                'total_paid' => $student->total_paid,
                'total_due' => $student->total_due,
            ]
        ]);
    }

    public function schedule(Request $request)
    {
        $user = $request->user();
        if (!$user->isStudent()) {
            return response()->json(['status' => 'error', 'message' => 'Unauthorized'], 403);
        }

        $student = $user->student;
        $group_ids = $student->groups()->pluck('groups.group_id');

        // This assumes there's a Schedule model related to Group
        // Let's just return the groups for now since Schedule logic might be custom
        $groups = $student->groups()->with(['schedules', 'course'])->get();

        return response()->json([
            'status' => 'success',
            'data' => [
                'schedule' => $groups
            ]
        ]);
    }
}
