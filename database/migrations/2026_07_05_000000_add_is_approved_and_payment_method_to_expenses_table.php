<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        if (! Schema::hasTable('expenses')) {
            return;
        }

        if (! Schema::hasColumn('expenses', 'payment_method') || ! Schema::hasColumn('expenses', 'is_approved')) {
            Schema::table('expenses', function (Blueprint $table) {
                if (! Schema::hasColumn('expenses', 'payment_method')) {
                    $table->string('payment_method', 50)->nullable()->after('category');
                }

                if (! Schema::hasColumn('expenses', 'is_approved')) {
                    $table->tinyInteger('is_approved')->default(0)->after('amount');
                }
            });
        }
    }

    public function down()
    {
        if (! Schema::hasTable('expenses')) {
            return;
        }

        Schema::table('expenses', function (Blueprint $table) {
            if (Schema::hasColumn('expenses', 'payment_method')) {
                $table->dropColumn('payment_method');
            }

            if (Schema::hasColumn('expenses', 'is_approved')) {
                $table->dropColumn('is_approved');
            }
        });
    }
};
