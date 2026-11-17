import { useEffect, useRef, useState } from "react";
import { Users, Clock, UserCheck } from "lucide-react";
import { yearsOperating } from "../siteConfig";

// `value` must be a plain number (10000, not "10,000") — the count-up
// animation multiplies it, and text with a comma turns into NaN.
// Thousands separators are added when the number is displayed.
const stats = [
  { icon: Users, label: "Fumigation sessions", value: 10000, suffix: "+" },
  { icon: Clock, label: "Years in business", value: yearsOperating, suffix: "+" },
  { icon: UserCheck, label: "Trained technicians", value: 7, suffix: "" },
];

const DURATION = 1400;

const CounterItem = ({ icon: Icon, label, value, suffix }) => {
  const ref = useRef(null);

  // Starts at the real figure on the server and in the browser alike, so
  // the prerendered HTML hydrates without a mismatch and crawlers see the
  // number. If the row is off screen when the page loads, it is quietly
  // reset to zero and counts up when scrolled into view. If it is already
  // visible (or motion is reduced), it simply stays put.
  const [count, setCount] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let frame;
    let armed = false;

    const animate = () => {
      const start = performance.now();
      // Eased by elapsed time rather than a fixed step, so every counter
      // finishes together regardless of how large its number is.
      const tick = (now) => {
        const progress = Math.min((now - start) / DURATION, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !armed) {
          armed = true;
          setCount(0);
        } else if (entry.isIntersecting) {
          io.disconnect();
          if (armed) animate();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center text-center px-6 py-2"
    >
      <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-white/10 border border-white/15 mb-5">
        <Icon className="w-6 h-6 text-brass-300" aria-hidden="true" />
      </span>

      {/* Screen readers get the final figure, not every frame of the count. */}
      <span className="sr-only">
        {value.toLocaleString("en-NG")}
        {suffix} {label}
      </span>
      <span aria-hidden="true" className="font-display text-5xl md:text-6xl font-bold text-white tabular leading-none">
        {count.toLocaleString("en-NG")}
        {suffix}
      </span>

      <span className="mt-3 h-px w-8 bg-brass-500/50" aria-hidden="true" />

      <p aria-hidden="true" className="mt-3 eyebrow text-brand-100/70">{label}</p>
    </div>
  );
};

export default function AboutUsCounter() {
  return (
    <section className="relative overflow-hidden bg-brand-900 bugs-dark section-y">
      <div className="relative max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {stats.map((stat) => (
            <div key={stat.label} className="py-8 sm:py-0">
              <CounterItem {...stat} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
