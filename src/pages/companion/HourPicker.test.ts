import { describe, expect, it } from "vitest";
import type { CompanionAvailability } from "../../catalog/types";
import { continuousHours } from "./HourPicker";

describe("hour picker", () => {
  const slots: CompanionAvailability["slots"] = Array.from({length: 8}, (_,i) => ({
    id: String(i), startsAt: new Date(Date.UTC(2026, 11, 14, 20+i)).toISOString(),
    endsAt: new Date(Date.UTC(2026, 11, 14, 21+i)).toISOString(),
    rateBand: "LATE_NIGHT", rateMultiplierBps: 20000, hourlyPriceAmount: "8000", status: "AVAILABLE",
  }));
  it("keeps consecutive hours across midnight", () => expect(continuousHours(slots, 2)).toHaveLength(6));
  it("stops at a missing or reserved hour", () => {
    expect(continuousHours(slots.filter(slot => slot.id !== "3"), 0)).toHaveLength(3);
    expect(continuousHours(slots.map(slot => slot.id === "2" ? {...slot, status:"OCCUPIED"} : slot), 1)).toHaveLength(1);
  });
});
