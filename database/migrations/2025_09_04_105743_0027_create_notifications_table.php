<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('notifications', function (Blueprint $table) {
            // Legacy notification schema (kept for app compatibility)
            $table->id('notification_id');
            $table->unsignedBigInteger('user_id')->nullable();
            $table->string('title', 255)->nullable();
            $table->text('message')->nullable();
            $table->string('type', 50)->nullable();
            $table->integer('related_id')->nullable();
            $table->boolean('is_read')->default(false);

            // Laravel Notification system columns (DatabaseNotification expects these)
            // We keep them nullable to allow legacy rows alongside Laravel-style rows.
            $table->string('id')->nullable()->unique();
            $table->string('notifiable_type')->nullable();
            $table->unsignedBigInteger('notifiable_id')->nullable();
            $table->string('notification_type')->nullable();
            $table->json('data')->nullable();
            $table->timestamp('read_at')->nullable();

            $table->timestamps();

            $table->foreign('user_id')->references('id')->on('users')->onDelete('set null');
            // Note: notifiable_type/notifiable_id are polymorphic and do not need foreign keys
        });
    }

    public function down()
    {
        Schema::dropIfExists('notifications');
    }
};
