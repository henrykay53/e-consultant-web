import { Link } from "react-router-dom";
import { MapPin, Clock3, CalendarClock } from "lucide-react";
import Seo from "./seo";
import PageHeader from "./pageHeader";
import WhatsAppButton from "./whatsappButton";
import LiveStatus from "./liveStatus";
import ContactOptions from "./contactOptions";
import WorkGallery from "./workGallery";
import { serviceAreas, services } from "../data";
import { company, absoluteUrl } from "../siteConfig";

/**
 * The one areas page. Every area is a row here (#<id>); the old
 * /areas/<id> pages redirect to it, so the ids must stay.
 */

const island = serviceAreas.filter((a) => a.zone === "lagosIsland");
const mainland = serviceAreas.filter((a) => a.zone !== "lagosIsland");

const AreaRow = ({ area, dark }) => (
  <li id={area.id} className="scroll-mt-28 flex items-center gap-4 py-4">
    <MapPin size={20} className={`shrink-0 ${dark ? "text-brass-300" : "text-brand-600"}`} aria-hidden="true" />
    <div className="min-w-0 flex-1">
      <h3 className="font-display text-xl font-bold leading-tight">{area.name}</h3>
      <p className={`mt-0.5 text-sm ${dark ? "text-brand-100/75" : "text-ink-muted"}`}>{area.covers}</p>
    </div>
    <WhatsAppButton
      size="md"
      variant={dark ? "onDark" : "primary"}
      source={`area-${area.id}`}
      message={`Hello ${company.name}, I need an inspection in ${area.name}, Lagos.`}
    />
  </li>
);

const Zone = ({ title, badge, BadgeIcon, areas, dark }) => (
  <div
    className={`relative overflow-hidden rounded-3xl p-6 sm:p-8 ${
      dark ? "bg-brand-900 bugs-dark text-white" : "bg-white border border-bone-300"
    }`}
  >
    <div className="relative flex flex-wrap items-center justify-between gap-3">
      <h2 className="font-display text-3xl font-bold">{title}</h2>
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full ${
          dark ? "bg-white/10 text-brass-300" : "bg-brand-50 text-brand-700"
        }`}
      >
        <BadgeIcon size={13} aria-hidden="true" /> {badge}
      </span>
    </div>
    <ul className={`relative mt-4 divide-y ${dark ? "divide-white/10" : "divide-bone-300"}`}>
      {areas.map((a) => <AreaRow key={a.id} area={a} dark={dark} />)}
    </ul>
  </div>
);

const Areas = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Pest control",
    provider: { "@id": `${company.url}/#business` },
    areaServed: serviceAreas.map((a) => ({ "@type": "Place", name: `${a.name}, Lagos` })),
    url: absoluteUrl("/areas"),
  };

  return (
    <>
      <Seo
        title="Areas We Cover in Lagos"
        description="Pest control in Lekki, Ajah, VI, Ikoyi, Ikeja, Yaba, Surulere and Gbagada. Island visits often same day; Mainland on a set schedule."
        path="/areas"
        schema={schema}
      />

      <PageHeader
        kicker="Pest control areas in Lagos"
        title="Island first, Mainland daily"
        lede="Based in Lekki. Same-day on the Island, scheduled runs to the Mainland."
      >
        <div className="mt-6 flex justify-center"><LiveStatus /></div>
      </PageHeader>

      <section className="bg-bone section-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6 items-start">
            <Zone title="Lagos Island" badge="Same-day" BadgeIcon={Clock3} areas={island} dark />
            <Zone title="Lagos Mainland" badge="Book a day ahead" BadgeIcon={CalendarClock} areas={mainland} />
          </div>

          <p className="mt-8 text-center text-ink-soft">
            Every service in every area:{" "}
            {services.map((s, i) => (
              <span key={s.id}>
                {i > 0 && " · "}
                <Link to={`/services#${s.id}`} className="font-semibold text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-600">
                  {s.title}
                </Link>
              </span>
            ))}
            . Call us for a quote.
          </p>
        </div>
      </section>

      <WorkGallery
        id="area-jobs"
        compact
        eyebrow="On the job"
        heading="Recent jobs on Lagos estates"
        intro={null}
      />

      <section className="relative overflow-hidden bg-brand-900 bugs-dark">
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Don&apos;t see your estate?</h2>
            <p className="mt-3 text-brand-100/85">We cover more of Lagos than we list. Send us your address.</p>
          </div>
          <ContactOptions
            source="areas-page"
            onDark
            className="mt-8"
            message={`Hello ${company.name}, I'd like to book an inspection. My address is:`}
          />
        </div>
      </section>
    </>
  );
};

export default Areas;
