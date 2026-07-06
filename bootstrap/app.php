<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withSchedule(function (\Illuminate\Console\Scheduling\Schedule $schedule) {
        $schedule->command('security:analyze-patterns')->hourly();
    })
    ->withMiddleware(function (Middleware $middleware): void {
        // Role-based access control
        $middleware->alias([
            'role'       => \App\Http\Middleware\EnsureRole::class,
            'guest'      => \App\Http\Middleware\RedirectIfAuthenticated::class,
            'permission' => \App\Http\Middleware\CheckPermission::class,
            'can'        => \App\Http\Middleware\CheckPermission::class,
        ]);

        $middleware->web(append: [
            \App\Http\Middleware\HandleInertiaRequests::class,
            \App\Http\Middleware\DecodeUuidRouteParameters::class,
            \Illuminate\Routing\Middleware\ThrottleRequests::class.':300,1',
        ]);

        $middleware->api(append: [
            \App\Http\Middleware\DecodeUuidRouteParameters::class,
        ]);

        $middleware->append([
            \App\Http\Middleware\SecurityHeaders::class,
            // \App\Http\Middleware\ThreatDetectionMiddleware::class,
            \App\Http\Middleware\HoneypotMiddleware::class,
            // \App\Http\Middleware\ZeroTrustMiddleware::class,
        ]);

        $middleware->throttleApi('300,1'); // Increase API throttling to 300 per minute

        // Force SSL in production
        if (env('APP_ENV') === 'production') {
            $middleware->trustProxies(at: '*');
        }
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->respond(function ($response, \Throwable $e, $request) {
                if ($e instanceof \Illuminate\Validation\ValidationException) {
                    return $response;
                }

                if ($request->header('X-Inertia')) {
                    $is403 = $e instanceof \Spatie\Permission\Exceptions\UnauthorizedException || 
                             ($e instanceof \Symfony\Component\HttpKernel\Exception\HttpExceptionInterface && $e->getStatusCode() === 403);
                    
                    if ($is403) {
                        return redirect()->back()->with('error', 'ليس لديك صلاحية للوصول لهذه الصفحة (403).');
                    }
                    return $response;
                }

                if ($request->expectsJson() || $request->wantsJson() || $request->header('X-Requested-With') === 'XMLHttpRequest') {
                    $status = ($e instanceof \Symfony\Component\HttpKernel\Exception\HttpExceptionInterface) ? $e->getStatusCode() : 500;
                    
                    return response()->json([
                        'message' => $e->getMessage() ?: 'حدث خطأ غير متوقع في النظام.',
                        'exception' => app()->environment('local') ? get_class($e) : null,
                        'status' => $status
                    ], $status);
                }

                return $response;
        });
    })->create()
    ->usePublicPath(__DIR__.'/..');
