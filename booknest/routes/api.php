<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\JsonResponse;
use App\Http\Controllers\AppointmentController;

Route::get("/health", function (): JsonResponse {
    try {
        DB::select("SELECT 1");
        return response()->json(["status" => "ok", "database" => "connected"]);
    } catch (Throwable $exception) {
        return response()->json(["status" => "unavailable", "database" => "unavailable"], 503);
    }
});
Route::apiResource("appointments", AppointmentController::class);
