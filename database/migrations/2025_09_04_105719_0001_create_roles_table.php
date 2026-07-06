<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('roles', function (Blueprint $table) {
            $table->id('idroles');
            $table->string('role_name', 45);
            $table->string('description', 45);
            $table->timestamps();
        });

        DB::table('roles')->insertOrIgnore([
            ['idroles' => 1, 'role_name' => 'admin', 'description' => 'System administrator', 'created_at' => now(), 'updated_at' => now()],
            ['idroles' => 2, 'role_name' => 'teacher', 'description' => 'Teacher role', 'created_at' => now(), 'updated_at' => now()],
            ['idroles' => 3, 'role_name' => 'student', 'description' => 'Student role', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }

    public function down()
    {
        Schema::dropIfExists('roles');
    }
};
