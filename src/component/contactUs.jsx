import { MapPin, Clock3, ShieldCheck } from "lucide-react";
import Seo from "./seo";
import PageHeader from "./pageHeader";
import LiveStatus from "./liveStatus";
import ContactOptions from "./contactOptions";
import { company } from "../siteConfig";
import { hoursSummary } from "./availability";
import { professionalImg, professionalSmallImg } from "../assets/images";

const Contact = () => (
  <>
    <Seo
      title="Contact Us"
      description={`Contact ${company.name} for pest control in Lagos. WhatsApp or call ${company.phoneDisplay}, or send us an email.`}
      path="/contact"
    />

    <PageHeader
      eyebrow="Contact"
      title="WhatsApp, call or email"
      lede="Tell us the area and what you're seeing. We'll book an inspection."
    >
      <div className="mt-6 flex justify-center">
        <LiveStatus />
      </div>
    </PageHeader>

    <section className="bg-white section-y">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ContactOptions
          source="contact-page"
          message={`Hello ${company.name}, I'd like to book an inspection. My area is:`}
        />

        <div className="mt-10 grid md:grid-cols-[1fr_1.1fr] gap-8 items-stretch">
          <img
            src={professionalImg}
            srcSet={`${professionalSmallImg} 640w, ${professionalImg} 825w`}
            sizes="(min-width: 768px) 520px, 100vw"
            alt="E Consultants technician in a branded overall treating a drain channel"
            width="825"
            height="1100"
            loading="lazy"
            className="w-full h-72 md:h-full max-h-[26rem] object-cover rounded-2xl"
          />

          {/* NAP block: same wording as the footer and the structured data. */}
          <dl className="rounded-2xl bg-bone border border-bone-300 p-6 sm:p-8 space-y-6 self-center">
            <div className="flex gap-4">
              <MapPin size={22} className="text-brand-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <dt className="font-bold">{company.legalName}</dt>
                <dd className="text-ink-soft">
                  <address className="not-italic">{company.addressLine}</address>
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock3 size={22} className="text-brand-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <dt className="font-bold">Opening hours</dt>
                <dd className="text-ink-soft">{hoursSummary({ long: true })}</dd>
              </div>
            </div>
            <div className="flex gap-4">
              <ShieldCheck size={22} className="text-verified shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <dt className="font-bold">Registered</dt>
                <dd className="text-ink-soft">CAC · EHORECON · PECAN member</dd>
              </div>
            </div>
          </dl>
        </div>

        {/* TODO(owner): paste the embed URL into siteConfig.googleMapsEmbed
            once the Google Business Profile is claimed. */}
        {company.googleMapsEmbed && (
          <iframe
            src={company.googleMapsEmbed}
            title={`Map showing ${company.legalName}`}
            className="mt-10 w-full h-80 rounded-2xl border border-bone-300"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        )}
      </div>
    </section>
  </>
);

export default Contact;
