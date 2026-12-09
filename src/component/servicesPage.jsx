import {
  Check, AlertCircle, ArrowRight, Search, Layers, BadgeCheck, FileCheck2,
  Home, BedDouble, Building2, ClipboardList, Bug, TrendingUp,
} from "lucide-react";
import Seo from "./seo";
import PageHeader from "./pageHeader";
import Form from "./form";
import CallBand from "./callBand";
import CallButton from "./callButton";
import WhatsAppButton from "./whatsappButton";
import LiveStatus from "./liveStatus";
import Coverage from "./coverage";
import { services, pricingFactors, formatNaira } from "../data";
import { iconMap } from "../serviceIcons";
import WorkGallery from "./workGallery";
import { company, absoluteUrl } from "../siteConfig";

/**
 * The one services page. Both services, their base prices, what moves the
 * price, and the full bed bug and fumigation detail all live here; the old
 * /services/<id> URLs redirect to the matching section (#<id>).
 */

const detailIcons = {
  search: Search,
  layers: Layers,
  verify: BadgeCheck,
  document: FileCheck2,
  home: Home,
  shortlet: BedDouble,
  hotel: Building2,
};

/** Steps for a service without its own `protocol`. */
const defaultSteps = [
  ["Call us", "Tell us the property and what you're seeing, and we book a time to come out."],
  ["Inspection", "A technician checks the property, so the plan fits the problem you actually have."],
  ["Quote sent and agreed", "We confirm your final price after the inspection. Nothing starts until you've agreed it."],
  ["Treatment", "Applied where the pests actually live and breed — not sprayed indiscriminately around the skirting."],
  ["Aftercare advice", "We tell you when it's safe to go back in and what to change so pests have less reason to return."],
];

const generalFaqs = [
  { q: "Is the base price what I'll pay?", a: "It's where every job starts: ₦100,000 for general fumigation and ₦250,000 for bed bug treatment. The final price depends on how bad the infestation is, the size of the building, the number of rooms, beds and furniture to treat, how far you are, and whether you need an express visit. We confirm it after the inspection, before any work starts." },
  { topic: "safety", q: "Is this safe for children and pets?", a: "We choose products and methods suited to homes with children and pets, and write down exact re-entry times before we leave. Keep children and pets out until then, and tell us in advance if anyone in the home is pregnant, asthmatic or has a weakened immune system." },
  { q: "Will the neighbours know?", a: "We keep visits low-key. Our technicians arrive in uniform, work quietly and keep your job between you and us." },
  { q: "Can you come today?", a: "Often, yes. Express and same-day visits are available at an extra cost. Call us and we'll tell you the earliest slot." },
];

const sortedByPrice = [...services].sort((a, b) => a.basePrice - b.basePrice);
const bedBugs = services.find((s) => s.id === "bed-bug-treatment");
const fumigation = services.find((s) => s.id === "general-fumigation");

const faqs = [
  ...generalFaqs.slice(0, 1),
  ...bedBugs.faqs,
  ...fumigation.faqs.filter((f) => f.topic !== "leave"),
  ...fumigation.faqs.filter((f) => f.topic === "leave"),
  ...generalFaqs.slice(1),
];

/* ------------------------------------------------------------------ */

const PriceCard = ({ service }) => {
  const Icon = iconMap[service.icon] || Bug;
  const dark = service.featured;
  return (
    <article
      className={`relative flex flex-col rounded-3xl p-7 sm:p-8 border ${
        dark
          ? "bg-brand-900 bugs-dark text-white border-brand-800 shadow-xl shadow-brand-950/20"
          : "bg-bone border-bone-300"
      }`}
    >
      <div className="relative flex items-center gap-3">
        <span
          className={`inline-flex w-11 h-11 rounded-xl items-center justify-center ${
            dark ? "bg-white/10 border border-white/15 text-brass-300" : "bg-brand-600 text-white"
          }`}
        >
          <Icon size={20} aria-hidden="true" />
        </span>
        {dark && <p className="eyebrow text-brass-300">Our specialist service</p>}
      </div>

      <h3 className="relative mt-5 font-display text-2xl font-bold">{service.title}</h3>

      <p className="relative mt-3">
        <span className={`block text-sm font-semibold ${dark ? "text-brand-100/70" : "text-ink-muted"}`}>
          Base price from
        </span>
        <span className={`font-display text-4xl md:text-5xl font-bold ${dark ? "text-brass-300" : "text-brand-700"}`}>
          {formatNaira(service.basePrice)}
        </span>
      </p>

      <p className={`relative mt-4 leading-relaxed ${dark ? "text-brand-100/85" : "text-ink-soft"}`}>
        {service.short}
      </p>

      <ul className="relative mt-5 space-y-2.5 flex-grow">
        {service.includes.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm">
            <Check
              size={16}
              className={`shrink-0 mt-0.5 ${dark ? "text-brass-300" : "text-verified"}`}
              aria-hidden="true"
            />
            <span className={dark ? "text-brand-100/85" : "text-ink-soft"}>{item}</span>
          </li>
        ))}
      </ul>

      <a
        href={`#${service.id}`}
        className={`relative mt-7 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold transition-colors ${
          dark
            ? "bg-brass-300 text-brand-950 hover:bg-brass-100"
            : "bg-brand-600 text-white hover:bg-brand-700"
        }`}
      >
        What&apos;s involved <ArrowRight size={16} aria-hidden="true" />
      </a>
    </article>
  );
};

