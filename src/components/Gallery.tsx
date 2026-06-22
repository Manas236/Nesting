import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export interface GalleryImage {
  src: string;
  alt: string;
  /** Project short name, used as the filter label. */
  project: string;
}
interface Props {
  images: GalleryImage[];
  /** Hide the per-project filter chips (e.g. on a single-project detail page). */
  showFilters?: boolean;
}

/**
 * Filterable photo grid with an accessible lightbox. Keyboard: Esc closes,
 * ArrowLeft/ArrowRight navigate, focus is trapped while open and restored to
 * the triggering thumbnail on close. Motion is gated behind reduced-motion.
 */
export default function Gallery({ images, showFilters = true }: Props) {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<string>("All");
  const [index, setIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const filters = useMemo(
    () => ["All", ...Array.from(new Set(images.map((i) => i.project)))],
    [images],
  );
  const shown = useMemo(
    () => (filter === "All" ? images : images.filter((i) => i.project === filter)),
    [images, filter],
  );

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % shown.length)),
    [shown.length],
  );
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + shown.length) % shown.length)),
    [shown.length],
  );

  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "Tab") {
        const items = dialogRef.current?.querySelectorAll<HTMLElement>(
          "button:not([disabled])",
        );
        if (!items || items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      triggerRef.current?.focus();
    };
  }, [open, close, next, prev]);

  const current = index !== null ? shown[index] : null;

  return (
    <div>
      {/* Filter chips */}
      {showFilters && (
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter gallery by project">
        {filters.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={active}
              className={
                "rounded-pill px-4 py-2 text-sm font-medium transition-colors " +
                (active
                  ? "bg-ink-900 text-cream-50"
                  : "bg-sand-100 text-ink-600 hover:bg-stone-200 hover:text-ink-900")
              }
            >
              {f}
            </button>
          );
        })}
      </div>
      )}

      {/* Grid */}
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {shown.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setIndex(i);
              }}
              className="group block w-full overflow-hidden rounded-2xl shadow-soft ring-1 ring-ink-900/5 focus-visible:outline-2 focus-visible:outline-offset-2"
              aria-label={`View larger: ${img.alt}`}
            >
              <span className="block aspect-square overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {shown.length === 0 && (
        <p className="py-12 text-center text-ink-600">No images for this filter yet.</p>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {open && current && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/85 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            onClick={close}
          >
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={`Image viewer: ${current.alt}`}
              className="relative w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between text-cream-50">
                <span className="text-sm font-medium">
                  {current.project} · {(index ?? 0) + 1}/{shown.length}
                </span>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close image viewer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 transition-colors hover:bg-cream-50/20"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="6" y1="18" x2="18" y2="6" />
                  </svg>
                </button>
              </div>

              <motion.img
                key={current.src}
                src={current.src}
                alt={current.alt}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-h-[75vh] w-full rounded-card object-contain"
              />

              <div className="mt-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous image"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 transition-colors hover:bg-cream-50 hover:text-ink-900"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                </button>
                <p className="px-4 text-center text-sm text-cream-50/80">{current.alt}</p>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next image"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 transition-colors hover:bg-cream-50 hover:text-ink-900"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
