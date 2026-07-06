<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();

        $sharedUser = null;
        if ($user) {
            // Prefer Spatie role name if available, fall back to legacy role relation
            $spatieRole = $user->getRoleNames()->first();
            $legacyRole = $user->role ? $user->role->name : null;

            $sharedUser = [
                'id' => $user->id,
                'username' => $user->username,
                'email' => $user->email,
                'role' => $spatieRole ?? $legacyRole ?? 'Guest',
                'spatie_role' => $spatieRole ?? ($legacyRole ?? 'Guest'),
                'role_id' => $user->role_id,
                'profile_photo_url' => $user->profile_photo_url,
                'isAdminFull' => $user->isAdminFull(),
                'permissions' => $user->getAllPermissions()->pluck('name')->toArray(),
                'notifications' => DB::table('notifications')
                    ->where('user_id', $user->id)
                    ->orderBy('created_at', 'desc')
                    ->limit(5)
                    ->get(),
                'unread_notifications_count' => DB::table('notifications')
                    ->where('user_id', $user->id)
                    ->where('is_read', false)
                    ->count(),
            ];
        }

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $sharedUser,
                'is_impersonating' => \Illuminate\Support\Facades\Session::has('impersonator_id'),
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'warning' => fn () => $request->session()->get('warning'),
                'info' => fn () => $request->session()->get('info'),
            ],
            'global_settings' => [
                'site_name' => setting('site_name', 'Dev up academy'),
                'site_logo' => setting('site_logo', '/img/dev_up_logo.png'),
                'site_font' => setting('site_font', 'Outfit, Inter, sans-serif'),
                'theme_template' => setting('theme_template', 'default'),
                'primary_color' => setting('primary_color', '#3b82f6'),
                'button_color' => setting('button_color', '#3b82f6'),
                'button_hover_color' => setting('button_hover_color', '#2563eb'),
                'bg_color_light' => setting('bg_color_light', '#f8fafc'),
                'bg_color_dark' => setting('bg_color_dark', '#0f172a'),
                'text_color_light' => setting('text_color_light', '#0f172a'),
                'text_color_dark' => setting('text_color_dark', '#f8fafc'),
                'footer_content' => json_decode(setting('footer_content', '{}'), true),
                'enable_action_monitoring' => setting('enable_action_monitoring', '1'),
            ],
        ];
    }
}
