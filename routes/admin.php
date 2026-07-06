<?php

use App\Http\Controllers\AdminVaultController;
use App\Http\Controllers\CapitalController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\RoomController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\UserImportController;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\TeacherSalariesController;
use App\Http\Controllers\TeachersController;
use App\Http\Controllers\StudentInfoController;

// Global Impersonation Escape Routes (Accessible by any authenticated user)
Route::post('/stop-impersonate', [UserController::class, 'stopImpersonate'])->name('impersonate.stop');
Route::post('/impersonate/stop', [UserController::class, 'stopImpersonate'])->name('impersonate.stop.alt');

// Unified dashboard route: available to any authenticated user. Controller will render role-specific view.
Route::get('/dashboard', [\App\Http\Controllers\DashboardController::class, 'index'])->name('dashboard');

Route::middleware(['auth', 'permission:view_dashboard'])->group(function () {
    // Dashboard (handled by unified route above)
    Route::get('/admin/vault', [AdminVaultController::class, 'index'])->name('admin.vault.index')->middleware('permission:view_vault');
    Route::post('/dashboard/add-capital', [\App\Http\Controllers\DashboardController::class, 'addCapital'])->name('dashboard.addCapital');

    // Global Settings
    Route::get('/settings', [\App\Http\Controllers\SettingController::class, 'index'])->name('settings.index')->middleware('permission:manage_settings');
    Route::post('/settings', [\App\Http\Controllers\SettingController::class, 'update'])
        ->middleware(\App\Http\Middleware\AdminVerificationMiddleware::class, 'permission:manage_settings')
        ->name('settings.update');

    // Roles & Permissions Management
    Route::resource('roles', RoleController::class)->middleware('permission:manage_roles');
    Route::get('/roles/{role}/users', [RoleController::class, 'users'])->name('roles.users')->middleware('permission:manage_roles');

    // Quiz Attempts
    Route::get('/quiz-attempts', [\App\Http\Controllers\QuizAttemptsController::class, 'index'])->name('quiz.attempts.index');
    Route::get('/quizzes/fetch', [\App\Http\Controllers\QuizzesController::class, 'fetch'])->name('quizzes.fetch');
    Route::get('/quiz-attempts/{attemptId}', [\App\Http\Controllers\QuizAttemptsController::class, 'show'])->name('quiz.attempts.show');
    Route::delete('/quiz-attempts/{attemptId}', [\App\Http\Controllers\QuizAttemptsController::class, 'destroy'])->name('quiz.attempts.destroy');
    Route::post('/quizzes/clone', [\App\Http\Controllers\QuizzesController::class, 'clone'])->name('quizzes.clone');
    Route::get('/students/{studentId}/attempts/{attemptId}', [\App\Http\Controllers\QuizAttemptsController::class, 'showStudentAttempt'])->name('quiz.attempts.student.attempt');

    // Salary Transfers
    Route::get('/salaries/transfers', [\App\Http\Controllers\SalaryController::class, 'showTransfers'])->name('salaries.transfers')->middleware('permission:view_financials');

    // Courses
    Route::get('/courses', [\App\Http\Controllers\CourseController::class, 'index'])->name('courses.index');
    Route::get('/courses-legacy', [\App\Http\Controllers\CourseController::class, 'index'])->name('courses');
    Route::get('/add_course', [\App\Http\Controllers\CourseController::class, 'addForm'])->name('add_course')->middleware('permission:manage_courses');

    Route::get('/student_info', [StudentInfoController::class, 'show'])->name('student.info.show');

    // Teachers Management
    Route::group(['prefix' => 'teachers', 'as' => 'teachers.'], function () {
        Route::get('/', [TeachersController::class, 'index'])->name('index');
        Route::get('/fetch', [TeachersController::class, 'fetchTeachers'])->name('fetch');
        Route::get('/create', [TeachersController::class, 'create'])->name('create');
        Route::post('/', [TeachersController::class, 'store'])->name('store');
        Route::get('/{teacher}', [TeachersController::class, 'show'])->name('show');
        Route::get('/{teacher}/edit', [TeachersController::class, 'edit'])->name('edit');
        Route::put('/{teacher}', [TeachersController::class, 'update'])->name('update');
        Route::delete('/{teacher}', [TeachersController::class, 'destroy'])
            ->middleware(\App\Http\Middleware\AdminVerificationMiddleware::class, 'permission:manage_teachers')
            ->name('destroy');

        Route::get('/{teacher}/salary-management', [TeacherSalariesController::class, 'show'])->name('salary_management')->middleware('permission:view_financials');
        Route::get('/{teacher_id}/salaries', [TeacherSalariesController::class, 'show'])->name('salaries')->middleware('permission:view_financials');
        Route::get('/{teacher_id}/salaries/fetch', [TeacherSalariesController::class, 'getTeacherSalaryData'])->name('salaries.fetch')->middleware('permission:view_financials');
        Route::post('/{teacher}/create-salary-record', [TeacherSalariesController::class, 'createSalaryRecord'])->name('create_salary_record')->middleware('permission:manage_financials');
        Route::post('/{teacher}/create-missing-salary-records', [TeacherSalariesController::class, 'createMissingSalaryRecords'])->name('create_missing_salary_records')->middleware('permission:manage_financials');

        Route::group(['prefix' => '{teacher}/adjustments', 'as' => 'adjustments.'], function () {
            Route::put('/{adjustment}/mark-paid', [TeacherSalariesController::class, 'markAdjustmentPaid'])->name('mark_paid')->middleware('permission:manage_financials');
            Route::put('/{adjustment}/mark-unpaid', [TeacherSalariesController::class, 'markAdjustmentUnpaid'])->name('mark_unpaid')->middleware('permission:manage_financials');
        });

        Route::get('/stats/all', [TeachersController::class, 'getStats'])->name('stats');
    });

    // Assignments
    Route::resource('manage-assignments', \App\Http\Controllers\AssignmentsController::class)->parameters(['manage-assignments' => 'assignment'])->names('assignments');
    Route::get('/manage-assignments/fetch/data', [\App\Http\Controllers\AssignmentsController::class, 'fetchAssignments'])->name('assignments.fetch');
    Route::get('/grade_assignment', [App\Http\Controllers\AssignmentsController::class, 'gradeAssignment'])->name('assignments.grade_assignment');
    Route::post('/grade_submission', [App\Http\Controllers\AssignmentsController::class, 'gradeSubmission'])->name('assignments.grade_submission');

    // Security SOC Dashboard
    Route::group(['prefix' => 'security', 'as' => 'security.'], function () {
        Route::get('/', [\App\Http\Controllers\Admin\SecurityDashboardController::class, 'index'])->name('index')->middleware('permission:view_logs');
        Route::post('/unblock/{id}', [\App\Http\Controllers\Admin\SecurityDashboardController::class, 'unblock'])->name('unblock');
        Route::delete('/logs/clear', [\App\Http\Controllers\Admin\SecurityDashboardController::class, 'clearLogs'])->name('logs.clear');
        Route::post('/force-logout', [\App\Http\Controllers\Admin\SecurityDashboardController::class, 'forceLogoutAll'])->name('force-logout');
        Route::post('/mark-false-positive/{id}', [\App\Http\Controllers\Admin\SecurityDashboardController::class, 'markFalsePositive'])->name('mark-false-positive');
    });

    // Reports
    Route::get('/reports', [\App\Http\Controllers\ReportsController::class, 'index'])->name('reports.index')->middleware('permission:view_reports');
    Route::get('/reports/money', [\App\Http\Controllers\MoneyReportsController::class, 'index'])->name('reports.money.index')->middleware('permission:view_financials');

    // Video Monitoring
    Route::get('/videos/engagement', [\App\Http\Controllers\VideoController::class, 'engagementDashboard'])->name('videos.engagement')->middleware('role:teacher|admin|super-admin');
    Route::get('/videos/{id}/details', [\App\Http\Controllers\VideoController::class, 'videoDetails'])->name('videos.details')->middleware('role:teacher|admin|super-admin');

});

