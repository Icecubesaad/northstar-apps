<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create("appointments", function (Blueprint $table): void {
            $table->id();
            $table->string("customer_name", 120);
            $table->string("customer_email", 254);
            $table->dateTime("starts_at");
            $table->dateTime("ends_at");
            $table->text("notes")->nullable();
            $table->timestamps();
            $table->index(["starts_at", "ends_at"]);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists("appointments");
    }
};