const SignsList = ({ service }) => (
  <>
    <h3 className="text-2xl font-bold">{service.signsHeading}</h3>
    <ul className="mt-5 space-y-3.5">
      {service.signs.map((sign) => (
        <li key={sign} className="flex items-start gap-3">
          <AlertCircle size={18} className="text-brand-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span className="text-ink-soft">{sign}</span>
        </li>
      ))}
    </ul>
  </>
);

const Steps = ({ heading, steps }) => (
  <>
    <h3 className="text-2xl font-bold">{heading}</h3>
    <ol className="mt-6 space-y-6">
      {steps.map(([title, body], i) => (
        <li key={title} className="flex gap-4">
          <span className="w-9 h-9 rounded-xl bg-brand-600 text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
            {i + 1}
          </span>
          <div>
            <h4 className="font-display text-lg font-bold">{title}</h4>
            <p className="text-sm text-ink-soft mt-1 leading-relaxed">{body}</p>
          </div>
        </li>
      ))}
    </ol>
  </>
);

const SectionIntro = ({ service, eyebrow }) => (
  <div className="max-w-3xl">
    <p className="eyebrow text-brass-600">{eyebrow}</p>
    <h2 className="mt-3 text-3xl md:text-4xl font-bold leading-tight">
      {service.title}{" "}
      <span className="text-brand-600">from {formatNaira(service.basePrice)}</span>
    </h2>
    <p className="mt-4 text-lg text-ink-soft leading-relaxed">{service.details}</p>
  </div>
);

/* ------------------------------------------------------------------ */

