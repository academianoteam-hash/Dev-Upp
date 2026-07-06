<?php

namespace Database\Factories;

use App\Models\Group;
use App\Models\Course;
use App\Models\Teacher;
use Illuminate\Database\Eloquent\Factories\Factory;

class GroupFactory extends Factory
{
    protected $model = Group::class;

    public function definition(): array
    {
        return [
            'group_name' => $this->faker->sentence(3),
            'course_id' => Course::factory(),
            'subcourse_id' => null,
            'teacher_id' => Teacher::factory(),
            'schedule' => 'Sat,Sun 10:00-12:00',
            'start_date' => now()->subDays(10)->toDateString(),
            'end_date' => now()->addDays(20)->toDateString(),
            'price' => 100.00,
            'teacher_percentage' => 50,
        ];
    }
}
