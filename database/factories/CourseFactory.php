<?php

namespace Database\Factories;

use App\Models\Course;
use App\Models\Teacher;
use Illuminate\Database\Eloquent\Factories\Factory;

class CourseFactory extends Factory
{
    protected $model = Course::class;

    public function definition(): array
    {
        return [
            'course_name' => $this->faker->sentence(3),
            'description' => $this->faker->paragraph(),
            'department_id' => null,
            'teacher_id' => Teacher::factory(),
            'schedule' => $this->faker->optional()->sentence(2),
        ];
    }
}
