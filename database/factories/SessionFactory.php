<?php

namespace Database\Factories;

use App\Models\Session;
use App\Models\Group;
use Illuminate\Database\Eloquent\Factories\Factory;

class SessionFactory extends Factory
{
    protected $model = Session::class;

    public function definition(): array
    {
        return [
            'group_id' => Group::factory(),
            'session_date' => now()->toDateString(),
            'topic' => $this->faker->sentence(4),
            'start_time' => now()->subHour()->toTimeString(),
            'end_time' => now()->toTimeString(),
            'notes' => $this->faker->sentence(),
            'created_by' => function () {
                return \App\Models\User::factory()->create()->id;
            },
        ];
    }
}
