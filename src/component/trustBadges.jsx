import { ShieldCheck, FileCheck2, HeartHandshake, Building2 } from "lucide-react";
import { yearsOperating } from "../siteConfig";

/**
 * Credentials strip. Sits directly under the hero because "is this company
 * real?" is the question a Lagos customer asks before "how much?". Kept to
 * one line per credential: the photos below do the persuading.
 */
const credentials = [
  { icon: FileCheck2, title: "CAC registered", detail: "Limited company" },
  { icon: ShieldCheck, title: "EHORECON registered", detail: "Environmental health council" },
  { icon: Building2, title: "PECAN member", detail: "Pest Control Association of Nigeria" },
  { icon: HeartHandshake, title: `${yearsOperating} years in operation`, detail: "Own team, trained in-house" },
];

const TrustBadges = () => (
  <section className="bg-white border-y border-bone-300">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 md:py-8">
      <h2 className="sr-only">Our credentials</h2>
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-5">
        {credentials.map(({ icon: Icon, title, detail }) => (
          <li key={title} className="flex items-center gap-3">
            <span className="inline-flex w-10 h-10 rounded-xl bg-brand-50 text-brand-600 items-center justify-center shrink-0">
              <Icon size={19} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block font-display font-bold leading-tight">{title}</span>
              <span className="block text-xs text-ink-muted mt-0.5 leading-snug">{detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default TrustBadges;
