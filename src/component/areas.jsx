import { Link } from "react-router-dom";
import { MapPin, Clock3, CalendarClock, ArrowRight } from "lucide-react";
import Seo from "./seo";
import PageHeader from "./pageHeader";
import Form from "./form";
import CallBand from "./callBand";
import CallButton from "./callButton";
import WhatsAppButton from "./whatsappButton";
import LiveStatus from "./liveStatus";
import { serviceAreas, services, formatNaira } from "../data";
import { company, absoluteUrl } from "../siteConfig";

/**
 * The one areas page. Every area is a section here (#<id>); the old
 * /areas/<id> pages redirect to it.
 */

const island = serviceAreas.filter((a) => a.zone === "lagosIsland");
const mainland = serviceAreas.filter((a) => a.zone !== "lagosIsland");

const AreaCard = ({ area, primary }) => (
  <article
    id={area.id}
    className={`relative overflow-hidden scroll-mt-28 flex flex-col rounded-2xl p-6 sm:p-7 ${
      primary
        ? "bg-brand-900 bugs-dark text-white"
        : "bg-white border border-bone-300"
    }`}
  >
    <div className="relative flex items-center gap-2">
      <MapPin size={18} className={primary ? "text-brass-300" : "text-brand-600"} aria-hidden="true" />
      <h3 className="font-display text-2xl font-bold">{area.name}</h3>
    </div>
    <p className={`relative mt-2 text-sm font-semibold ${primary ? "text-brass-300" : "text-brand-700"}`}>
      {area.blurb}
    </p>
    <p className={`relative mt-3 text-sm leading-relaxed flex-grow ${primary ? "text-brand-100/80" : "text-ink-soft"}`}>
      {area.context}
    </p>
    <div className="relative mt-5 flex items-center gap-3">
      <WhatsAppButton
        size="md"
        variant={primary ? "onDark" : "primary"}
        source={`area-${area.id}`}
        message={`Hello ${company.name}, I need fumigation in ${area.name}, Lagos. I'd like to book a call and inspection.`}
      />
      <span className={`text-sm font-bold ${primary ? "text-white" : "text-ink"}`}>
        Book in {area.name}
      </span>
    </div>
  </article>
);

const ZoneSection = ({ title, badge, note, areas, primary }) => (
  <div>
    <div className="flex flex-wrap items-center gap-3">
      <h2 className="font-display text-3xl font-bold">{title}</h2>
      <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-brand-100 text-brand-700 border border-brand-200">
        {badge}
      </span>
    </div>
    <p className="mt-2 text-ink-soft max-w-2xl">{note}</p>
    <div className="mt-6 grid md:grid-cols-2 gap-5">
      {areas.map((a) => <AreaCard key={a.id} area={a} primary={primary} />)}
    </div>
  </div>
);

const Areas = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Fumigation and bed bug treatment",
    provider: { "@id": `${company.url}/#business` },
    areaServed: serviceAreas.map((a) => ({ "@type": "Place", name: `${a.name}, Lagos` })),
    url: absoluteUrl("/areas"),
  };

  return (
    <>
      <Seo
        title="Areas We Cover in Lagos"
        description="Fumigation and bed bug treatment in Lekki, Ajah, VI, Ikoyi, Ikeja, Yaba, Surulere and Gbagada. Island visits often same day; Mainland on a set schedule."
        path="/areas"
        schema={schema}
      />

      <PageHeader
        kicker="Fumigation and bed bug treatment areas in Lagos"
        title="Island first, Mainland daily"
        lede="Our vans are based on the Lekki–Epe axis, so Island bookings usually get a same-day slot. We cross the bridges on scheduled runs — book a day ahead and we'll fix a time window."
      >
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <WhatsAppButton source="areas-header" />
          <CallButton source="areas-header" />
        </div>
        <div className="mt-5 flex justify-center"><LiveStatus /></div>

        <nav aria-label="Jump to an area" className="mt-8 flex flex-wrap justify-center gap-2">
          {serviceAreas.map((a) => (
            <a
              key={a.id}
              href={`#${a.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold px-3.5 py-2 rounded-lg bg-white border border-bone-300 hover:border-brand-300 hover:text-brand-700 transition-colors"
            >
              <MapPin size={13} aria-hidden="true" />
              {a.name}
            </a>
          ))}
        </nav>
      </PageHeader>

      <section className="bg-bone section-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <ZoneSection
            title="Lagos Island"
            badge={<><Clock3 size={12} aria-hidden="true" /> Same-day</>}
            note="Same-day inspection slots on most weekdays."
            areas={island}
            primary
          />
          <ZoneSection
            title="Lagos Mainland"
            badge={<><CalendarClock size={12} aria-hidden="true" /> Scheduled runs</>}
            note="We cross the bridges daily. Book a day ahead and we'll fix a time window rather than keep you waiting."
            areas={mainland}
          />
        </div>
      </section>

      <section className="bg-white section-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-12">
          <div>
            <p className="eyebrow text-brass-600">Available in every area</p>
            <h2 className="mt-3 text-3xl font-bold">What we do</h2>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              {services.map((s) => (
                <Link
                  key={s.id}
                  to={`/services#${s.id}`}
                  className="group flex items-center justify-between gap-3 border border-bone-300 rounded-xl px-4 py-3.5 bg-bone hover:border-brand-300 hover:bg-white transition-all"
                >
                  <span>
                    <span className="block font-semibold text-sm">{s.title}</span>
                    <span className="block text-xs text-ink-muted mt-0.5">From {formatNaira(s.basePrice)}</span>
                  </span>
                  <ArrowRight size={16} className="text-brand-600 shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </Link>
              ))}
            </div>
            <p className="mt-4 text-sm text-ink-muted">
              Jobs further from our base can carry a travel cost. We confirm your final price after the inspection.
            </p>
          </div>

          <div id="book" className="scroll-mt-28">
            <h2 className="text-2xl font-bold">Book an inspection</h2>
            <p className="mt-2 text-sm text-ink-muted">Pick your area below, or just ring us — it&apos;s usually faster.</p>
            <div className="mt-5">
              <Form source="areas-page" />
            </div>
          </div>
        </div>
      </section>

      <CallBand
        heading="Don't see your estate?"
        body="We cover more of Lagos than we list here. Send us your address on WhatsApp or give us a call, and we'll tell you when we can get to you."
        source="band-areas"
      />
    </>
  );
};

export default Areas;
