<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('bookss', function (Blueprint $table) {
            $table->string('genre')->nullable()->after('author');
        });
    }

    public function down(): void
    {
        Schema::table('bookss', function (Blueprint $table) {
            $table->dropColumn('genre');
        });
    }
};
