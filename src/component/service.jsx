import { Link } from "react-router-dom";
import { Bug, ArrowRight, Check } from "lucide-react";
import { services } from "../data";
import { iconMap } from "../serviceIcons";

const featured = services.find((s) => s.featured);
const others = services.filter((s) => !s.featured);

/** Compact enough that all six fit on screen together. */
const ServiceCard = ({ service, elevated = false, clamp = true }) => {
  const Icon = iconMap[service.icon] || Bug;

  return (
    <article
      className={`group relative flex flex-col h-full bg-bone border border-bone-300 rounded-2xl overflow-hidden transition-all hover:border-brand-300 ${
        elevated
          ? "shadow-xl shadow-brand-950/12"
          : "hover:shadow-xl hover:shadow-brand-950/8"
      }`}
    >
      <Link to={`/services/${service.id}`} className="flex-grow p-5">
        <span className="inline-flex w-11 h-11 rounded-xl bg-brand-600 text-white items-center justify-center shadow-md shadow-brand-900/20">
          <Icon size={20} aria-hidden="true" />
        </span>

        <h3 className="mt-3.5 font-display text-lg font-bold leading-snug group-hover:text-brand-700 transition-colors">
          {service.title}
        </h3>
        <p className={`mt-1.5 text-sm text-ink-soft leading-relaxed ${clamp ? "line-clamp-2" : ""}`}>
          {service.short}
        </p>

        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 group-hover:gap-2.5 transition-all">
          What&apos;s involved <ArrowRight size={14} aria-hidden="true" />
        </span>
      </Link>

    </article>
  );
};

/**
 * The flagship service gets its own wide panel above the grid, so nobody
 * scrolling the list can miss what we are best known for.
 */
const FeaturedService = ({ service }) => {
  const Icon = iconMap[service.icon] || Bug;
  return (
    <article className="relative overflow-hidden rounded-3xl bg-brand-900 bugs-dark text-white p-7 sm:p-9 shadow-xl shadow-brand-950/20">
      <div className="relative grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-12 items-center">
        <div>
          <p className="inline-flex items-center gap-2 eyebrow text-brass-300">
            <Icon size={16} aria-hidden="true" /> Our specialist service
          </p>
          <h3 className="mt-3 font-display text-3xl md:text-4xl font-bold leading-tight">
            {service.title}
          </h3>
          <p className="mt-4 text-brand-100/85 leading-relaxed max-w-xl">{service.short}</p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <Link
              to={`/services/${service.id}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brass-300 text-brand-950 font-bold hover:bg-brass-100 transition-colors"
            >
              How we treat bed bugs <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {service.highlights?.length > 0 && (
          <ul className="grid sm:grid-cols-2 gap-3">
            {service.highlights.map(({ title, body }) => (
              <li key={title} className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <p className="flex items-center gap-2 font-bold">
                  <Check size={16} className="text-brass-300 shrink-0" aria-hidden="true" />
                  {title}
                </p>
                <p className="mt-1.5 text-sm text-brand-100/75 leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
};

export default function Services({ showHeading = true }) {
  return (
    <section className="bg-white section-y">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!showHeading && <h2 className="sr-only">Our treatments</h2>}
        {showHeading && (
          <div className="text-center max-w-2xl mx-auto">
            <p className="eyebrow text-brass-600">What we treat</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
              Tell us what you&apos;re seeing
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              Every treatment starts with an inspection, so we treat the
              problem you actually have — not a standard spray.
            </p>
          </div>
        )}

        {featured && (
          <div className={showHeading ? "mt-10" : ""}>
            <FeaturedService service={featured} />
          </div>
        )}

        {/* Mobile: the cards stack on top of each other as you scroll rather
            than running on as a six-card list. Each card sticks 10px lower
            than the one before, so the pile stays visible behind the top
            card. Pure CSS sticky — no scroll listeners. */}
        <div className="sm:hidden mt-9">
          {others.map((service, i) => (
            <div
              key={service.id}
              className="sticky pb-4"
              style={{ top: `${86 + i * 10}px`, zIndex: i + 1 }}
            >
              <ServiceCard service={service} elevated clamp={showHeading} />
            </div>
          ))}
          {/* Lets the final card settle at the top of the stack before the
              section scrolls away. */}
          <div aria-hidden="true" className="h-24" />
        </div>

        {/* Tablet and desktop: the rest at once, two rows of three. */}
        <div className="hidden sm:grid grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {others.map((service) => (
            <div key={service.id}>
              <ServiceCard service={service} clamp={showHeading} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
