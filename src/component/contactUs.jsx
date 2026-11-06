import { Mail, MapPin, Clock3, ShieldCheck } from "lucide-react";
import Seo from "./seo";
import PageHeader from "./pageHeader";
import Form from "./form";
import LiveStatus from "./liveStatus";
import QuoteProcess from "./quoteProcess";
import { company, mailHref } from "../siteConfig";
import { trackEmail } from "../helper";
import CallButton from "./callButton";
import WhatsAppButton from "./whatsappButton";
import { hoursSummary } from "./availability";

const Contact = () => (
  <>
    <Seo
      title="Contact Us"
      description={`Speak to ${company.name} about fumigation in Lagos. Call us, message on WhatsApp, or leave your number and we'll ring you back.`}
      path="/contact"
    />

    <PageHeader
      eyebrow="Get in touch"
      title="One call usually settles it"
      lede="Every quote starts with a call and an inspection. Tell us the property, the area and what you're seeing, and we'll book a technician to come and look."
    >
      <div className="mt-6 flex justify-center">
        <LiveStatus />
      </div>
    </PageHeader>

    <section className="bg-white section-y">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-14 items-start">
          <div className="space-y-3">
            {/* Call sits first and largest — it is the action we want. */}
            <div className="relative overflow-hidden flex items-center justify-between gap-4 rounded-2xl bg-brand-900 bugs-dark p-6 text-white">
              <span className="relative">
                <span className="eyebrow text-brass-300 block">Call us</span>
                <span className="font-display text-2xl font-bold block mt-0.5">
                  Fastest way to book
                </span>
              </span>
              <CallButton source="contact-page" variant="onDark" className="relative" />
            </div>

            <div className="flex items-center justify-between gap-4 rounded-2xl bg-bone border border-bone-300 p-5">
              <span>
                <span className="font-bold block">WhatsApp</span>
                <span className="text-sm text-ink-soft">Send photos of the problem</span>
              </span>
              <WhatsAppButton
                source="contact-page"
                size="md"
                message={`Hi ${company.name}! I'd like to book a call and inspection for fumigation.`}
              />
            </div>

            <a
              href={mailHref}
              onClick={() => trackEmail("contact-page")}
              className="flex items-center gap-4 rounded-2xl bg-bone border border-bone-300 p-5 hover:border-brand-300 hover:bg-white transition-all"
            >
              <span className="p-3 bg-brand-50 rounded-xl text-brand-600 shrink-0">
                <Mail size={21} />
              </span>
              <span className="min-w-0">
                <span className="font-bold block">Email</span>
                <span className="text-sm text-ink-soft break-words">{company.email}</span>
              </span>
            </a>

            {/* NAP block — identical wording to the footer and the schema. */}
            <div className="rounded-2xl bg-bone border border-bone-300 p-5 space-y-4">
              <div className="flex items-start gap-4">
                <span className="p-3 bg-brand-50 rounded-xl text-brand-600 shrink-0">
                  <MapPin size={21} />
                </span>
                <address className="not-italic">
                  <span className="font-bold block">{company.legalName}</span>
                  <span className="text-sm text-ink-soft">{company.addressLine}</span>
                </address>
              </div>

              <div className="flex items-start gap-4">
                <span className="p-3 bg-brand-50 rounded-xl text-brand-600 shrink-0">
                  <Clock3 size={21} />
                </span>
                <span>
                  <span className="font-bold block">Opening hours</span>
                  <span className="text-sm text-ink-soft">{hoursSummary({ long: true })}</span>
                </span>
              </div>

              <div className="rule-brass" />

              <p className="flex items-center gap-2.5 text-sm font-medium text-verified">
                <ShieldCheck size={17} className="shrink-0" aria-hidden="true" />
                CAC registered · EHORECON registered · PECAN member
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold">Or leave it with us</h2>
            <p className="mt-2 text-ink-soft">
              Fill this in and we&apos;ll call you to book an inspection. It also lands
              on WhatsApp so nothing gets lost.
            </p>
            <div className="mt-6">
              <Form source="contact-page" />
            </div>
          </div>
        </div>

        {/* TODO(owner): paste the embed URL into siteConfig.googleMapsEmbed
            once the Google Business Profile is claimed. */}
        {company.googleMapsEmbed && (
          <div className="mt-14">
            <h2 className="text-2xl font-bold mb-5">Find us</h2>
            <iframe
              src={company.googleMapsEmbed}
              title={`Map showing ${company.legalName}`}
              className="w-full h-80 rounded-2xl border border-bone-300"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </div>
    </section>

    <QuoteProcess />
  </>
);

export default Contact;
