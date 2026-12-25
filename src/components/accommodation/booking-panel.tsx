import { useState, type FormEvent } from "react";
import { useSuspenseQuery, type UseSuspenseQueryOptions } from "@tanstack/react-query";
import {
  ArrowRight,
  CalendarDays,
  Check,
  CircleAlert,
  Cloud,
  LoaderCircle,
  Moon,
  Users,
} from "lucide-react";
import { addYears, eachDayOfInterval, format, parseISO, startOfDay } from "date-fns";
import { cs } from "date-fns/locale";
import type { DateRange } from "react-day-picker";
import { apartments } from "@/lib/accommodation";
import {
  apartmentCapacity,
  type ApartmentSlug,
  type AvailabilityResponse,
} from "@/lib/booking";
import { submitBookingRequest } from "@/lib/booking.functions";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type AvailabilityOptions = (
  apartmentSlug: ApartmentSlug,
) => UseSuspenseQueryOptions<AvailabilityResponse, Error, AvailabilityResponse, string[]>;

type BookingPanelProps = {
  initialApartment: ApartmentSlug;
  availabilityOptions: AvailabilityOptions;
};

function toDateKey(date: Date) {
  return format(date, "yyyy-MM-dd");
}

function formatStayDate(date: Date | undefined) {
  return date ? format(date, "d. M. yyyy", { locale: cs }) : "—";
}

