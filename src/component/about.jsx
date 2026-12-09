import {
  Target, BadgeCheck, Leaf, FileCheck2,
  SprayCan, Users,
} from "lucide-react";
import Seo from "./seo";
import PageHeader from "./pageHeader";
import AboutUsCounter from "./aboutCounter";
import OurClients from "./ourClients";
import CallBand from "./callBand";
import ClosingCta from "./closingCta";
import WorkGallery from "./workGallery";
import { femi, chinedu, benard, fumigateImg } from "../assets/images";
import { company, yearsOperating } from "../siteConfig";

const team = [
  { name: "Benard", role: "Sprayer Technician", img: benard },
  { name: "Femi", role: "Fogger Technician", img: femi },
  { name: "Chinedu", role: "Fumigation Support", img: chinedu },
];

const pillars = [
  {
    icon: Target,
    title: "Our mission",
    body: "To clear pests properly the first time, without cutting corners on safety, and to leave a household feeling looked after rather than sprayed at.",
  },
  {
    icon: BadgeCheck,
    title: "Registered & accountable",
    body: "A CAC-registered limited company, registered with EHORECON and a member of the Pest Control Association of Nigeria (PECAN).",
  },
  {
    icon: Leaf,
    title: "Safe by design",
    body: "Products and methods chosen with children and pets in mind, with written re-entry times handed over before we leave your property.",
  },
];

const credentials = [
  { icon: FileCheck2, label: "CAC registered", detail: "Limited liability company" },
  { icon: SprayCan, label: "EHORECON registered", detail: "PECAN member" },
];

const About = () => (
  <>
    <Seo
      title="About Us"
      description={`${company.legalName} — an EHORECON-registered fumigation and pest control company serving Lagos Island and Mainland since ${company.foundedYear}.`}
      path="/about"
    />

    <PageHeader
      eyebrow={`Since ${company.foundedYear}`}
      title={`${yearsOperating} years of pest control in Lagos`}
      lede={`${company.legalName} has been treating homes, estates and businesses across Lagos for ${yearsOperating} years. Our technicians are trained in-house — we don't subcontract day labour into your home.`}
    />

    {/* Credentials sit directly under the header: the first thing a cautious
        buyer wants is proof, not narrative. */}
    <section className="bg-white border-b border-bone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Two equal cards side by side at every width. On phones each card
            stacks icon over text and centres it, so the pair reads as a
            matched set instead of two ragged, wrapped lines. */}
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 max-w-xl mx-auto">
          {credentials.map(({ icon: Icon, label, detail }) => (
            <li
              key={label}
              className="flex flex-col items-center text-center gap-2.5 rounded-2xl border border-bone-300 bg-bone px-3 py-4 sm:flex-row sm:items-center sm:text-left sm:gap-3.5 sm:px-5"
            >
              <span className="inline-flex w-11 h-11 rounded-xl bg-brand-600 text-white items-center justify-center shrink-0 shadow-md shadow-brand-900/20">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-bold text-sm leading-tight">{label}</span>
                <span className="block text-xs text-ink-muted mt-1 leading-snug">{detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>

    {/* Story */}
    <section className="bg-white section-y">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="relative">
          <img
            src={fumigateImg}
            alt="An E Consultants technician treating a property in Lagos"
            width="1200"
            height="900"
            loading="lazy"
            className="w-full h-72 md:h-[26rem] object-cover rounded-2xl border-4 border-white shadow-2xl shadow-brand-950/15"
          />
          <div className="absolute -bottom-5 -right-2 sm:right-6 bg-brand-900 text-white rounded-2xl px-6 py-4 shadow-xl shadow-brand-950/30">
            <p className="font-display text-3xl font-bold tabular leading-none">
              {yearsOperating}
            </p>
            <p className="eyebrow text-brass-300 mt-1.5">Years on the job</p>
          </div>
        </div>

        <div>
          <p className="eyebrow text-brass-600">How we work</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold leading-tight">
            Inspection first. Always.
          </h2>
          <div className="mt-5 space-y-4 text-ink-soft leading-relaxed">
            <p>
              Most pest problems in Lagos get treated twice because nobody
              looked properly the first time. A blanket spray clears what you
              can see and leaves the nest where it is, so four weeks later
              you&apos;re making the same phone call.
            </p>
            <p>
              We inspect before we treat — drains, soakaways, roof voids, the
              back of the kitchen units. Then we treat the source and write down
              exactly what we used and when it&apos;s safe to go back in.
            </p>
          </div>

          <ul className="mt-7 space-y-3">
            {[
              [Users, "Uniformed technicians, trained in-house — no day-labour subcontractors"],
              [FileCheck2, "Written notes on what we used and when it's safe to return"],
            ].map(([Icon, text]) => (
              <li key={text} className="flex items-start gap-3">
                <Icon size={18} className="text-brand-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm text-ink-soft">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <section className="bg-white section-y pt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="bg-bone border border-bone-300 p-7 rounded-2xl hover:border-brand-300 transition-colors"
            >
              <span className="inline-flex w-12 h-12 rounded-xl bg-brand-600 text-white items-center justify-center shadow-md shadow-brand-900/20">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-xl font-bold">{title}</h2>
              <p className="text-ink-soft mt-2.5 leading-relaxed text-sm">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <AboutUsCounter />

    <WorkGallery
      eyebrow="Proof of work"
      heading="What a job with us looks like"
    />

    <section className="relative overflow-hidden bg-bone bugs-light section-y">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="eyebrow text-brass-600">The people who turn up</p>
        <h2 className="mt-3 text-4xl font-bold">Meet the technicians</h2>
        <p className="text-ink-soft mt-4 max-w-2xl mx-auto leading-relaxed">
          The same faces, job after job — trained in-house, not day-labour
          subcontractors.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12">
          {team.map((member) => (
            <article
              key={member.name}
              className="bg-white rounded-2xl border border-bone-300 p-6 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-950/8 transition-all"
            >
              <figure className="flex items-center gap-4">
                <img
                  src={member.img}
                  alt={`${member.name}, ${member.role}`}
                  width="160"
                  height="160"
                  loading="lazy"
                  className="w-20 h-20 rounded-full object-cover border-4 border-bone-200"
                />
                <figcaption className="text-left">
                  <h3 className="font-display text-lg font-bold">{member.name}</h3>
                  <p className="text-sm text-ink-muted">{member.role}</p>
                </figcaption>
              </figure>
            </article>
          ))}
        </div>
      </div>
    </section>

    <OurClients />

    <CallBand
      heading="Talk to the people who'll do the work"
      body="No call centre, no middleman. You speak to the team that turns up at your gate."
      source="band-about"
    />

    <ClosingCta />
  </>
);

export default About;
