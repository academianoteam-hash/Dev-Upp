<?php

namespace Database\Factories;

use App\Models\Teacher;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class TeacherFactory extends Factory
{
    protected $model = Teacher::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'teacher_name' => $this->faker->name(),
            'department_id' => null,
            'hire_date' => now()->subYears(1)->toDateString(),
            'salary_percentage' => 50,
            'base_salary' => 1000.00,
            'bank_account' => '000000000',
            'payment_method' => 'bank_transfer',
        ];
    }
}
