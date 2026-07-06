<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;

use App\Http\Controllers\Api\StudentApiController;
use App\Http\Controllers\Api\TeacherApiController;
use App\Http\Controllers\Api\ParentApiController;

Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);
Route::get('/courses', function () {
    $courses = \App\Models\Course::select('course_id', 'course_name')
        ->where('is_active', 1)
        ->orderBy('course_name')
        ->get();
    return response()->json(['status' => 'success', 'data' => $courses]);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);

    // Student Routes
    Route::prefix('student')->group(function () {
        Route::get('/dashboard', [StudentApiController::class, 'dashboard']);
        Route::get('/schedule', [StudentApiController::class, 'schedule']);
    });

    // Teacher Routes
    Route::prefix('teacher')->group(function () {
        Route::get('/dashboard', [TeacherApiController::class, 'dashboard']);
        Route::get('/groups', [TeacherApiController::class, 'groups']);
    });

    // Parent Routes
    Route::prefix('parent')->group(function () {
        Route::get('/student-info', [ParentApiController::class, 'studentInfo']);
    });
});
