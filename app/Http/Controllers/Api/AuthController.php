<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use App\Models\User;
use App\Models\Student;
use App\Models\Profile;
use App\Models\Role;
use App\Models\WaitingGroup;
use App\Models\WaitingStudent;
use App\Mail\NewStudentRegistrationAdmin;
use App\Mail\NewStudentRegistrationConfirmation;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|string|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $request->email)->first();

        // Since the User model uses 'pass' as password field, we check against that
        if (!$user || !Hash::check($request->password, $user->pass)) {
            return response()->json([
                'status' => 'error',
                'message' => 'بيانات الدخول غير صحيحة.'
            ], 401);
        }

        // Check if user is active
        if (!$user->is_active) {
            return response()->json([
                'status' => 'error',
                'message' => 'الحساب غير مفعل.'
            ], 403);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        // Use Spatie roles (reliable) with fallback to legacy role_id
        $spatieRole = $user->getRoleNames()->first();
        $roleSlug = $spatieRole ?? match($user->role_id) {
            1, 4 => 'admin',
            2    => 'teacher',
            3    => 'student',
            default => null,
        };

        // Determine student/teacher-specific name
        $displayName = $user->name
            ?? optional($user->student)->student_name
            ?? optional($user->teacher)->teacher_name
            ?? $user->username;

        return response()->json([
            'status' => 'success',
            'message' => 'تم تسجيل الدخول بنجاح.',
            'data' => [
                'user' => [
                    'id'    => $user->id,
                    'name'  => $displayName,
                    'email' => $user->email,
                    'role'  => $roleSlug,
                ],
                'access_token' => $token,
                'token_type'   => 'Bearer',
            ]
        ]);
    }

    public function register(Request $request)
    {
        $request->validate([
            'full_name'       => 'required|string|max:255',
            'email'           => 'required|string|email|max:255|unique:users,email',
            'phone'           => 'required|string|max:20',
            'password'        => 'required|string|min:8|confirmed',
            'date_of_birth'   => 'required|date|before:-10 years',
            'gender'          => 'required|in:male,female',
            'education_level' => 'nullable|string|max:100',
            'parent_phone'    => 'nullable|string|max:20',
            'interests'       => 'nullable|string',
            'how_know_us'     => 'nullable|string|max:255',
            'course_id'       => 'required|exists:courses,course_id',
        ], [
            'date_of_birth.before' => 'يجب أن يكون عمرك 10 سنوات على الأقل',
            'course_id.required'   => 'يرجى اختيار الكورس المطلوب',
            'course_id.exists'     => 'الكورس المختار غير موجود',
            'email.unique'         => 'البريد الإلكتروني مستخدم بالفعل',
        ]);

        DB::beginTransaction();
        try {
            // Generate a unique username
            $baseName = strtolower(preg_replace('/\s+/', '.', trim($request->full_name)));
            $username = $baseName;
            $counter = 1;
            while (User::where('username', $username)->exists()) {
                $username = $baseName . $counter;
                $counter++;
            }

            $user = User::create([
                'username' => $username,
                'email'    => $request->email,
                'pass'     => Hash::make($request->password),
                'role_id'  => Role::STUDENT_ID,
                'is_active'=> 0, // Pending admin activation
            ]);

            if (method_exists($user, 'assignRole')) {
                $user->assignRole('student');
            }

            Profile::create([
                'user_id'         => $user->id,
                'nickname'        => $request->full_name,
                'phone_number'    => $request->phone,
                'date_of_birth'   => $request->date_of_birth,
                'gender'          => $request->gender ?? null,
                'education_level' => $request->education_level ?? null,
                'parent_phone'    => $request->parent_phone ?? null,
                'interests'       => $request->interests ?? null,
            ]);

            $course = \App\Models\Course::find($request->course_id);
            $courseName = $course ? $course->course_name : 'غير محدد';

            $student = Student::create([
                'user_id'             => $user->id,
                'student_name'        => $request->full_name,
                'preferred_course_id' => $request->course_id,
                'enrollment_date'     => now(),
                'status'              => 'pending',
                'notes'               => json_encode([
                    'how_know_us'     => $request->how_know_us ?? null,
                    'registration_source' => 'api',
                ], JSON_UNESCAPED_UNICODE),
            ]);

            // Add to waiting group if one exists for this course
            $waitingGroup = WaitingGroup::where('course_id', $request->course_id)
                ->where('status', 'active')
                ->orderBy('created_at', 'desc')
                ->first();

            if ($waitingGroup) {
                WaitingStudent::create([
                    'waiting_group_id' => $waitingGroup->id,
                    'student_id'       => $student->student_id,
                    'user_id'          => $user->id,
                    'status'           => 'waiting',
                    'notes'            => 'تسجيل ذاتي عبر التطبيق - الكورس: ' . $courseName,
                    'joined_at'        => now(),
                    'added_by'         => null,
                ]);
            }

            DB::commit();

            // Build data payload for emails
            $emailData = [
                'full_name'       => $request->full_name,
                'email'           => $request->email,
                'phone'           => $request->phone,
                'date_of_birth'   => $request->date_of_birth,
                'gender'          => $request->gender,
                'education_level' => $request->education_level ?? null,
                'parent_phone'    => $request->parent_phone ?? null,
                'interests'       => $request->interests ?? null,
                'how_know_us'     => $request->how_know_us ?? null,
                'course_name'     => $courseName,
                'username'        => $username,
                'registered_at'   => now()->format('Y-m-d H:i:s'),
            ];

            // 1. Notify the academy admin
            try {
                Mail::to(env('ACADEMY_ADMIN_EMAIL', 'devupacademyy@gmail.com'))
                    ->send(new NewStudentRegistrationAdmin($emailData));
            } catch (\Exception $mailEx) {
                \Log::warning('Failed to send admin registration email: ' . $mailEx->getMessage());
            }

            // 2. Send confirmation to the student
            try {
                Mail::to($request->email)
                    ->send(new NewStudentRegistrationConfirmation($emailData));
            } catch (\Exception $mailEx) {
                \Log::warning('Failed to send student confirmation email: ' . $mailEx->getMessage());
            }

            return response()->json([
                'status'  => 'success',
                'message' => 'تم إنشاء الحساب بنجاح. سيتم مراجعة طلبك وتفعيل حسابك قريباً.',
                'data'    => $emailData,
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            \Log::error('API Registration error: ' . $e->getMessage());
            return response()->json([
                'status'  => 'error',
                'message' => 'حدث خطأ أثناء التسجيل. يرجى المحاولة مرة أخرى.',
            ], 500);
        }
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'تم تسجيل الخروج بنجاح.'
        ]);
    }

    public function user(Request $request)
    {
        $user = $request->user()->load(['role', 'student', 'teacher']);
        
        return response()->json([
            'status' => 'success',
            'data' => [
                'user' => $user
            ]
        ]);
    }
}