// Financial Management (Accessible by users with view_financials or view_vault)
Route::middleware(['auth'])->group(function () {
    // Expenses
    Route::get('/expenses', [\App\Http\Controllers\ExpenseController::class, 'index'])->name('expenses.index')->middleware('permission:view_financials');
    Route::get('/expenses/add', [\App\Http\Controllers\ExpenseController::class, 'add'])->name('expenses.add')->middleware('permission:manage_financials');
    Route::post('/expenses', [\App\Http\Controllers\ExpenseController::class, 'store'])->name('expenses.store')->middleware('permission:manage_financials');
    Route::post('/expenses/{expense}/approve', [\App\Http\Controllers\ExpenseController::class, 'approve'])->name('expenses.approve')->middleware('permission:manage_financials');
    Route::post('/expenses/{expense}/reject', [\App\Http\Controllers\ExpenseController::class, 'reject'])->name('expenses.reject')->middleware('permission:manage_financials');
    Route::delete('/expenses/{expense}', [\App\Http\Controllers\ExpenseController::class, 'destroy'])->name('expenses.destroy')->middleware('permission:manage_financials');
    Route::get('/expenses/export', [\App\Http\Controllers\ExpenseController::class, 'export'])->name('expenses.export')->middleware('permission:view_financials');

    // Invoices
    Route::get('/invoices', [\App\Http\Controllers\InvoicesController::class, 'index'])->name('invoices.index')->middleware('permission:view_financials');
    Route::get('/invoices/fetch', [\App\Http\Controllers\InvoicesController::class, 'fetchInvoices'])->name('invoices.fetch')->middleware('permission:view_financials');
    Route::get('/invoices/export', [\App\Http\Controllers\InvoicesController::class, 'export'])->name('invoices.export')->middleware('permission:view_financials');

    // Vault Management
    Route::group(['prefix' => 'admin/vault', 'as' => 'admin.vault.'], function () {
        Route::get('/', [AdminVaultController::class, 'index'])->name('index')->middleware('permission:view_vault');
        Route::post('/', [AdminVaultController::class, 'store'])->name('store')->middleware('permission:manage_vault');
        Route::post('/distribute', [AdminVaultController::class, 'distribute'])->name('distribute')->middleware('permission:manage_vault');
        Route::post('/distribute-profit', [AdminVaultController::class, 'distributeProfit'])->name('distribute_profit')->middleware('permission:manage_vault');
        Route::get('/stats', [AdminVaultController::class, 'getVaultStats'])->name('stats')->middleware('permission:view_vault');
        Route::get('/my-withdrawals', [AdminVaultController::class, 'myWithdrawals'])->name('my-withdrawals');
        Route::post('/withdraw', [AdminVaultController::class, 'requestWithdrawal'])->name('withdraw');
        Route::post('/withdrawals/{id}/approve', [AdminVaultController::class, 'approveWithdrawal'])->name('approve_withdrawal')->middleware('permission:manage_vault');
        Route::post('/withdrawals/{id}/reject', [AdminVaultController::class, 'rejectWithdrawal'])->name('reject_withdrawal')->middleware('permission:manage_vault');
        Route::post('/withdrawals/{id}/complete', [AdminVaultController::class, 'completeWithdrawal'])->name('complete_withdrawal')->middleware('permission:manage_vault');
        Route::post('/withdrawals/{id}/cancel', [AdminVaultController::class, 'cancelCompletedWithdrawal'])->name('cancel_withdrawal')->middleware('permission:manage_vault');
        Route::get('/withdrawals/{id}', [AdminVaultController::class, 'withdrawalDetails'])->name('withdrawal_details');
        Route::delete('/withdrawals/{id}', [AdminVaultController::class, 'deleteWithdrawal'])->name('delete_withdrawal');
        Route::put('/withdrawals/{id}', [AdminVaultController::class, 'updateWithdrawal'])->name('update_withdrawal');
    });

    // Reports Money
    Route::get('/reports/money', [\App\Http\Controllers\MoneyReportsController::class, 'index'])->name('reports.money.index')->middleware('permission:view_financials');
});

