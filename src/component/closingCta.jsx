import LiveStatus from "./liveStatus";
import ContactOptions from "./contactOptions";
import { company } from "../siteConfig";

/**
 * Last section before the footer: one line, then the three ways to reach us.
 */
const ClosingCta = () => (
  <section className="relative overflow-hidden bg-brand-900 bugs-sparse">
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div>
          <p className="eyebrow text-brass-300">Ready when you are</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white leading-[1.06]">
            One call and it&apos;s
            <span className="block text-brass-300">handled.</span>
          </h2>
          <div className="mt-6">
            <LiveStatus onDark />
          </div>
        </div>

        <ContactOptions
          source="closing-cta"
          layout="stack"
          onDark
          message={`Hello ${company.name}, I'd like to book an inspection.`}
        />
      </div>
    </div>
  </section>
);

export default ClosingCta;
