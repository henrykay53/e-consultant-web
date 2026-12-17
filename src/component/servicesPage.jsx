import {
  Check, AlertCircle, ArrowRight, Search, Layers, BadgeCheck, FileCheck2,
  Home, BedDouble, Building2, ClipboardList, Bug, Plus,
} from "lucide-react";
import Seo from "./seo";
import PageHeader from "./pageHeader";
import ContactOptions from "./contactOptions";
import CallBand from "./callBand";
import CallButton from "./callButton";
import WhatsAppButton from "./whatsappButton";
import LiveStatus from "./liveStatus";
import { services } from "../data";
import { iconMap } from "../serviceIcons";
import WorkGallery from "./workGallery";
import ProtocolTrail from "./protocolTrail";
import { company, absoluteUrl } from "../siteConfig";

/**
 * The one services page. All three services and their full detail live
 * here; the old /services/<id> URLs redirect to the matching section
 * (#<id>). No prices: every job is priced after an inspection.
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
  { q: "How much does it cost?", a: "It depends on the property: how bad the infestation is, the size of the building, the number of rooms, beds and furniture to treat, how far you are, and whether you need an express visit. Call or WhatsApp us with the area and what you're seeing, and we'll give you a firm price after the inspection, before any work starts." },
  { topic: "safety", q: "Is this safe for children and pets?", a: "We choose products and methods suited to homes with children and pets, and write down exact re-entry times before we leave. Keep children and pets out until then, and tell us in advance if anyone in the home is pregnant, asthmatic or has a weakened immune system." },
  { q: "Will the neighbours know?", a: "We keep visits low-key. Our technicians arrive in uniform, work quietly and keep your job between you and us." },
  { q: "Can you come today?", a: "Often, yes. Express and same-day visits are available at an extra cost. Call us and we'll tell you the earliest slot." },
];

const byId = (id) => services.find((s) => s.id === id);
const bedBugs = byId("bed-bug-treatment");
const fumigation = byId("general-fumigation");
const termites = byId("termite-control");
/** Overview order: the flagship in the middle. */
const overview = [fumigation, bedBugs, termites];

const faqs = [
  ...generalFaqs.slice(0, 1),
  ...bedBugs.faqs,
  ...fumigation.faqs.filter((f) => f.topic !== "leave"),
  ...fumigation.faqs.filter((f) => f.topic === "leave"),
  ...termites.faqs,
  ...generalFaqs.slice(1),
];

/* ------------------------------------------------------------------ */

const OverviewCard = ({ service }) => {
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
        <p className={`eyebrow ${dark ? "text-brass-300" : "text-brass-600"}`}>{service.eyebrow}</p>
      </div>

      <h3 className="relative mt-5 font-display text-2xl font-bold">{service.title}</h3>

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

const SectionIntro = ({ service, eyebrow }) => (
  <div className="max-w-3xl">
    <p className="eyebrow text-brass-600">{eyebrow}</p>
    <h2 className="mt-3 text-3xl md:text-4xl font-bold leading-tight">{service.title}</h2>
    <p className="mt-4 text-lg text-ink-soft leading-relaxed">{service.short}</p>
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
        title="Pest Control Services in Lagos"
        description="Bed bug treatment, general fumigation and termite control for homes, estates and businesses in Lagos. Call or WhatsApp us for a quote."
        path="/services"
        schema={schema}
      />

      <PageHeader
        kicker="Pest control services in Lagos"
        title="Three services, done properly"
        lede="Homes, estates, short-lets and businesses across Lagos."
      >
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <WhatsAppButton source="services-header" message={waMessage} />
          <CallButton source="services-header" />
        </div>
        <div className="mt-5 flex justify-center"><LiveStatus /></div>
      </PageHeader>

      {/* Overview */}
      <section id="pricing" className="bg-white section-y scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="eyebrow text-brass-600">What we do</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold leading-tight">
              Every property is different
            </h2>
            <p className="mt-3 text-lg text-ink-soft">
              So we inspect first and price the job in front of us. Call for a quote.
            </p>
          </div>

          <div className="mt-10 grid lg:grid-cols-3 gap-6">
            {overview.map((s) => <OverviewCard key={s.id} service={s} />)}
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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div><SignsList service={bedBugs} /></div>
            <details className="group rounded-2xl border border-brass-300 bg-brass-100/50 p-5 sm:p-6">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-2.5 text-xl font-bold font-display">
                  <ClipboardList size={21} className="text-brass-600" aria-hidden="true" />
                  How to prepare
                </span>
                <Plus size={18} className="text-brand-600 shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true" />
              </summary>
              <ul className="mt-5 space-y-3">
                {bedBugs.prep.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check size={17} className="text-verified shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-sm text-ink-soft">{item}</span>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>

        <ProtocolTrail heading="Our bed bug protocol" steps={bedBugs.protocol} tone="bone" />
      </section>

      <CallBand
        heading="Getting bitten at night?"
        body="Tell us how many rooms and beds are affected, and we'll book a technician to inspect."
        source="band-services-bedbug"
        message={`Hello ${company.name}, I'd like to book a bed bug inspection.`}
      />

      {/* Fumigation */}
      <section id={fumigation.id} className="scroll-mt-24">
        <div className="bg-white section-y">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <SectionIntro service={fumigation} eyebrow="Whole-property treatment" />
            <div className="lg:pt-10"><SignsList service={fumigation} /></div>
          </div>
        </div>

        <ProtocolTrail
          heading="How general fumigation works"
          steps={fumigation.protocol || defaultSteps}
          tone="bone"
        />
      </section>

      {/* Real fumigation jobs */}
      <WorkGallery
        id="fumigation-photos"
        compact
        eyebrow="On the job"
        heading="General fumigation, as we actually do it"
        intro="Open any photo to see it full size."
      />

      <CallBand
        heading="Seeing mud tubes or hollow wood?"
        body="Termites do the most damage before you notice them. Tell us what you've seen and we'll come and inspect."
        source="band-services-termite"
        message={`Hello ${company.name}, I'd like to book a termite inspection.`}
      />

      {/* Termites */}
      <section id={termites.id} className="scroll-mt-24">
        <div className="bg-white section-y">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <SectionIntro service={termites} eyebrow={termites.eyebrow} />
            <div className="lg:pt-10"><SignsList service={termites} /></div>
          </div>
        </div>

        <ProtocolTrail heading="How termite control works" steps={termites.protocol} tone="bone" />
      </section>

      {/* FAQs + booking */}
      <section id="book" className="bg-bone section-y scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow text-brass-600">FAQ</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold leading-tight">Questions</h2>
            <p className="mt-3 text-ink-soft">Not answered here? Ask us directly.</p>
            <ContactOptions source="services-page" layout="stack" className="mt-6" />
          </div>

          <div className="faq border-t border-bone-300">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group border-b border-bone-300">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold leading-snug transition-colors hover:text-brand-700 [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="inline-flex w-8 h-8 shrink-0 items-center justify-center rounded-full border border-bone-300 bg-white text-brand-700 transition-colors group-open:bg-brand-600 group-open:border-brand-600 group-open:text-white">
                    <Plus size={16} className="transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
                  </span>
                </summary>
                <p className="pb-6 pr-14 text-ink-soft leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