Route::middleware(['auth', 'permission:manage_users'])->group(function () {
    // User Management Extended
    Route::get('/users/import', [UserImportController::class, 'showImportForm'])->name('users.import');
    Route::post('/users/import', [UserImportController::class, 'processImport'])->name('users.import.process');
    Route::get('/users/stats', [UserController::class, 'getStats'])->name('users.stats');
    Route::get('/users/fetch/data', [UserController::class, 'fetchData'])->name('users.fetch.data');
    Route::post('/users/{user}/impersonate', [UserController::class, 'impersonateUser'])->name('users.impersonate');
    Route::resource('users', UserController::class);
    Route::get('/users/{user}/details', [UserController::class, 'getUserDetails'])->name('users.details');
    Route::get('/pending-students', [UserController::class, 'pendingStudents'])->name('pending.students');

    // Room Management
    Route::resource('rooms', RoomController::class);
    Route::post('/rooms/{room}/toggle-status', [RoomController::class, 'toggleStatus'])->name('rooms.toggle-status');

    // Groups
    Route::get('/groups', [\App\Http\Controllers\GroupsController::class, 'index'])->name('groups.index');

    // Students Management
    Route::group(['prefix' => 'students', 'as' => 'students.'], function () {
        Route::get('/', [\App\Http\Controllers\StudentsController::class, 'index'])->name('index');
        Route::get('/fetch', [\App\Http\Controllers\StudentsController::class, 'fetch'])->name('fetch');
        Route::get('/export', [\App\Http\Controllers\StudentsController::class, 'export'])->name('export');
        Route::post('/update', [\App\Http\Controllers\StudentsController::class, 'update'])->name('update');
        Route::delete('/delete', [\App\Http\Controllers\StudentsController::class, 'delete'])->name('delete');
        Route::get('/search', [\App\Http\Controllers\StudentsController::class, 'search'])->name('search');
        Route::post('/add-to-waiting-group', [\App\Http\Controllers\StudentsController::class, 'addStudentToWaitingGroup'])->name('waiting-group.add');
    });

    // Additional Helpers
    Route::get('/activities', [\App\Http\Controllers\ActivityController::class, 'index'])->name('activities.index');
    Route::post('/activities/{id}/rollback', [\App\Http\Controllers\ActivityController::class, 'rollback'])->name('activities.rollback');

    Route::get('/help', function () { return Inertia::render('Static/Help'); })->name('help');
});
