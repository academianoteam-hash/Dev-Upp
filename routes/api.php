<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;

use App\Http\Controllers\Api\StudentApiController;
use App\Http\Controllers\Api\TeacherApiController;
use App\Http\Controllers\Api\ParentApiController;

Route::post('/login', [AuthController::class, 'login']);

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
