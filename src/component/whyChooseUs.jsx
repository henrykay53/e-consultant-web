import { EyeOff, Clock3, Baby, FileCheck2, ClipboardCheck, RotateCcw } from "lucide-react";
import teamImage from "../assets/images/team.webp";

/**
 * The objections Lagos customers actually raise: who is coming in, when,
 * whether it is safe, and what it will cost. One short line each; the
 * photo carries the rest.
 */
const reasons = [
  { icon: EyeOff, title: "Discreet", body: "Uniformed team, quiet work, nothing shared." },
  { icon: Clock3, title: "On your schedule", body: "Open seven days. Early or late by arrangement." },
  { icon: Baby, title: "Child and pet safe", body: "Re-entry times in writing before we leave." },
  { icon: FileCheck2, title: "Registered", body: "EHORECON registered, PECAN members." },
  { icon: ClipboardCheck, title: "Inspected, then quoted", body: "You agree the price before we start." },
  { icon: RotateCcw, title: "Aftercare advice", body: "What we used, and how to keep pests out." },
];

const WhyChoose = () => (
  <section className="relative overflow-hidden bg-bone bugs-light section-y">
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-x-16 gap-y-4 lg:items-end">
        <div>
          <p className="eyebrow text-brass-600">The difference</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-[1.06]">
            Anyone can spray.
            <span className="block text-brand-600">Few do it properly.</span>
          </h2>
        </div>
        <p className="text-lg text-ink-soft leading-relaxed lg:pb-1.5">
          The usual complaint about other companies: a stranger in an unmarked
          shirt, a quick spray, no paperwork. That isn&apos;t us.
        </p>
      </div>

      <div className="mt-10 md:mt-12 grid lg:grid-cols-2 gap-8 lg:gap-16">
        <figure className="relative min-h-72 sm:min-h-96 rounded-3xl overflow-hidden border-4 border-white shadow-xl shadow-brand-950/15">
          <img
            src={teamImage}
            alt="E Consultants technicians in uniform preparing a row of Stihl fogging machines before a job"
            width="900"
            height="1100"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/85 to-transparent p-4 pt-12 text-sm font-semibold text-white">
            Our team checking the foggers before heading out
          </figcaption>
        </figure>

        <ul className="divide-y divide-bone-300 border-y border-bone-300 self-center w-full">
          {reasons.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex items-center gap-4 py-4 sm:py-5">
              <Icon size={22} className="text-brand-600 shrink-0" aria-hidden="true" />
              <div className="min-w-0 sm:flex sm:items-baseline sm:gap-3 sm:flex-wrap">
                <h3 className="font-display text-lg font-bold leading-snug">{title}</h3>
                <p className="text-ink-soft leading-snug">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default WhyChoose;
