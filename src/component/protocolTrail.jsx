import { useId, useRef, useState } from "react";
import { Check, ChevronRight, ArrowLeft, ArrowRight } from "lucide-react";

/**
 * A service process shown as a breadcrumb: every step sits in one row,
 * linked by chevrons. Choosing a step (click, tap or arrow keys) opens its
 * detail in the panel below; steps already passed are ticked off.
 *
 * Nothing moves with the scroll, so the page scrolls freely both ways.
 * Built as tabs (arrow keys move between steps). Every step's panel is in
 * the server-rendered HTML; only the chosen one is shown.
 */
const ProtocolTrail = ({ heading, steps, tone = "white" }) => {
  const n = steps.length;
  const uid = useId();
  const [active, setActive] = useState(0);
  const railRef = useRef(null);
  const crumbRefs = useRef([]);

  const go = (i, focus = false) => {
    const next = Math.max(0, Math.min(n - 1, i));
    setActive(next);
    // Keep the chosen crumb in view on narrow screens, without moving the page.
    const rail = railRef.current;
    const crumb = crumbRefs.current[next];
    if (rail && crumb) {
      rail.scrollTo({
        left: crumb.offsetLeft - (rail.clientWidth - crumb.offsetWidth) / 2,
        behavior: "smooth",
      });
      if (focus) crumb.focus({ preventScroll: true });
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1, true); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1, true); }
    if (e.key === "Home") { e.preventDefault(); go(0, true); }
    if (e.key === "End") { e.preventDefault(); go(n - 1, true); }
  };
  const bg = tone === "bone" ? "bg-bone" : "bg-white";

  return (
    <div className={`${bg} section-y`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <h3 className="text-2xl md:text-3xl font-bold">{heading}</h3>
          <p className="text-sm font-semibold text-ink-muted tabular shrink-0" aria-hidden="true">
            Step {active + 1} of {n}
          </p>
        </div>

        {/* The breadcrumb */}
        <div className="mt-6">
          <div
            ref={railRef}
            role="tablist"
            aria-label={heading}
            onKeyDown={onKeyDown}
            className="crumbs flex items-center gap-1 overflow-x-auto snap-x rounded-2xl bg-white ring-1 ring-bone-300 p-1.5 shadow-sm"
          >
            {steps.map(([t], i) => {
              const state = i === active ? "active" : i < active ? "done" : "todo";
              return (
                <div key={t} className="flex items-center gap-1 shrink-0 snap-center">
                  {i > 0 && (
                    <ChevronRight
                      size={16}
                      aria-hidden="true"
                      className={i <= active ? "text-brand-400" : "text-bone-300"}
                    />
                  )}
                  <button
                    type="button"
                    role="tab"
                    id={`${uid}-tab-${i}`}
                    aria-selected={i === active}
                    aria-controls={`${uid}-panel-${i}`}
                    tabIndex={i === active ? 0 : -1}
                    ref={(el) => { crumbRefs.current[i] = el; }}
                    onClick={() => go(i)}
                    className={`group flex items-center gap-2.5 rounded-xl py-2 pl-2 pr-3.5 text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${
                      state === "active"
                        ? "bg-brand-900 text-white shadow-md shadow-brand-950/20"
                        : state === "done"
                          ? "text-brand-800 hover:bg-brand-50"
                          : "text-ink-muted hover:bg-bone hover:text-ink"
                    }`}
                  >
                    <span
                      className={`inline-flex w-7 h-7 shrink-0 items-center justify-center rounded-lg font-display text-sm font-bold transition-colors duration-200 ${
                        state === "active"
                          ? "bg-brass-300 text-brand-950"
                          : state === "done"
                            ? "bg-brand-100 text-brand-700"
                            : "bg-bone text-ink-muted group-hover:bg-bone-300/60"
                      }`}
                    >
                      {state === "done" ? <Check size={14} strokeWidth={3} aria-hidden="true" /> : i + 1}
                    </span>
                    {t}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* The chosen step */}
        <div className="relative mt-4 overflow-hidden rounded-3xl bg-brand-900 bugs-dark text-white"
        >
          {/* Thin progress rule along the top edge */}
          <div className="absolute inset-x-0 top-0 h-1 bg-white/10" aria-hidden="true">
            <div
              className="h-full bg-brass-300 transition-[width] duration-500 ease-out"
              style={{ width: `${((active + 1) / n) * 100}%` }}
            />
          </div>

          {steps.map(([title, body], i) => (
            <div
              key={title}
              role="tabpanel"
              id={`${uid}-panel-${i}`}
              aria-labelledby={`${uid}-tab-${i}`}
              hidden={i !== active}
              className="step-in relative grid gap-6 p-7 sm:p-10 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-10"
            >
              <span className="font-display text-6xl sm:text-7xl font-bold leading-none text-brass-300/90 tabular" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h4 className="font-display text-2xl sm:text-3xl font-bold">{title}</h4>
                <p className="mt-2 max-w-2xl text-brand-100/85 leading-relaxed">{body}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(i - 1)}
                  disabled={i === 0}
                  aria-label="Previous step"
                  className="inline-flex w-11 h-11 items-center justify-center rounded-full ring-1 ring-white/25 text-white transition-colors hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent"
                >
                  <ArrowLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(i + 1)}
                  disabled={i === n - 1}
                  aria-label="Next step"
                  className="inline-flex w-11 h-11 items-center justify-center rounded-full bg-brass-300 text-brand-950 transition-colors hover:bg-brass-100 disabled:opacity-30"
                >
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProtocolTrail;
