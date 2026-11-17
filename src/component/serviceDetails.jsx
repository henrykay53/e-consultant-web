import { useParams, Link, Navigate } from "react-router-dom";
import {
  Check, AlertCircle, ArrowRight, MapPin, Search, Layers, BadgeCheck,
  FileCheck2, Home, BedDouble, Building2, ClipboardList,
} from "lucide-react";
import Seo from "./seo";
import PageHeader from "./pageHeader";
import Form from "./form";
import CallBand from "./callBand";
import CallButton from "./callButton";
import WhatsAppButton from "./whatsappButton";
import LiveStatus from "./liveStatus";
import { services, serviceAreas } from "../data";
import { company, absoluteUrl } from "../siteConfig";

/** Icons for the optional `highlights` and `audiences` fields in data.js. */
const detailIcons = {
  search: Search,
  layers: Layers,
  verify: BadgeCheck,
  document: FileCheck2,
  home: Home,
  shortlet: BedDouble,
  hotel: Building2,
};

/** Default steps; a service with its own `protocol` uses that instead. */
const steps = [
  ["Call us", "Tell us the property and what you're seeing, and we book a time to come out."],
  ["Inspection", "A technician finds the source, so the plan fits the problem you actually have."],
  ["Quote sent and agreed", "Only after the inspection do we send your quote. Nothing starts until you've agreed it."],
  ["Targeted treatment", "Applied where the pests actually live and breed — not sprayed indiscriminately around the skirting."],
  ["Aftercare advice", "We tell you when it's safe to go back in and what to change so pests have less reason to return."],
];

/**
 * Questions asked about every treatment. They follow the service's own
 * FAQs (from data.js); one tagged with a `topic` the service already
 * answers is dropped so the same question doesn't appear twice.
 */
const generalFaqs = [
  { q: "Can you give me a quote over the phone?", a: "No. We need to speak to you and inspect the property first. Once we've seen the problem, we send a quote for you to agree before any work starts." },
  { topic: "safety", q: "Is this safe for children and pets?", a: "We choose products and methods suited to homes with children and pets, and write down exact re-entry times before we leave. Keep children and pets out until then, and tell us in advance if anyone in the home is pregnant, asthmatic or has a weakened immune system." },
  { q: "Will the neighbours know?", a: "We keep visits low-key. Our technicians arrive in uniform, work quietly and keep your job between you and us." },
  { topic: "results", q: "How long until we see results?", a: "Many pests drop off within a few days, but it depends on the pest and how established it is. Termite and bed bug work usually needs a second visit, and we tell you what to expect at the inspection." },
  { topic: "leave", q: "Do we need to leave the property?", a: "For a targeted treatment, usually a few hours. Whole-property fumigation needs longer — we confirm exact timings when we book." },
];

const faqsFor = (service) => {
  const own = service.faqs || [];
  const covered = new Set(own.map((f) => f.topic).filter(Boolean));
  return [...own, ...generalFaqs.filter((f) => !covered.has(f.topic))];
};

