import { z } from "zod";

export const apartmentSlugs = ["namesti", "rodinny"] as const;
export type ApartmentSlug = (typeof apartmentSlugs)[number];

export const apartmentCapacity: Record<ApartmentSlug, number> = {
  namesti: 2,
  rodinny: 4,
};

function isRealIsoDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

const isoDate = z.string().refine(isRealIsoDate, "Zadejte platné datum.");

export const bookingRequestSchema = z
  .object({
    apartmentSlug: z.enum(apartmentSlugs),
    checkIn: isoDate,
    checkOut: isoDate,
    guestName: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(160),
    phone: z.string().trim().max(40).optional(),
    guests: z.number().int().min(1).max(4),
    note: z.string().trim().max(1000).optional(),
    consent: z.literal(true),
    website: z.string().max(0).optional(),
  })
  .superRefine((data, context) => {
    if (data.checkOut <= data.checkIn) {
      context.addIssue({
        code: "custom",
        path: ["checkOut"],
        message: "Odjezd musí následovat po příjezdu.",
      });
    }

    if (data.guests > apartmentCapacity[data.apartmentSlug]) {
      context.addIssue({
        code: "custom",
        path: ["guests"],
        message: "Počet hostů překračuje kapacitu apartmánu.",
      });
    }
  });

export type BookingRequestInput = z.infer<typeof bookingRequestSchema>;

export type AvailabilityStatus = "booking" | "setup" | "error";

export type AvailabilityResponse = {
  apartmentSlug: ApartmentSlug;
  busyDates: string[];
  status: AvailabilityStatus;
  syncedAt: string;
};
