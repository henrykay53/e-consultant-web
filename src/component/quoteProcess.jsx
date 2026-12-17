/**
 * We never quote blind: call, inspection, agreed price. Said in three
 * short steps wherever someone might expect an instant figure.
 */
const quoteSteps = [
  { title: "You call or WhatsApp", body: "Tell us the area and what you're seeing." },
  { title: "We inspect", body: "A technician finds the source." },
  { title: "You agree the price", body: "Nothing starts until you do." },
];

/** Three steps, one line each. */
const QuoteProcess = ({ tone = "bone" }) => (
  <section className={`${tone === "white" ? "bg-white" : "bg-bone"} section-y`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-x-16 gap-y-8 items-center">
        <div>
          <p className="eyebrow text-brass-600">How it works</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold leading-[1.1]">
            Inspect first,
            <span className="block text-brand-600">then the price.</span>
          </h2>
          <p className="mt-4 text-ink-soft">
            Every property is different, so we price after we&apos;ve seen it. Call us for a quote.
          </p>
        </div>

        <ol className="grid sm:grid-cols-3 gap-4">
          {quoteSteps.map(({ title, body }, i) => (
            <li key={title} className="rounded-2xl bg-white border border-bone-300 p-5">
              <span className="font-display text-4xl font-bold text-brand-600 leading-none">{i + 1}</span>
              <h3 className="mt-3 font-display text-lg font-bold leading-snug">{title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export default QuoteProcess;
