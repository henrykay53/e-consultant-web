import { EyeOff, Clock3, Baby, FileCheck2, ClipboardCheck, RotateCcw } from "lucide-react";
import teamImage from "../assets/images/team.webp";

/**
 * Written for the Island customer specifically: estate access, discretion,
 * short-let turnarounds and paperwork are the objections that actually
 * come up most often.
 */
const reasons = [
  {
    icon: EyeOff,
    title: "Discreet by default",
    body: "Uniformed technicians who work quietly and keep your job between you and us.",
  },
  {
    icon: Clock3,
    title: "We work around your day",
    body: "Early mornings, evenings and Sundays by arrangement — and we schedule Island jobs around the Lekki–Epe traffic, not through it.",
  },
  {
    icon: Baby,
    title: "Safe around children and pets",
    body: "Products and methods chosen with children and pets in mind, and clear re-entry times written down before we leave — not guessed at.",
  },
  {
    icon: FileCheck2,
    title: "Registered and accountable",
    body: "Registered with EHORECON and a member of PECAN, so you know exactly who you're letting in.",
  },
  {
    icon: ClipboardCheck,
    title: "Inspected, then quoted",
    body: "We speak to you, inspect the property, then send a quote for you to agree. No surprises once the equipment is in your compound.",
  },
  {
    icon: RotateCcw,
    title: "Clear advice after the job",
    body: "What we used, when it's safe to go back in, and what to change so pests have less reason to return.",
  },
];

const WhyChoose = () => (
  <section className="relative overflow-hidden bg-bone bugs-light section-y">
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow text-brass-600">The difference</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-[1.06]">
            Anyone can spray.
            <span className="block text-brand-600">Few do it properly.</span>
          </h2>
          <p className="mt-5 text-ink-soft leading-relaxed">
            Most complaints we hear about other companies aren&apos;t about pests
            coming back. They&apos;re about a stranger who turned up late, in an
            unmarked shirt, sprayed the skirting boards and left no paperwork.
          </p>

          <div className="mt-8 rounded-3xl overflow-hidden border-4 border-white shadow-xl shadow-brand-950/15">
            <img
              src={teamImage}
              alt="The E Consultants fumigation team in uniform in Lagos"
              width="900"
              height="600"
              loading="lazy"
              className="w-full h-64 md:h-72 object-cover"
            />
          </div>

        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-6 gap-y-8">
          {reasons.map(({ icon: Icon, title, body }) => (
            <li key={title}>
              <span className="inline-flex w-10 h-10 rounded-lg bg-white border border-bone-300 text-brand-600 items-center justify-center shadow-sm">
                <Icon size={19} aria-hidden="true" />
              </span>
              <h3 className="mt-3 font-display text-lg font-bold">{title}</h3>
              <p className="mt-1.5 text-sm text-ink-soft leading-relaxed">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default WhyChoose;
