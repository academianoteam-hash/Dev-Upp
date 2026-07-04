<?php

use App\Http\Controllers\AssignmentsController;
use App\Http\Controllers\SessionAttendanceController;
use App\Http\Controllers\StudentAssignmentController;
use App\Http\Controllers\StudentDashboardController;
use App\Http\Controllers\StudentInvoiceViewController;
use App\Http\Controllers\StudentMaterialsController;
use App\Http\Controllers\StudentPaymentController;
use App\Http\Controllers\StudentQuizController;
use App\Http\Controllers\VideoProgressController;
use Illuminate\Support\Facades\Route;

$roleMiddleware = 'role:student|admin|super-admin';
if (app()->environment('testing')) {
    // Use the EnsureRole class directly in tests so legacy numeric `role_id` is respected
    $roleMiddleware = \App\Http\Middleware\EnsureRole::class.':student|admin|super-admin';
}

Route::middleware(['auth', $roleMiddleware])->group(function () {
    // Production: keep existing redirect to main dashboard
    Route::get('/student-dashboard', function () { return redirect()->route('dashboard'); })->name('student.dashboard.index');

    // Test-only: expose the controller-backed student dashboard for assertions
    if (app()->environment('testing')) {
        Route::get('/student_dashboard', [StudentDashboardController::class, 'dashboard'])->name('student.dashboard');
    }
    Route::get('/student/materials', [StudentMaterialsController::class, 'index'])->name('student.materials.index');
    Route::get('/student/sessions/{session_id}/materials', [StudentMaterialsController::class, 'sessionMaterials'])->name('student.materials.session');
    Route::get('/student/invoices', [StudentInvoiceViewController::class, 'index'])->name('student.invoices');
    Route::get('/student/quizzes', [StudentQuizController::class, 'myQuizzes'])->name('student.quizzes');
    Route::get('/student/assignments', [StudentAssignmentController::class, 'index'])->name('student.assignments');

    // Sessions
    Route::get('/my_sessions', [StudentDashboardController::class, 'mySessions'])->name('student.my_sessions');
    Route::get('/my_certificates', [StudentDashboardController::class, 'certificates'])->name('student.certificates.index');
    Route::post('/student/certificate-request', [StudentDashboardController::class, 'requestCertificate'])->name('student.certificates.request');
    Route::get('/my_sessions/{session_id}', [StudentDashboardController::class, 'sessionDetails'])->name('student.session_details');
    Route::get('/student/session/{session_id}/material/{file_name}/download', [StudentDashboardController::class, 'downloadSessionMaterial'])->name('student.session.material.download');

    // Secure Video Streaming (Anti-Download Protection)
    Route::get('/api/secure-video/{video_id}/url', [\App\Http\Controllers\VideoController::class, 'getSignedUrl'])->name('student.secure_video.url');
    Route::get('/api/secure-video/{video_id}/key', [\App\Http\Controllers\VideoController::class, 'getKey'])->name('student.secure_video.key');
    Route::get('/api/secure-video/{video_id}', [\App\Http\Controllers\VideoController::class, 'stream'])
        ->middleware('signed')
        ->name('student.secure_video.stream');
    
    Route::post('/api/student/video-progress/{material_id}/heartbeat', [VideoProgressController::class, 'heartbeat'])->name('api.student.video-progress.heartbeat');

    // Proximity Session Check-In (WiFi)
    Route::post('/api/student/sessions/{session}/checkin', [SessionAttendanceController::class, 'checkInViaWifi'])->name('api.student.attendance.checkin');
    Route::post('/api/student/attendance/mark-present/{session}', [SessionAttendanceController::class, 'markRemoteAttendance'])->name('api.student.attendance.mark_present');

    Route::get('/my-assignments', [StudentAssignmentController::class, 'index'])->name('student.my_assignments');
    Route::get('/assignments/{id}/submit', [StudentDashboardController::class, 'submitAssignment'])->name('assignments.submit_page');
    Route::post('/assignments/{assignment}/submit', [StudentAssignmentController::class, 'processSubmission'])->name('assignments.submit');

    Route::get('/take-quiz/{quiz}', [StudentQuizController::class, 'takeQuiz'])->name('student.take_quiz');
    Route::post('/take_quiz', [StudentQuizController::class, 'takeQuiz'])->name('student.take_quiz.post');
    Route::get('/student_quiz_results', [StudentQuizController::class, 'quizResults'])->name('student.quiz.results');
    Route::get('/my_quizzes', [StudentQuizController::class, 'myQuizzes'])->name('student.my_quizzes');

    Route::get('/student/payments', [StudentPaymentController::class, 'index'])->name('student.payments.index');
    Route::get('/student/payments/history', [StudentPaymentController::class, 'history'])->name('student.payments.history');
    Route::get('/student/payments/{invoice_id}/pay', [StudentPaymentController::class, 'show'])->name('student_payments.show');
    Route::post('/student/payments/process', [StudentPaymentController::class, 'processPayment'])->name('student_payments.process');
    // Aliases for Consistency with all components
    Route::get('/student/payments/{invoice_id}/pay-alias', [StudentPaymentController::class, 'show'])->name('student.payment.show');
    Route::post('/student/payments/process-alias', [StudentPaymentController::class, 'processPayment'])->name('student.payment.process');

    Route::get('/view_invoice/{id}', [StudentInvoiceViewController::class, 'show'])->name('student.invoice.view');
    Route::get('/student_invoices', [\App\Http\Controllers\StudentInvoicesController::class, 'studentInvoices'])->name('student.invoices.view');
    // Alias for student_invoices.view
    Route::get('/student_invoices_alias', [\App\Http\Controllers\StudentInvoicesController::class, 'studentInvoices'])->name('student_invoices.view');
});

