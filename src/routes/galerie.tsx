import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/accommodation/page-intro";
import { PhotoGallery } from "@/components/accommodation/photo-gallery";
import { Reveal } from "@/components/accommodation/reveal";

export const Route = createFileRoute("/galerie")({
  head: () => ({
    meta: [
      { title: "Fotogalerie | Apartmány Jakubské náměstí" },
      {
        name: "description",
        content:
          "Fotografie apartmánů, jejich vybavení, historického domu a okolní krajiny v České Kamenici.",
      },
      { property: "og:title", content: "Galerie Apartmánů Jakubské náměstí" },
      {
        property: "og:description",
        content: "Nahlédněte do apartmánů a nechte se naladit atmosférou historického domu.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Fotogalerie"
        index="03 / Atmosféra"
        title="Prohlédněte si místo, které má duši."
        description="Přirozené materiály, zachovalé detaily a světlo, které během dne mění každý pokoj. Otevřete fotografii a nechte se unést."
      />
      <section className="section-space pt-14 lg:pt-20">
        <Reveal className="page-shell">
          <PhotoGallery />
        </Reveal>
      </section>
    </main>
  );
}
