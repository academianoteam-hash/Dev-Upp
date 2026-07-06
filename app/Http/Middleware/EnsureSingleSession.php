<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class EnsureSingleSession
{
    /**
     * Enforce single session policy for authenticated users.
     * If a user logs in elsewhere, invalidate previous sessions.
     */
    public function handle(Request $request, Closure $next)
    {
        if (Auth::check()) {
            $user = Auth::user();
            $currentSessionId = $request->session()->getId();
            
            // If the user has a stored session_id that differs from current, they've logged in elsewhere
            if ($user->session_id && $user->session_id !== $currentSessionId) {
                // Invalidate the current session and force re-login
                Auth::logout();
                $request->session()->invalidate();
                $request->session()->regenerateToken();
                
                return redirect()->route('login')->with('error', 'Your session has been invalidated. Please log in again.');
            }
        }

        return $next($request);
    }
}
