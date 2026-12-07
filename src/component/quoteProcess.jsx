import { Phone, Search, FileSignature, Info } from "lucide-react";

/**
 * We never quote blind. Every job goes call → inspection → agreed quote,
 * and the site has to say so plainly wherever someone might expect an
 * instant figure.
 */
const quoteSteps = [
  {
    icon: Phone,
    title: "We speak on the phone",
    body: "Tell us the property, the area and what you're seeing. We ask a few questions and book a time to come out.",
  },
  {
    icon: Search,
    title: "We inspect the property",
    body: "A technician visits and finds the source: drains, soakaways, roof voids, kitchen units. Every infestation is different.",
  },
  {
    icon: FileSignature,
    title: "We send and agree your quote",
    body: "Only after the inspection do we send a quote. Nothing starts until you've agreed it.",
  },
];

const quoteRule =
  "Our prices start at ₦100,000 for general fumigation and ₦250,000 for bed bug treatment. Your final price is confirmed after we've spoken to you and inspected the property.";

/** One-line notice for under forms and beside quote buttons. */
export const QuoteNotice = ({ className = "" }) => (
  <p
    className={`flex items-start gap-2 rounded-xl bg-brass-100/60 border border-brass-300 px-3.5 py-3 text-sm text-ink-soft ${className}`}
  >
    <Info size={16} className="text-brass-600 shrink-0 mt-0.5" aria-hidden="true" />
    <span>
      <strong className="text-ink">How quotes work:</strong> {quoteRule} We call
      you first, book an inspection, and then send your final quote to agree.
    </span>
  </p>
);

/** Full-width section explaining the three steps. */
const QuoteProcess = ({ tone = "bone" }) => (
  <section className={`${tone === "white" ? "bg-white" : "bg-bone"} section-y`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="eyebrow text-brass-600">How quoting works</p>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold leading-[1.1]">
          A call, then an inspection,
          <span className="block text-brand-600">then your quote.</span>
        </h2>
        <p className="mt-4 text-ink-soft leading-relaxed">
          {quoteRule} The size of the job decides the rest, so every final
          quote comes after a technician has seen the problem.
        </p>
      </div>

      <ol className="mt-10 grid md:grid-cols-3 gap-5">
        {quoteSteps.map(({ icon: Icon, title, body }, i) => (
          <li
            key={title}
            className="rounded-2xl bg-white border border-bone-300 p-6 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-brand-600 text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <Icon size={20} className="text-brand-600" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
            <p className="mt-2 text-sm text-ink-soft leading-relaxed">{body}</p>
          </li>
        ))}
      </ol>

    </div>
  </section>
);

export default QuoteProcess;
