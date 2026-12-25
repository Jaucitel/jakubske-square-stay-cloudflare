import { describe, expect, it } from "vitest";
import { apartmentSlugs, bookingRequestSchema } from "@/lib/booking";
import { parseICalBusyDates } from "@/lib/booking.server";

const validRequest = {
  apartmentSlug: "namesti" as const,
  checkIn: "2027-06-10",
  checkOut: "2027-06-13",
  guestName: "Jan Novák",
  email: "jan@example.com",
  phone: "",
  guests: 2,
  note: "",
  consent: true as const,
  website: "",
};

describe("Booking enquiry rules", () => {
  it("accepts enquiries only for the two available apartments", () => {
    expect(apartmentSlugs).toEqual(["namesti", "rodinny"]);
    expect(
      bookingRequestSchema.safeParse({ ...validRequest, apartmentSlug: "v-podkrovi" }).success,
    ).toBe(false);
  });

  it("rejects a departure that is not after arrival", () => {
    const result = bookingRequestSchema.safeParse({ ...validRequest, checkOut: "2027-06-10" });
    expect(result.success).toBe(false);
  });

  it("rejects more guests than the selected apartment accommodates", () => {
    const result = bookingRequestSchema.safeParse({ ...validRequest, guests: 3 });
    expect(result.success).toBe(false);
    expect(
      bookingRequestSchema.safeParse({
        ...validRequest,
        apartmentSlug: "rodinny",
        guests: 4,
      }).success,
    ).toBe(true);
  });
});

describe("Booking.com iCal availability", () => {
  it("blocks every booked night but leaves the departure day available", () => {
    const calendar = [
      "BEGIN:VCALENDAR",
      "BEGIN:VEVENT",
      "DTSTART;VALUE=DATE:20261220",
      "DTEND;VALUE=DATE:20261223",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    expect(parseICalBusyDates(calendar, "2026-12-16")).toEqual([
      "2026-12-20",
      "2026-12-21",
      "2026-12-22",
    ]);
  });

  it("ignores cancelled events", () => {
    const calendar = [
      "BEGIN:VCALENDAR",
      "BEGIN:VEVENT",
      "DTSTART;VALUE=DATE:20261220",
      "DTEND;VALUE=DATE:20261223",
      "STATUS:CANCELLED",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    expect(parseICalBusyDates(calendar, "2026-12-16")).toEqual([]);
  });
});
