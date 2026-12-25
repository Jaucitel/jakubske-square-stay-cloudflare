import type { ApartmentSlug } from "./booking";

const feedEnvironmentNames: Record<ApartmentSlug, string> = {
  namesti: "BOOKING_ICAL_NAMESTI",
  rodinny: "BOOKING_ICAL_RODINNY",
};

function addUtcDays(date: Date, days: number) {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result;
}

function toIsoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

function parseICalDate(value: string) {
  const match = value.match(/^(\d{4})(\d{2})(\d{2})/);
  if (!match) return undefined;
  const iso = `${match[1]}-${match[2]}-${match[3]}`;
  const date = new Date(`${iso}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) || toIsoDate(date) !== iso ? undefined : date;
}

export function parseICalBusyDates(calendarText: string, today: string) {
  const unfolded = calendarText.replace(/\r?\n[ \t]/g, "");
  const busyDates = new Set<string>();
  const earliest = new Date(`${today}T00:00:00.000Z`);
  const latest = addUtcDays(earliest, 730);
  let event: Record<string, string> | undefined;

  for (const line of unfolded.split(/\r?\n/)) {
    if (line === "BEGIN:VEVENT") {
      event = {};
      continue;
    }
    if (line === "END:VEVENT") {
      if (event && event["STATUS"]?.toUpperCase() !== "CANCELLED") {
        const startValue = event["DTSTART"];
        const endValue = event["DTEND"];
        const start = startValue ? parseICalDate(startValue) : undefined;
        const end = endValue ? parseICalDate(endValue) : undefined;

        if (start && end && end > start) {
          let night = start < earliest ? earliest : start;
          const finalNight = end > latest ? latest : end;
          let count = 0;
          while (night < finalNight && count < 730) {
            busyDates.add(toIsoDate(night));
            night = addUtcDays(night, 1);
            count += 1;
          }
        }
      }
      event = undefined;
      continue;
    }
    if (!event) continue;

    const separator = line.indexOf(":");
    if (separator < 0) continue;
    const property = line.slice(0, separator).split(";", 1)[0]?.toUpperCase();
    if (property === "DTSTART" || property === "DTEND" || property === "STATUS") {
      event[property] = line.slice(separator + 1).trim();
    }
  }

  return [...busyDates].sort();
}

function assertBookingFeedUrl(value: string) {
  const url = new URL(value);
  const isBookingHost =
    url.hostname === "booking.com" || url.hostname.endsWith(".booking.com");
  if (url.protocol !== "https:" || !isBookingHost) {
    throw new Error("Invalid Booking.com calendar URL");
  }
  return url;
}

export function bookingFeedEnvironmentName(apartmentSlug: ApartmentSlug) {
  return feedEnvironmentNames[apartmentSlug];
}

export async function fetchBookingBusyDates(apartmentSlug: ApartmentSlug, feedUrl: string) {
  const url = assertBookingFeedUrl(feedUrl);
  const response = await fetch(url, {
    redirect: "manual",
    signal: AbortSignal.timeout(8000),
    headers: { Accept: "text/calendar" },
  });
  if (!response.ok) throw new Error("Booking.com calendar could not be loaded");

  const calendarText = await response.text();
  if (calendarText.length > 2_000_000 || !calendarText.includes("BEGIN:VCALENDAR")) {
    throw new Error("Invalid Booking.com calendar response");
  }

  return parseICalBusyDates(calendarText, toIsoDate(new Date()));
}
