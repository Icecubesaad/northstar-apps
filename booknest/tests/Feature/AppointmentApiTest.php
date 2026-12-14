<?php

namespace Tests\Feature;

use App\Models\Appointment;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AppointmentApiTest extends TestCase
{
    use RefreshDatabase;

    private function booking(array $overrides = []): array
    {
        return array_merge([
            "customer_name" => "Taylor Demo",
            "customer_email" => "taylor@example.test",
            "starts_at" => "2030-06-10 10:00:00",
            "ends_at" => "2030-06-10 11:00:00",
            "notes" => "Synthetic booking fixture",
        ], $overrides);
    }

    public function test_appointment_crud_and_time_filters(): void
    {
        $created = $this->postJson("/api/appointments", $this->booking())->assertCreated()->assertJsonPath("customer_name", "Taylor Demo");
        $id = $created->json("id");
        $this->getJson("/api/appointments?from=2030-06-10&to=2030-06-10")->assertOk()->assertJsonCount(1);
        $this->getJson("/api/appointments/" . $id)->assertOk()->assertJsonPath("id", $id);
        $this->patchJson("/api/appointments/" . $id, ["customer_name" => "Taylor Updated"])->assertOk()->assertJsonPath("customer_name", "Taylor Updated");
        $this->deleteJson("/api/appointments/" . $id)->assertNoContent();
        $this->getJson("/api/appointments/" . $id)->assertNotFound();
    }

    public function test_rejects_overlapping_and_invalid_time_ranges(): void
    {
        $first = $this->postJson("/api/appointments", $this->booking())->assertCreated();
        $this->postJson("/api/appointments", $this->booking(["customer_email" => "other@example.test", "starts_at" => "2030-06-10 12:00:00", "ends_at" => "2030-06-10 13:00:00"]))->assertCreated();
        $this->postJson("/api/appointments", $this->booking(["customer_email" => "third@example.test", "starts_at" => "2030-06-10 10:30:00", "ends_at" => "2030-06-10 11:30:00"]))->assertUnprocessable()->assertJsonPath("message", "Appointment overlaps an existing booking.");
        $this->postJson("/api/appointments", $this->booking(["customer_email" => "fourth@example.test", "starts_at" => "2030-06-10 14:00:00", "ends_at" => "2030-06-10 13:00:00"]))->assertUnprocessable();
        $this->patchJson("/api/appointments/" . $first->json("id"), ["starts_at" => "2030-06-10 11:30:00", "ends_at" => "2030-06-10 12:30:00"])->assertUnprocessable();
        $this->assertSame(2, Appointment::count());
    }

    public function test_health_checks_mysql(): void
    {
        $this->getJson("/api/health")->assertOk()->assertJson(["status" => "ok", "database" => "connected"]);
    }
}
