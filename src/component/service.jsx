import { Link } from "react-router-dom";
import { Bug, ArrowRight, Check } from "lucide-react";
import { services, formatNaira } from "../data";
import { iconMap } from "../serviceIcons";

const sortedByPrice = [...services].sort((a, b) => a.basePrice - b.basePrice);

/** One card per service, with its base price. Bed bugs, the flagship, is the dark one. */
const ServiceCard = ({ service }) => {
  const Icon = iconMap[service.icon] || Bug;
  const dark = service.featured;
  const points = service.highlights?.map((h) => h.title) || service.includes.slice(0, 4);

  return (
    <article
      className={`relative flex flex-col h-full rounded-3xl overflow-hidden p-7 sm:p-9 border ${
        dark
          ? "bg-brand-900 bugs-dark text-white border-brand-800 shadow-xl shadow-brand-950/20"
          : "bg-bone border-bone-300"
      }`}
    >
      <p className={`relative inline-flex items-center gap-2 eyebrow ${dark ? "text-brass-300" : "text-brass-600"}`}>
        <Icon size={16} aria-hidden="true" /> {dark ? "Our specialist service" : "Whole-property treatment"}
      </p>
      <h3 className="relative mt-3 font-display text-3xl font-bold leading-tight">{service.title}</h3>
      <p className={`relative mt-2 font-display text-2xl font-bold ${dark ? "text-brass-300" : "text-brand-700"}`}>
        From {formatNaira(service.basePrice)}
      </p>
      <p className={`relative mt-4 leading-relaxed ${dark ? "text-brand-100/85" : "text-ink-soft"}`}>
        {service.short}
      </p>

      <ul className="relative mt-5 space-y-2 flex-grow">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-2 text-sm font-semibold">
            <Check size={16} className={`shrink-0 mt-0.5 ${dark ? "text-brass-300" : "text-verified"}`} aria-hidden="true" />
            {p}
          </li>
        ))}
      </ul>

      <Link
        to={`/services#${service.id}`}
        className={`relative mt-7 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold transition-colors ${
          dark ? "bg-brass-300 text-brand-950 hover:bg-brass-100" : "bg-brand-600 text-white hover:bg-brand-700"
        }`}
      >
        What&apos;s involved <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </article>
  );
};

export default function Services() {
  return (
    <section className="bg-white section-y">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow text-brass-600">What we do</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
            Two services, done properly
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Base prices below. Your final price depends on the size of the job
            and is agreed after we inspect.{" "}
            <Link to="/services#pricing" className="font-semibold text-brand-700 underline underline-offset-4">
              What changes the price
            </Link>
          </p>
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {sortedByPrice.map((s) => <ServiceCard key={s.id} service={s} />)}
        </div>
      </div>
    </section>
  );
}
