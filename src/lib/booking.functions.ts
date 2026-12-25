import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  apartmentSlugs,
  bookingRequestSchema,
  type AvailabilityResponse,
} from "./booking";

export const getBookingAvailability = createServerFn({ method: "GET" })
  .inputValidator((data) => z.object({ apartmentSlug: z.enum(apartmentSlugs) }).parse(data))
  .handler(async ({ data }): Promise<AvailabilityResponse> => {
    const { bookingFeedEnvironmentName, fetchBookingBusyDates } = await import(
      "./booking.server"
    );
    const feedUrl = process.env[bookingFeedEnvironmentName(data.apartmentSlug)];

    if (!feedUrl) {
      return {
        apartmentSlug: data.apartmentSlug,
        busyDates: [],
        status: "setup",
        syncedAt: new Date().toISOString(),
      };
    }

    try {
      const busyDates = await fetchBookingBusyDates(data.apartmentSlug, feedUrl);
      return {
        apartmentSlug: data.apartmentSlug,
        busyDates,
        status: "booking",
        syncedAt: new Date().toISOString(),
      };
    } catch {
      return {
        apartmentSlug: data.apartmentSlug,
        busyDates: [],
        status: "error",
        syncedAt: new Date().toISOString(),
      };
    }
  });

export const submitBookingRequest = createServerFn({ method: "POST" })
  .inputValidator((data) => bookingRequestSchema.parse(data))
  .handler(async ({ data }) => {
    const today = new Date().toISOString().slice(0, 10);
    if (data.checkIn < today) {
      throw new Error("Příjezd nemůže být v minulosti.");
    }

    const {
      bookingFeedEnvironmentName,
      fetchBookingBusyDates,
    } = await import("./booking.server");
    const feedUrl = process.env[bookingFeedEnvironmentName(data.apartmentSlug)];

    if (feedUrl) {
      try {
        const busyDates = new Set(await fetchBookingBusyDates(data.apartmentSlug, feedUrl));
        const start = new Date(`${data.checkIn}T00:00:00.000Z`);
        const end = new Date(`${data.checkOut}T00:00:00.000Z`);
        for (let night = start; night < end; night.setUTCDate(night.getUTCDate() + 1)) {
          if (busyDates.has(night.toISOString().slice(0, 10))) {
            throw new Error("Vybraný termín je právě obsazený. Vyberte prosím jiný.");
          }
        }
      } catch (error) {
        if (error instanceof Error && error.message.includes("Vybraný termín")) throw error;
        // A non-binding enquiry can still be checked manually if the feed is temporarily unavailable.
      }
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("booking_requests").insert({
      apartment_slug: data.apartmentSlug,
      check_in: data.checkIn,
      check_out: data.checkOut,
      guest_name: data.guestName,
      email: data.email,
      phone: data.phone || null,
      guests: data.guests,
      note: data.note || null,
    });

    if (error) throw new Error("Poptávku se nepodařilo uložit. Zkuste to prosím znovu.");
    return { success: true as const };
  });
