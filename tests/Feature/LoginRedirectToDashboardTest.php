<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;
use Tests\TestCase;

class LoginRedirectToDashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_login_and_is_redirected_to_dashboard()
    {
        // Create a test user with known credentials
        $user = User::factory()->create([
            'username' => 'testadmin',
            'email' => 'admin@test.com',
            'pass' => Hash::make('password123'),
            'role_id' => 1,
            'is_active' => 1,
        ]);

        // Post to the login endpoint
        $response = $this->post(route('login.post'), [
            'login' => 'testadmin',
            'pass' => 'password123',
        ]);

        // Should redirect to dashboard
        $response->assertRedirect(route('dashboard'));
        
        // Session should have the user authenticated
        $this->assertAuthenticated();
        $this->assertEquals($user->id, auth()->id());
    }

    public function test_authenticated_user_can_access_dashboard()
    {
        $user = User::factory()->create([
            'role_id' => 1,
            'is_active' => 1,
        ]);

        $response = $this->actingAs($user)->get(route('dashboard'));

        $response->assertOk();
    }

    public function test_test_route_auth_middleware_works()
    {
        // Register a simple test route with auth middleware
        Route::get('/test-auth', function () {
            return 'authenticated';
        })->middleware('auth')->name('test.auth');

        $response = $this->get('/test-auth');

        // Should redirect to login
        $response->assertRedirect(route('login'));
    }

    public function test_unauthenticated_user_redirected_to_login()
    {
        $response = $this->get(route('dashboard'));

        // Debug: Print response if it's not a redirect
        if (!in_array($response->status(), [201, 301, 302, 303, 307, 308])) {
            $this->fail("Expected redirect but got status {$response->status()}. Response: " . $response->getContent());
        }

        $response->assertRedirect(route('login'));
    }
}
