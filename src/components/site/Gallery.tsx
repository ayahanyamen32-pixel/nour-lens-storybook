import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PHOTOS, type Category } from "./data";

const FILTERS: ("All" | Category)[] = ["All", "Portraits", "Events", "Graduations"];

export function Gallery() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const [index, setIndex] = useState<number | null>(null);
  const shown = filter === "All" ? PHOTOS : PHOTOS.filter((p) => p.category === filter);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const open = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setIndex(i);
  };
  const close = useCallback(() => {
    setIndex(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + shown.length) % shown.length)),
    [shown.length],
  );

  useEffect(() => {
    if (index === null) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  const current = index === null ? undefined : shown[index];

  return (
    <section id="gallery" className="bg-secondary py-20 md:py-28" aria-labelledby="gallery-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-deep">Portfolio</p>
        <div className="mt-3 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="gallery-title" className="text-4xl md:text-5xl">Selected work</h2>
          <div role="group" aria-label="Filter gallery" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  filter === f ? "border-primary bg-primary text-primary-foreground" : "border-input text-foreground hover:border-primary"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">{`Showing ${shown.length} ${filter === "All" ? "photos" : filter.toLowerCase()}`}</p>
        <ul className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {shown.map((p, i) => (
            <li key={p.src} className="mb-4 break-inside-avoid animate-fade-up">
              <button
                type="button"
                onClick={() => open(i)}
                className="group relative block w-full overflow-hidden"
                aria-label={`Open larger view: ${p.alt}`}
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className={`w-full object-cover transition duration-700 group-hover:scale-105 ${p.tall ? "aspect-[4/5]" : "aspect-[3/2]"}`}
                />
                <span className="absolute inset-0 flex items-end bg-linear-to-t from-overlay/70 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="text-xs uppercase tracking-[0.25em] text-primary-foreground">{p.category}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {current && index !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-overlay p-4"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <button ref={closeRef} type="button" onClick={close} aria-label="Close photo viewer" className="absolute right-4 top-4 p-2 text-primary-foreground">
            <X className="size-7" />
          </button>
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-2 p-2 text-primary-foreground md:left-6">
            <ChevronLeft className="size-8" />
          </button>
          <figure className="flex max-h-full max-w-5xl flex-col items-center">
            <img src={current.src} alt={current.alt} className="max-h-[80vh] w-auto max-w-full object-contain" />
            <figcaption className="mt-4 text-center text-sm text-primary-foreground/80">
              {current.alt} · {index + 1} / {shown.length}
            </figcaption>
          </figure>
          <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-2 p-2 text-primary-foreground md:right-6">
            <ChevronRight className="size-8" />
          </button>
        </div>
      )}
    </section>
  );
}
