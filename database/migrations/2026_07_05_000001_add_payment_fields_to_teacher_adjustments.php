<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        if (! Schema::hasTable('teacher_adjustments')) {
            return;
        }

        Schema::table('teacher_adjustments', function (Blueprint $table) {
            if (! Schema::hasColumn('teacher_adjustments', 'payment_status')) {
                $table->string('payment_status', 20)->default('pending')->after('type');
            }

            if (! Schema::hasColumn('teacher_adjustments', 'payment_date')) {
                $table->date('payment_date')->nullable()->after('payment_status');
            }

            if (! Schema::hasColumn('teacher_adjustments', 'payment_method')) {
                $table->string('payment_method', 50)->nullable()->after('payment_date');
            }

            if (! Schema::hasColumn('teacher_adjustments', 'paid_by')) {
                $table->unsignedBigInteger('paid_by')->nullable()->after('payment_method');
                if (Schema::hasTable('users')) {
                    $table->foreign('paid_by')->references('id')->on('users')->nullOnDelete();
                }
            }
        });
    }

    public function down()
    {
        if (! Schema::hasTable('teacher_adjustments')) {
            return;
        }

        Schema::table('teacher_adjustments', function (Blueprint $table) {
            if (Schema::hasColumn('teacher_adjustments', 'paid_by')) {
                $table->dropForeign([ 'paid_by' ]);
                $table->dropColumn('paid_by');
            }
            if (Schema::hasColumn('teacher_adjustments', 'payment_method')) {
                $table->dropColumn('payment_method');
            }
            if (Schema::hasColumn('teacher_adjustments', 'payment_date')) {
                $table->dropColumn('payment_date');
            }
            if (Schema::hasColumn('teacher_adjustments', 'payment_status')) {
                $table->dropColumn('payment_status');
            }
        });
    }
};
