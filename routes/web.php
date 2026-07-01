<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

// Authentication Routes
require __DIR__.'/auth.php';

// Authenticated Routes
Route::middleware(['auth'])->group(function () {

    // Admin & Management
    require __DIR__.'/admin.php';

    // Groups & Courses
    require __DIR__.'/groups.php';

    // Student Routes
    require __DIR__.'/student.php';

    // Teacher Routes
    require __DIR__.'/teacher.php';

    // Reports
    require __DIR__.'/reports.php';

    // Salaries & Invoices
    require __DIR__.'/salaries.php';

});

// Miscellaneous (Some routes are public, some are auth-protected internally)
require __DIR__.'/misc.php';
