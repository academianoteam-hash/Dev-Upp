<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Student;

class ParentApiController extends Controller
{
    // A simple endpoint to get student info for a parent using a student code or phone
    public function studentInfo(Request $request)
    {
        $request->validate([
            'student_id' => 'required|exists:students,student_id'
        ]);

        // Note: You should add authorization logic here (e.g., parent linking code)
        
        $student = Student::with(['groups', 'attendances', 'invoices'])->find($request->student_id);

        if (!$student) {
            return response()->json(['status' => 'error', 'message' => 'Student not found'], 404);
        }

        return response()->json([
            'status' => 'success',
            'data' => [
                'student' => $student,
                'payment_status' => $student->payment_status,
                'total_paid' => $student->total_paid,
                'total_due' => $student->total_due,
            ]
        ]);
    }
}
