<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use App\Models\Role as LegacyRole;

class EnsureRole
{
    /**
     * Handle an incoming request and ensure the user has one of the given Spatie roles.
     *
     * Usage on routes:
     *   ->middleware('role:admin|super-admin')
     *   ->middleware('role:teacher')
     *   ->middleware('role:student|admin|super-admin')
     */
    public function handle(Request $request, Closure $next, string ...$roles): mixed
    {
        $user = $request->user();

        if (! $user) {
            return redirect()->route('login');
        }

        // Super-admin always passes
        if ($user->hasRole('super-admin')) {
            return $next($request);
        }

        // Check if user has any of the allowed roles
        foreach ($roles as $role) {
            // Support pipe-separated roles: "admin|super-admin"
            $allowedRoles = explode('|', $role);
            foreach ($allowedRoles as $r) {
                if ($user->hasRole(trim($r))) {
                    return $next($request);
                }
            }
        }

        // No matching role → 403 Unauthorized
        // Fallback: if user has legacy numeric role_id, allow when it matches requested role
        if (! empty($user->role_id)) {
            foreach ($roles as $role) {
                $allowedRoles = explode('|', $role);
                foreach ($allowedRoles as $r) {
                    $r = trim($r);
                    if (strcasecmp($r, 'student') === 0 && $user->role_id == LegacyRole::STUDENT_ID) {
                        return $next($request);
                    }
                    if (strcasecmp($r, 'teacher') === 0 && $user->role_id == LegacyRole::TEACHER_ID) {
                        return $next($request);
                    }
                    if (strcasecmp($r, 'admin') === 0 && $user->role_id == LegacyRole::ADMIN_ID) {
                        return $next($request);
                    }
                    if (strcasecmp($r, 'super-admin') === 0 && $user->role_id == LegacyRole::ADMIN_ID) {
                        return $next($request);
                    }
                }
            }
        }

        if ($request->expectsJson() && ! $request->header('X-Inertia')) {
            return response()->json([
                'message' => 'ليس لديك صلاحية للوصول لهذه الصفحة.',
            ], 403);
        }

        return redirect()->route('dashboard')
            ->with('error', 'ليس لديك صلاحية للوصول لهذه الصفحة (403).');
    }
}
