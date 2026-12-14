<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AppointmentController extends Controller
{
    private const RULES = [
        "customer_name" => ["required", "string", "max:120"],
        "customer_email" => ["required", "email", "max:254"],
        "starts_at" => ["required", "date"],
        "ends_at" => ["required", "date"],
        "notes" => ["nullable", "string", "max:4000"],
    ];

    public function index(Request $request): JsonResponse
    {
        $query = Appointment::query()->orderBy("starts_at");
        if ($request->filled("from")) {
            $request->validate(["from" => ["date"]]);
            $query->whereDate("starts_at", ">=", Carbon::parse($request->input("from"))->toDateString());
        }
        if ($request->filled("to")) {
            $request->validate(["to" => ["date"]]);
            $query->whereDate("starts_at", "<=", Carbon::parse($request->input("to"))->toDateString());
        }
        return response()->json($query->get());
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate(self::RULES);
        if ($this->invalidRange($data["starts_at"], $data["ends_at"])) {
            return response()->json(["message" => "Appointment end must be after its start.", "errors" => ["ends_at" => ["Must be after starts_at."]]], 422);
        }
        if ($this->overlaps($data["starts_at"], $data["ends_at"])) {
            return response()->json(["message" => "Appointment overlaps an existing booking.", "errors" => ["starts_at" => ["This time is already booked."]]], 422);
        }
        return response()->json(Appointment::create($data), 201);
    }

    public function show(Appointment $appointment): JsonResponse
    {
        return response()->json($appointment);
    }

    public function update(Request $request, Appointment $appointment): JsonResponse
    {
        $rules = array_map(fn (array $rule): array => array_merge(["sometimes"], array_values(array_filter($rule, fn (string $part): bool => $part !== "required"))), self::RULES);
        $data = $request->validate($rules);
        $startsAt = $data["starts_at"] ?? $appointment->starts_at->toDateTimeString();
        $endsAt = $data["ends_at"] ?? $appointment->ends_at->toDateTimeString();
        if ($this->invalidRange($startsAt, $endsAt)) {
            return response()->json(["message" => "Appointment end must be after its start.", "errors" => ["ends_at" => ["Must be after starts_at."]]], 422);
        }
        if ($this->overlaps($startsAt, $endsAt, $appointment->id)) {
            return response()->json(["message" => "Appointment overlaps an existing booking.", "errors" => ["starts_at" => ["This time is already booked."]]], 422);
        }
        $appointment->update($data);
        return response()->json($appointment->refresh());
    }

    public function destroy(Appointment $appointment): JsonResponse
    {
        $appointment->delete();
        return response()->json(null, 204);
    }

    private function invalidRange(string $startsAt, string $endsAt): bool
    {
        return Carbon::parse($endsAt)->lessThanOrEqualTo(Carbon::parse($startsAt));
    }

    private function overlaps(string $startsAt, string $endsAt, ?int $ignoreId = null): bool
    {
        return Appointment::query()
            ->when($ignoreId, fn ($query) => $query->whereKeyNot($ignoreId))
            ->where("starts_at", "<", $endsAt)
            ->where("ends_at", ">", $startsAt)
            ->exists();
    }
}
