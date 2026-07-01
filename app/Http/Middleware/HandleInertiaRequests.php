<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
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
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user() ? [
                    'id' => $request->user()->id,
                    'username' => $request->user()->username,
                    'email' => $request->user()->email,
                    'role' => $request->user()->role ? $request->user()->role->name : 'Guest',
                    'role_id' => $request->user()->role_id,
                    'profile_photo_url' => $request->user()->profile_photo_url,
                    'isAdminFull' => $request->user()->isAdminFull(),
                    'permissions' => $request->user()->getAllPermissions()->pluck('name'),
                ] : null,
                'is_impersonating' => \Illuminate\Support\Facades\Session::has('impersonator_id'),
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'warning' => fn () => $request->session()->get('warning'),
                'info' => fn () => $request->session()->get('info'),
            ],
            'global_settings' => [
                'site_name' => setting('site_name', 'ICT Academy'),
                'site_logo' => setting('site_logo', '/img/ictlogo1.png'),
                'site_font' => setting('site_font', 'Outfit, Inter, sans-serif'),
                'theme_template' => setting('theme_template', 'default'),
                'primary_color' => setting('primary_color', '#0d6efd'),
                'button_color' => setting('button_color', '#0d6efd'),
                'button_hover_color' => setting('button_hover_color', '#0b5ed7'),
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