const ServiceDetail = () => {
  const { id } = useParams();
  const service = services.find((x) => x.id === id);

  if (!service) return <Navigate to="/services" replace />;

  const faqs = faqsFor(service);
  const process = service.protocol || steps;
  const shortName = service.title.replace(/ (Treatment|Control|Removal)$/, "").toLowerCase();
  const waMessage = `Hello ${company.name}, I'd like to book a call and inspection for ${service.title.toLowerCase()}.`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.details,
      serviceType: service.title,
      provider: { "@id": `${company.url}/#business` },
      areaServed: { "@type": "City", name: "Lagos" },
      url: absoluteUrl(`/services/${service.id}`),
    },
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
        title={service.metaTitle || service.title}
        description={service.metaDescription || service.short}
        path={`/services/${service.id}`}
        schema={schema}
      />

      <PageHeader
        align="left"
        breadcrumbs={[{ label: "Services", to: "/services" }, { label: service.title }]}
        eyebrow={service.featured ? "Our specialist service" : "Treatment"}
        title={`${service.title} in Lagos`}
        lede={service.details}
      >
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <WhatsAppButton source={`service-${service.id}`} message={waMessage} />
          <CallButton source={`service-${service.id}`} />
        </div>
        <div className="mt-5"><LiveStatus /></div>
      </PageHeader>

      {service.highlights?.length > 0 && (
        <section className="bg-brand-900 bugs-dark relative overflow-hidden">
          <ul className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.highlights.map(({ icon, title, body }) => {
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
        </section>
      )}

      <section className="bg-white section-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-12">
          <div>
            {service.signs?.length > 0 && (
              <>
                <p className="eyebrow text-brass-600">Know the signs</p>
                <h2 className="mt-3 text-3xl font-bold">
                  {service.signsHeading}
                </h2>
                <ul className="mt-6 space-y-3.5">
                  {service.signs.map((sign) => (
                    <li key={sign} className="flex items-start gap-3">
                      <AlertCircle size={18} className="text-brand-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-ink-soft">{sign}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {service.includes?.length > 0 && (
              <>
                <h2 className="mt-12 text-2xl font-bold">What&apos;s included in {service.title.toLowerCase()}</h2>
                <ul className="mt-5 grid sm:grid-cols-2 gap-3">
                  {service.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 bg-bone border border-bone-300 rounded-xl px-4 py-3"
                    >
                      <Check size={17} className="text-verified shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-sm text-ink-soft">{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h2 className="mt-12 text-2xl font-bold">
              {service.protocol ? `Our ${shortName} protocol` : `How ${service.title.toLowerCase()} works`}
            </h2>
            <ol className="mt-6 space-y-6">
              {process.map(([title, body], i) => (
                <li key={title} className="flex gap-4">
                  <span className="w-9 h-9 rounded-xl bg-brand-600 text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold">{title}</h3>
                    <p className="text-sm text-ink-soft mt-1 leading-relaxed">{body}</p>
                  </div>
                </li>
              ))}
            </ol>

            {service.prep?.length > 0 && (
              <div className="mt-12 rounded-2xl border border-brass-300 bg-brass-100/50 p-6">
                <h2 className="flex items-center gap-2.5 text-2xl font-bold">
                  <ClipboardList size={22} className="text-brass-600" aria-hidden="true" />
                  Before we arrive
                </h2>
                <p className="mt-2 text-sm text-ink-soft">
                  Preparation makes the treatment work. We go through this with you on the call.
                </p>
                <ul className="mt-5 space-y-3">
                  {service.prep.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check size={17} className="text-verified shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-sm text-ink-soft">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <h2 className="mt-12 text-2xl font-bold">Questions about {service.title.toLowerCase()}</h2>
            <div className="mt-5 rounded-2xl border border-bone-300 bg-bone divide-y divide-bone-300 overflow-hidden">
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
            <h2 className="text-2xl font-bold">Book an inspection for {service.title.toLowerCase()}</h2>
            <p className="mt-2 text-sm text-ink-muted">
              Two minutes. Or ring us — it&apos;s usually faster.
            </p>
            <div className="mt-5">
              <Form defaultService={service.id} source={`service-${service.id}`} />
            </div>
          </div>
        </div>
      </section>

      {service.audiences?.length > 0 && (
        <section className="bg-bone section-y">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="eyebrow text-brass-600">Who we treat for</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">
              {service.title} for every kind of property
            </h2>
            <ul className="mt-8 grid md:grid-cols-3 gap-5">
              {service.audiences.map(({ icon, title, body }) => {
                const AIcon = detailIcons[icon] || Check;
                return (
                  <li key={title} className="rounded-2xl bg-white border border-bone-300 p-6 shadow-sm">
                    <span className="inline-flex w-11 h-11 rounded-xl bg-brand-600 text-white items-center justify-center">
                      <AIcon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
                    <p className="mt-2 text-sm text-ink-soft leading-relaxed">{body}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <CallBand
        heading={`Book your ${shortName} inspection`}
        body="Tell us the property and what you're seeing, and we'll book a technician to come and look."
        source={`band-service-${service.id}`}
        message={waMessage}
      />

      <section className="bg-bone section-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-bold">
            {service.title} near you
          </h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {serviceAreas.map((a) => (
              <Link
                key={a.id}
                to={`/areas/${a.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold px-3.5 py-2 rounded-lg bg-white border border-bone-300 hover:border-brand-300 hover:text-brand-700 transition-colors"
              >
                <MapPin size={13} aria-hidden="true" />
                {a.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetail;
