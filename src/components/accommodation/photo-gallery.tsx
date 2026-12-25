import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { gallery } from "@/lib/accommodation";
import { cn } from "@/lib/utils";

const filters = ["Vše", "Apartmány", "Detaily", "Dům a okolí"];

export function PhotoGallery() {
  const [filter, setFilter] = useState("Vše");
  const [selected, setSelected] = useState<number | null>(null);
  const visiblePhotos = useMemo(
    () => gallery.filter((photo) => filter === "Vše" || photo.category === filter),
    [filter],
  );
  const selectedPhoto = selected === null ? null : visiblePhotos[selected];

  useEffect(() => {
    if (selected === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight")
        setSelected((current) => (current === null ? 0 : (current + 1) % visiblePhotos.length));
      if (event.key === "ArrowLeft")
        setSelected((current) =>
          current === null ? 0 : (current - 1 + visiblePhotos.length) % visiblePhotos.length,
        );
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected, visiblePhotos.length]);

  return (
    <>
      <div className="flex flex-wrap gap-2" aria-label="Filtrovat fotografie">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setFilter(item);
              setSelected(null);
            }}
            aria-pressed={filter === item}
            className={cn(
              "cursor-pointer rounded-full border px-5 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] transition-colors",
              filter === item
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border hover:bg-secondary",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-12 grid auto-rows-[240px] gap-4 sm:grid-cols-2 sm:auto-rows-[300px] lg:grid-cols-3">
        {visiblePhotos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setSelected(index)}
            className={cn(
              "image-frame group cursor-pointer text-left",
              (index === 0 || index === 5) && "sm:col-span-2",
              index === 2 && "sm:row-span-2",
            )}
            aria-label={`Zvětšit fotografii: ${photo.caption}`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              className="size-full object-cover"
              loading="lazy"
            />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-primary/85 to-transparent p-5 pt-16 text-primary-foreground">
              <span>
                <span className="block text-[0.6rem] uppercase tracking-[0.16em] opacity-70">
                  {photo.category}
                </span>
                <span className="mt-1 block font-display text-2xl">{photo.caption}</span>
              </span>
              <Expand className="size-5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
            </span>
          </button>
        ))}
      </div>

      {selectedPhoto && selected !== null && (
        <div
          className="fixed inset-0 z-[70] grid place-items-center bg-primary/95 p-4 text-primary-foreground sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.caption}
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="absolute right-5 top-5 grid size-12 cursor-pointer place-items-center rounded-full border border-primary-foreground/35 transition-colors hover:bg-primary-foreground/10"
            aria-label="Zavřít fotografii"
          >
            <X className="size-5" />
          </button>
          <div
            className="flex max-h-full w-full max-w-6xl flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              className="max-h-[76vh] w-full object-contain"
            />
            <div className="mt-5 flex items-center justify-between gap-5">
              <div>
                <p className="font-display text-2xl">{selectedPhoto.caption}</p>
                <p className="mt-1 text-xs text-primary-foreground/65">
                  {selected + 1} / {visiblePhotos.length}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelected((selected - 1 + visiblePhotos.length) % visiblePhotos.length)
                  }
                  className="grid size-11 cursor-pointer place-items-center rounded-full border border-primary-foreground/35 hover:bg-primary-foreground/10"
                  aria-label="Předchozí fotografie"
                >
                  <ArrowLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelected((selected + 1) % visiblePhotos.length)}
                  className="grid size-11 cursor-pointer place-items-center rounded-full border border-primary-foreground/35 hover:bg-primary-foreground/10"
                  aria-label="Následující fotografie"
                >
                  <ArrowRight className="size-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
