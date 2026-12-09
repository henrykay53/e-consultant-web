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
    body: "Uniformed technicians who work quietly and keep your job private.",
  },
  {
    icon: Clock3,
    title: "We work around your day",
    body: "Early mornings, evenings and Sundays by arrangement.",
  },
  {
    icon: Baby,
    title: "Safe around children and pets",
    body: "Products chosen with them in mind, and re-entry times written down.",
  },
  {
    icon: FileCheck2,
    title: "Registered and accountable",
    body: "EHORECON registered and PECAN members. You know who you're letting in.",
  },
  {
    icon: ClipboardCheck,
    title: "Inspected, then quoted",
    body: "We see the problem first, then you agree the price. No surprises.",
  },
  {
    icon: RotateCcw,
    title: "Clear advice after the job",
    body: "What we used, when it's safe to go back in, and how to keep pests out.",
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
            The usual complaint about other companies: a stranger in an
            unmarked shirt who sprayed the skirting boards and left no
            paperwork. That isn&apos;t us.
          </p>

          <figure className="relative mt-8 rounded-3xl overflow-hidden border-4 border-white shadow-xl shadow-brand-950/15">
            <img
              src={teamImage}
              alt="E Consultants technicians in uniform preparing a row of Stihl fogging machines before a job"
              width="900"
              height="1100"
              loading="lazy"
              className="w-full h-80 md:h-[26rem] object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/85 to-transparent p-4 pt-12 text-sm font-semibold text-white">
              Our team checking the foggers before heading out
            </figcaption>
          </figure>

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