export function BookingPanel({ initialApartment, availabilityOptions }: BookingPanelProps) {
  const isMobile = useIsMobile();
  const [apartmentSlug, setApartmentSlug] = useState<ApartmentSlug>(initialApartment);
  const [range, setRange] = useState<DateRange>();
  const [guests, setGuests] = useState(2);
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string>();
  const [submitted, setSubmitted] = useState(false);
  const { data: availability } = useSuspenseQuery(availabilityOptions(apartmentSlug));
  const apartment = apartments.find((item) => item.slug === apartmentSlug) ?? apartments[0]!;
  const capacity = apartmentCapacity[apartmentSlug];
  const busyDates = new Set(availability.busyDates);
  const today = startOfDay(new Date());
  const nights =
    range?.from && range.to
      ? eachDayOfInterval({ start: range.from, end: range.to }).slice(0, -1).length
      : 0;

  const chooseApartment = (slug: ApartmentSlug) => {
    setApartmentSlug(slug);
    setRange(undefined);
    setGuests((current) => Math.min(current, apartmentCapacity[slug]));
    setMessage(undefined);
    setSubmitted(false);
  };

  const chooseRange = (nextRange: DateRange | undefined) => {
    setMessage(undefined);
    if (nextRange?.from && nextRange.to) {
      const selectedNights = eachDayOfInterval({
        start: nextRange.from,
        end: nextRange.to,
      }).slice(0, -1);
      if (selectedNights.some((night) => busyDates.has(toDateKey(night)))) {
        setRange({ from: nextRange.to, to: undefined });
        setMessage("Ve zvoleném rozsahu je obsazená noc. Vyberte prosím jiný termín.");
        return;
      }
    }
    setRange(nextRange);
    setSubmitted(false);
  };

  const sendRequest = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(undefined);
    if (!range?.from || !range.to) {
      setMessage("Nejprve vyberte příjezd a odjezd.");
      return;
    }
    if (!consent) {
      setMessage("Pro odeslání poptávky je potřeba souhlasit se zpracováním údajů.");
      return;
    }

    const form = new FormData(event.currentTarget);
    setIsSubmitting(true);
    try {
      await submitBookingRequest({
        data: {
          apartmentSlug,
          checkIn: toDateKey(range.from),
          checkOut: toDateKey(range.to),
          guestName: String(form.get("guestName") ?? ""),
          email: String(form.get("email") ?? ""),
          phone: String(form.get("phone") ?? ""),
          guests,
          note: String(form.get("note") ?? ""),
          consent: true,
          website: String(form.get("website") ?? ""),
        },
      });
      setSubmitted(true);
      event.currentTarget.reset();
      setConsent(false);
    } catch (error) {
      setMessage(
        error instanceof Error && error.message.includes("Vybraný termín")
          ? error.message
          : "Poptávku se nepodařilo odeslat. Zkuste to prosím znovu.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2" aria-label="Výběr apartmánu">
        {apartments.map((item, index) => {
          const slug = item.slug as ApartmentSlug;
          const selected = slug === apartmentSlug;
          return (
            <button
              key={item.slug}
              type="button"
              aria-pressed={selected}
              onClick={() => chooseApartment(slug)}
              className={cn(
                "group flex items-center gap-4 border p-3 text-left transition-colors",
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background hover:border-clay",
              )}
            >
              <img
                src={item.image}
                alt=""
                className="size-20 shrink-0 object-cover sm:size-24 md:size-20 xl:size-24"
              />
              <span>
                <span
                  className={cn(
                    "text-[0.58rem] font-semibold uppercase tracking-[0.16em]",
                    selected ? "text-primary-foreground/65" : "text-clay",
                  )}
                >
                  0{index + 1} · {apartmentCapacity[slug]} hosté
                </span>
                <span className="mt-2 block font-display text-2xl font-light leading-none">
                  {item.name}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-8">
        <section className="lg:col-span-7" aria-labelledby="calendar-heading">
          <div className="flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow text-clay">01 / Termín</span>
              <h2 id="calendar-heading" className="mt-4 font-display text-4xl font-light">
                Kdy k nám přijedete?
              </h2>
            </div>
            <div
              className={cn(
                "flex items-center gap-2 text-xs",
                availability.status === "booking" ? "text-primary" : "text-muted-foreground",
              )}
              role="status"
            >
              {availability.status === "booking" ? (
                <Cloud className="size-4" />
              ) : (
                <CircleAlert className="size-4" />
              )}
              {availability.status === "booking" && "Obsazenost z Booking.com"}
              {availability.status === "setup" && "Kalendář čeká na propojení"}
              {availability.status === "error" && "Obsazenost ověříme osobně"}
            </div>
          </div>

          {availability.status !== "booking" && (
            <p className="mt-5 border-l-2 border-clay pl-4 text-sm leading-6 text-muted-foreground">
              {availability.status === "setup"
                ? "Automatická obsazenost zatím není připojená. Termín můžete poptat a dostupnost vám potvrdíme."
                : "Kalendář se nyní nepodařilo načíst. Termín můžete poptat a aktuální dostupnost ověříme."}
            </p>
          )}

          <div className="mt-7 overflow-x-auto">
            <Calendar
              mode="range"
              selected={range}
              onSelect={chooseRange}
              numberOfMonths={isMobile ? 1 : 2}
              locale={cs}
              showOutsideDays={false}
              disabled={[
                { before: today, after: addYears(today, 2) },
                ...availability.busyDates.map((date) => parseISO(date)),
              ]}
              modifiers={{ booked: availability.busyDates.map((date) => parseISO(date)) }}
              modifiersClassNames={{
                booked: "bg-secondary text-muted-foreground line-through",
              }}
              className="w-full bg-transparent p-0 [--cell-size:2.65rem] sm:[--cell-size:3rem]"
              classNames={{ months: "w-full justify-between gap-8", root: "w-full" }}
            />
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-5 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="size-3 border border-border bg-background" /> Volný den
            </span>
            <span className="flex items-center gap-2">
              <span className="size-3 bg-secondary" /> Obsazeno
            </span>
            <span className="flex items-center gap-2">
              <span className="size-3 bg-primary" /> Váš výběr
            </span>
          </div>
        </section>

        <section className="lg:col-span-5 lg:pl-8" aria-labelledby="request-heading">
          <span className="eyebrow text-clay">02 / Nezávazná poptávka</span>
          <h2 id="request-heading" className="mt-4 font-display text-4xl font-light">
            Řekněte nám o sobě.
          </h2>

          <div className="mt-7 grid grid-cols-3 gap-3 border-y border-border py-5 text-sm">
            <div>
              <CalendarDays className="size-4 text-clay" />
              <p className="mt-2 text-[0.6rem] uppercase tracking-[0.12em] text-muted-foreground">
                Příjezd
              </p>
              <p className="mt-1 font-semibold">{formatStayDate(range?.from)}</p>
            </div>
            <div>
              <CalendarDays className="size-4 text-clay" />
              <p className="mt-2 text-[0.6rem] uppercase tracking-[0.12em] text-muted-foreground">
                Odjezd
              </p>
              <p className="mt-1 font-semibold">{formatStayDate(range?.to)}</p>
            </div>
            <div>
              <Moon className="size-4 text-clay" />
              <p className="mt-2 text-[0.6rem] uppercase tracking-[0.12em] text-muted-foreground">
                Nocí
              </p>
              <p className="mt-1 font-semibold">{nights || "—"}</p>
            </div>
          </div>

          {submitted ? (
            <div className="mt-8 bg-primary p-7 text-primary-foreground" role="status">
              <span className="grid size-11 place-items-center rounded-full border border-primary-foreground/30">
                <Check className="size-5" />
              </span>
              <h3 className="mt-6 font-display text-3xl font-light">Poptávka je u nás.</h3>
              <p className="mt-3 text-sm leading-7 text-primary-foreground/75">
                Děkujeme. Termín zatím není rezervovaný; po ověření dostupnosti vám pobyt osobně
                potvrdíme na uvedený e-mail.
              </p>
              <Button
                type="button"
                variant="outline-hero"
                className="mt-6"
                onClick={() => setSubmitted(false)}
              >
                Nová poptávka
              </Button>
            </div>
          ) : (
            <form className="mt-8 space-y-5" onSubmit={sendRequest}>
              <div>
                <Label htmlFor="guestName">Jméno a příjmení</Label>
                <Input
                  id="guestName"
                  name="guestName"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  className="mt-2 h-12 rounded-none"
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div>
                  <Label htmlFor="email">E-mail</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    autoComplete="email"
                    className="mt-2 h-12 rounded-none"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Telefon (nepovinný)</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    maxLength={40}
                    autoComplete="tel"
                    className="mt-2 h-12 rounded-none"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="guests">Počet hostů</Label>
                <div className="mt-2 flex items-center gap-3">
                  <Users className="size-5 text-clay" />
                  <select
                    id="guests"
                    name="guests"
                    value={guests}
                    onChange={(event) => setGuests(Number(event.target.value))}
                    className="h-12 flex-1 cursor-pointer border border-input bg-background px-3 text-sm"
                  >
                    {Array.from({ length: capacity }, (_, index) => index + 1).map((count) => (
                      <option key={count} value={count}>
                        {count} {count === 1 ? "host" : count < 5 ? "hosté" : "hostů"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <Label htmlFor="note">Zpráva (nepovinná)</Label>
                <Textarea
                  id="note"
                  name="note"
                  maxLength={1000}
                  rows={4}
                  placeholder="Přibližný čas příjezdu nebo cokoli, co máme vědět…"
                  className="mt-2 rounded-none"
                />
              </div>
              <div className="absolute -left-[10000px] size-px overflow-hidden" aria-hidden="true">
                <Label htmlFor="website">Web</Label>
                <Input id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="flex items-start gap-3">
                <Checkbox
                  id="consent"
                  checked={consent}
                  onCheckedChange={(checked) => setConsent(checked === true)}
                  className="mt-0.5"
                />
                <Label htmlFor="consent" className="cursor-pointer text-xs font-normal leading-5">
                  Souhlasím se zpracováním údajů pro vyřízení této poptávky.
                </Label>
              </div>
              {message && (
                <p className="border-l-2 border-destructive pl-3 text-sm leading-6 text-destructive" role="alert">
                  {message}
                </p>
              )}
              <Button
                type="submit"
                size="xl"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? <LoaderCircle className="animate-spin" /> : <ArrowRight />}
                {isSubmitting ? "Odesíláme poptávku" : "Odeslat nezávaznou poptávku"}
              </Button>
              <p className="text-xs leading-5 text-muted-foreground">
                Odesláním nevzniká závazná rezervace. Termín se zablokuje až po osobním
                potvrzení pobytu.
              </p>
            </form>
          )}
        </section>
      </div>

      <div className="mt-20 grid gap-8 border-t border-border pt-10 sm:grid-cols-3">
        <div>
          <span className="font-display text-3xl text-clay">01</span>
          <h3 className="mt-3 font-semibold">Vyberete termín</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Kalendář po propojení zobrazí obsazené noci z Booking.com.
          </p>
        </div>
        <div>
          <span className="font-display text-3xl text-clay">02</span>
          <h3 className="mt-3 font-semibold">Odešlete poptávku</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Bez platby a bez závazku. Stačí základní kontaktní údaje.
          </p>
        </div>
        <div>
          <span className="font-display text-3xl text-clay">03</span>
          <h3 className="mt-3 font-semibold">Potvrdíme pobyt</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Dostupnost osobně ověříme a ozveme se vám s potvrzením.
          </p>
        </div>
      </div>

      <div className="mt-16 flex justify-center">
        <a href="/kontakt" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
          Raději se zeptat osobně
        </a>
      </div>
    </div>
  );
}
