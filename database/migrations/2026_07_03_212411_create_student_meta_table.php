<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('student_meta', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('student_id');
            $table->string('meta_key', 100);
            $table->longText('meta_value')->nullable();
            $table->timestamps();

            $table->foreign('student_id')
                  ->references('student_id')
                  ->on('students')
                  ->onDelete('cascade');

            $table->unique(['student_id', 'meta_key']);
            $table->index(['student_id', 'meta_key']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('student_meta');
    }
};
