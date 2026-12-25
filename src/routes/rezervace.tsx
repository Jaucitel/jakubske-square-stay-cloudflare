import { queryOptions } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { BookingPanel } from "@/components/accommodation/booking-panel";
import { PageIntro } from "@/components/accommodation/page-intro";
import { apartmentSlugs, type ApartmentSlug } from "@/lib/booking";
import { getBookingAvailability } from "@/lib/booking.functions";

const availabilityOptions = (apartmentSlug: ApartmentSlug) =>
  queryOptions({
    queryKey: ["booking-availability", apartmentSlug],
    queryFn: () => getBookingAvailability({ data: { apartmentSlug } }),
    staleTime: 30 * 60 * 1000,
  });

export const Route = createFileRoute("/rezervace")({
  validateSearch: (search): { apartman: ApartmentSlug } => ({
    apartman: apartmentSlugs.includes(search["apartman"] as ApartmentSlug)
      ? (search["apartman"] as ApartmentSlug)
      : "namesti",
  }),
  loaderDeps: ({ search }) => ({ apartmentSlug: search.apartman }),
  loader: ({ context, deps }) =>
    context.queryClient.ensureQueryData(availabilityOptions(deps.apartmentSlug)),
  head: () => ({
    meta: [
      { title: "Obsazenost a poptávka pobytu | Apartmány Jakubské náměstí" },
      {
        name: "description",
        content:
          "Zkontrolujte obsazenost apartmánů v České Kamenici a odešlete nezávaznou poptávku pobytu. Obsazenost lze synchronizovat s Booking.com.",
      },
      { property: "og:title", content: "Obsazenost Apartmánů Jakubské náměstí" },
      {
        property: "og:description",
        content: "Vyberte apartmán a termín a odešlete nezávaznou poptávku pobytu.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BookingPage,
});

function BookingPage() {
  const { apartman } = Route.useSearch();

  return (
    <main>
      <PageIntro
        eyebrow="Obsazenost a poptávka"
        index="05 / Váš pobyt"
        title="Najděte svůj termín."
        description="Vyberte apartmán a noci, které vám vyhovují. Poptávka je nezávazná a pobyt vám osobně potvrdíme."
      />
      <section className="section-space pt-14 lg:pt-20">
        <div className="page-shell">
          <BookingPanel initialApartment={apartman} availabilityOptions={availabilityOptions} />
        </div>
      </section>
    </main>
  );
}
