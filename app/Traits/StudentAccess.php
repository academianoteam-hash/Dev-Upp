<?php

namespace App\Traits;

use App\Models\Student;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;

trait StudentAccess
{
    protected function currentUser(): ?User
    {
        return Auth::user();
    }

    protected function currentStudent(): ?Student
    {
        $user = $this->currentUser();
        return $user ? $user->student : null;
    }

    protected function requireStudent(): User
    {
        $user = $this->currentUser();
        abort_unless($user && $user->isStudent(), 403);
        return $user;
    }

    protected function requireStudentProfile(): Student
    {
        $user = $this->requireStudent();
        $student = $user->student;
        abort_unless($student !== null, 403);
        return $student;
    }

    protected function requireStudentOrAdmin(): User
    {
        $user = $this->currentUser();
        abort_unless($user && ($user->isStudent() || $user->isAdmin()), 403);
        return $user;
    }

    protected function requireStudentProfileOrAdmin(): ?Student
    {
        $user = $this->requireStudentOrAdmin();
        if ($user->isAdmin()) {
            return null;
        }

        $student = $user->student;
        abort_unless($student !== null, 403);
        return $student;
    }

    protected function studentDashboardRedirect(string $message = 'Unauthorized'): RedirectResponse
    {
        return redirect()->route('student.dashboard')->with('error', $message);
    }

    protected function dashboardRedirect(string $message = 'Unauthorized'): RedirectResponse
    {
        return redirect()->route('dashboard')->with('error', $message);
    }
}