export default function ServicesPage() {
  const waMessage = `Hello ${company.name}, I'd like to book an inspection.`;

  const schema = [
    ...services.map((s) => ({
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.title,
      description: s.details,
      serviceType: s.title,
      provider: { "@id": `${company.url}/#business` },
      areaServed: { "@type": "City", name: "Lagos" },
      url: absoluteUrl(`/services#${s.id}`),
      offers: {
        "@type": "Offer",
        priceCurrency: "NGN",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: s.basePrice,
          priceCurrency: "NGN",
        },
      },
    })),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];

  return (
    <>
      <Seo
        title="Bed Bug Treatment & Fumigation in Lagos — Prices"
        description={`Bed bug treatment from ${formatNaira(bedBugs.basePrice)} and general fumigation from ${formatNaira(fumigation.basePrice)} in Lagos. Inspection first, final price agreed before work starts.`}
        path="/services"
        schema={schema}
      />

      <PageHeader
        kicker="Bed bug treatment & fumigation in Lagos"
        title="Two services, done properly"
        lede={`${company.name} offers general fumigation and specialist bed bug treatment for homes, estates, short-lets, offices, schools and warehouses across Lagos.`}
      >
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <WhatsAppButton source="services-header" message={waMessage} />
          <CallButton source="services-header" />
        </div>
        <div className="mt-5 flex justify-center"><LiveStatus /></div>
      </PageHeader>

      {/* Prices */}
      <section id="pricing" className="bg-white section-y scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="eyebrow text-brass-600">Prices</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold leading-tight">
              Clear starting prices
            </h2>
            <p className="mt-4 text-ink-soft">
              These are base prices. We confirm your final price after the inspection, and
              nothing starts until you&apos;ve agreed it.
            </p>
          </div>

          <div className="mt-10 grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {sortedByPrice.map((s) => <PriceCard key={s.id} service={s} />)}
          </div>

          <div className="mt-12 max-w-5xl mx-auto rounded-3xl border border-brass-300 bg-brass-100/50 p-6 sm:p-8">
            <h3 className="flex items-center gap-2.5 text-2xl font-bold">
              <TrendingUp size={22} className="text-brass-600" aria-hidden="true" />
              What can change the price
            </h3>
            <p className="mt-2 text-sm text-ink-soft">
              The base price covers a typical job. It goes up when the job is bigger or more urgent:
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {pricingFactors.map(({ title, body }) => (
                <li key={title} className="rounded-2xl bg-white border border-bone-300 p-4">
                  <p className="font-bold">{title}</p>
                  <p className="mt-1 text-sm text-ink-soft leading-relaxed">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Bed bugs */}
      <section id={bedBugs.id} className="scroll-mt-24">
        <div className="bg-bone section-y">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionIntro service={bedBugs} eyebrow="Our specialist service" />
          </div>
        </div>

        <div className="bg-brand-900 bugs-dark relative overflow-hidden">
          <ul className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bedBugs.highlights.map(({ icon, title, body }) => {
              const HIcon = detailIcons[icon] || Check;
              return (
                <li key={title} className="flex gap-3">
                  <span className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-brass-300 flex items-center justify-center shrink-0">
                    <HIcon size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display font-bold text-white">{title}</p>
                    <p className="mt-1 text-sm text-brand-100/75 leading-relaxed">{body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="bg-white section-y">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
            <div>
              <SignsList service={bedBugs} />
              <div className="mt-12 rounded-2xl border border-brass-300 bg-brass-100/50 p-6">
                <h3 className="flex items-center gap-2.5 text-2xl font-bold">
                  <ClipboardList size={22} className="text-brass-600" aria-hidden="true" />
                  Before we arrive
                </h3>
                <p className="mt-2 text-sm text-ink-soft">
                  Preparation makes the treatment work. We go through this with you on the call.
                </p>
                <ul className="mt-5 space-y-3">
                  {bedBugs.prep.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check size={17} className="text-verified shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-sm text-ink-soft">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <Steps heading="Our bed bug protocol" steps={bedBugs.protocol} />
            </div>
          </div>
        </div>

        <div className="bg-bone section-y">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl md:text-3xl font-bold">Bed bug treatment for every kind of property</h3>
            <ul className="mt-8 grid md:grid-cols-3 gap-5">
              {bedBugs.audiences.map(({ icon, title, body }) => {
                const AIcon = detailIcons[icon] || Check;
                return (
                  <li key={title} className="rounded-2xl bg-white border border-bone-300 p-6 shadow-sm">
                    <span className="inline-flex w-11 h-11 rounded-xl bg-brand-600 text-white items-center justify-center">
                      <AIcon size={20} aria-hidden="true" />
                    </span>
                    <h4 className="mt-4 font-display text-lg font-bold">{title}</h4>
                    <p className="mt-2 text-sm text-ink-soft leading-relaxed">{body}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <CallBand
        heading="Getting bitten at night?"
        body="Tell us how many rooms and beds are affected, and we'll book a technician to inspect."
        source="band-services-bedbug"
        message={`Hello ${company.name}, I'd like to book a bed bug inspection.`}
      />

      {/* Fumigation */}
      <section id={fumigation.id} className="scroll-mt-24 bg-white section-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionIntro service={fumigation} eyebrow="Whole-property treatment" />
          <div className="mt-12 grid lg:grid-cols-2 gap-12">
            <div><SignsList service={fumigation} /></div>
            <div><Steps heading="How general fumigation works" steps={fumigation.protocol || defaultSteps} /></div>
          </div>
        </div>
      </section>

      {/* Real fumigation jobs, straight under the fumigation details. */}
      <WorkGallery
        id="fumigation-photos"
        compact
        eyebrow="On the job"
        heading="General fumigation, as we actually do it"
        intro="Photos from our own fogging jobs on Lagos estates. Open any photo to see it full size."
        className="pt-0 md:pt-0"
      />

      {/* FAQs + booking */}
      <section id="book" className="bg-bone section-y scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-12">
          <div>
            <h2 className="text-3xl font-bold">Questions about our services</h2>
            <div className="mt-6 rounded-2xl border border-bone-300 bg-white divide-y divide-bone-300 overflow-hidden">
              {faqs.map(({ q, a }) => (
                <details key={q} className="group p-5">
                  <summary className="cursor-pointer font-semibold list-none flex items-center justify-between gap-4">
                    {q}
                    <ArrowRight
                      size={16}
                      className="text-brand-600 shrink-0 group-open:rotate-90 transition-transform"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 text-sm text-ink-soft leading-relaxed">{a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-2xl font-bold">Book an inspection</h2>
            <p className="mt-2 text-sm text-ink-muted">
              Two minutes. Or ring us — it&apos;s usually faster.
            </p>
            <div className="mt-5">
              <Form source="services-page" />
            </div>
          </div>
        </div>
      </section>

      <Coverage />
    </>
  );
}
