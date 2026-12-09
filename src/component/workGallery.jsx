import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { X, ChevronLeft, ChevronRight, Expand, ArrowRight } from "lucide-react";
import { workPhotos, workVideo } from "../workPhotos";

/**
 * "Our work" gallery: real photos and a short clip from jobs. Clicking a
 * photo opens it full size in a dialog, with arrow keys to step through.
 *
 * Full layout (home, about) at lg: video (1×2), feature photo (2×2), two
 * photos stacked beside it, then three photos and a booking tile. Phones
 * get two columns, filled with grid-flow-dense so there are no holes.
 * `compact` shows four photos in one row, without the video.
 */

const WorkVideo = () => {
  const ref = useRef(null);

  // Play only while on screen, and never for people who ask for reduced
  // motion: they get the poster and the browser's play button instead.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => { video.controls = true; });
        else video.pause();
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="relative row-span-2 overflow-hidden rounded-2xl bg-brand-950">
      <video
        ref={ref}
        src={workVideo.src}
        poster={workVideo.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={workVideo.caption}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500" aria-hidden="true" />
        On the job
      </span>
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pt-10 text-sm font-semibold text-white">
        {workVideo.caption}
      </figcaption>
    </figure>
  );
};

const PhotoTile = ({ photo, onOpen, className = "", sizes }) => (
  <button
    type="button"
    onClick={onOpen}
    className={`group relative overflow-hidden rounded-2xl bg-bone-300 aspect-square text-left focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${className}`}
  >
    <img
      src={photo.small}
      srcSet={`${photo.small} 560w, ${photo.src} 1000w`}
      sizes={sizes}
      alt={photo.alt}
      width="560"
      height="560"
      loading="lazy"
      decoding="async"
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
    />
    <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 pt-10 text-sm font-semibold leading-snug text-white">
      {photo.caption}
    </span>
    <span className="absolute top-3 right-3 inline-flex w-8 h-8 items-center justify-center rounded-full bg-black/45 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
      <Expand size={15} />
    </span>
  </button>
);

const Lightbox = ({ index, onClose, onStep }) => {
  const ref = useRef(null);
  const open = index !== null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const photo = open ? workPhotos[index] : null;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") onStep(1);
        if (e.key === "ArrowLeft") onStep(-1);
      }}
      aria-label="Job photo"
      className="m-auto max-h-[92vh] w-[min(92vw,56rem)] overflow-visible bg-transparent p-0 backdrop:bg-black/85"
    >
      {photo && (
        <figure className="relative mx-auto w-fit">
          <img
            src={photo.src}
            alt={photo.alt}
            width="1000"
            height="1000"
            className="mx-auto max-h-[80vh] w-auto rounded-2xl object-contain"
          />
          <figcaption className="mt-3 flex items-center justify-between gap-4 text-white">
            <span className="font-semibold">{photo.caption}</span>
            <span className="text-sm text-white/70 tabular">
              {index + 1} / {workPhotos.length}
            </span>
          </figcaption>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo"
            className="absolute -top-3 -right-3 inline-flex w-10 h-10 items-center justify-center rounded-full bg-white text-ink shadow-lg"
          >
            <X size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label="Previous photo"
            className="absolute left-2 top-[40%] inline-flex w-11 h-11 items-center justify-center rounded-full bg-white/90 text-ink shadow-lg hover:bg-white"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label="Next photo"
            className="absolute right-2 top-[40%] inline-flex w-11 h-11 items-center justify-center rounded-full bg-white/90 text-ink shadow-lg hover:bg-white"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </figure>
      )}
    </dialog>
  );
};

const WorkGallery = ({
  id = "our-work",
  eyebrow = "Our work",
  heading = "Out on jobs across Lagos",
  intro = "Photos and video from our own technicians on real jobs. No stock images.",
  compact = false,
  tone = "white",
  className = "",
}) => {
  const [open, setOpen] = useState(null);
  const step = (d) => setOpen((i) => (i + d + workPhotos.length) % workPhotos.length);
  const [feature, ...rest] = workPhotos;

  return (
    <section id={id} className={`${tone === "bone" ? "bg-bone" : "bg-white"} section-y scroll-mt-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="eyebrow text-brass-600">{eyebrow}</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold leading-tight">{heading}</h2>
            {intro && <p className="mt-3 text-ink-soft leading-relaxed">{intro}</p>}
          </div>
        </div>

        {compact ? (
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {workPhotos.slice(0, 4).map((p, i) => (
              <PhotoTile
                key={p.id}
                photo={p}
                onOpen={() => setOpen(i)}
                sizes="(min-width: 1024px) 300px, 50vw"
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 grid-flow-dense gap-3 sm:gap-4">
            <WorkVideo />
            <PhotoTile
              photo={feature}
              onOpen={() => setOpen(0)}
              className="col-span-2 row-span-2"
              sizes="(min-width: 1024px) 620px, 100vw"
            />
            {rest.map((p, i) => (
              <PhotoTile
                key={p.id}
                photo={p}
                onOpen={() => setOpen(i + 1)}
                sizes="(min-width: 1024px) 300px, 50vw"
              />
            ))}
            <div className="aspect-square rounded-2xl bg-brand-900 bugs-dark relative overflow-hidden p-5 flex flex-col justify-end">
              <p className="relative font-display text-xl sm:text-2xl font-bold leading-tight text-white">
                Want this at your property?
              </p>
              <Link
                to="/contact"
                className="relative mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brass-300 hover:text-brass-100"
              >
                Book an inspection <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>

      <Lightbox index={open} onClose={() => setOpen(null)} onStep={step} />
    </section>
  );
};

export default WorkGallery;
