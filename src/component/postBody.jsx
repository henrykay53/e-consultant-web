/**
 * Renders the light markdown used in blogPosts.js: `## ` headings,
 * `- ` bullets, `1. ` numbered lists, `**bold**`, and paragraphs
 * separated by blank lines. Deliberately tiny — no HTML is ever parsed.
 */

const inline = (text) =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold text-ink">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );

const parse = (source) => {
  const blocks = [];
  for (const chunk of source.trim().split(/\n\s*\n/)) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    if (lines[0].startsWith("## ")) {
      blocks.push({ type: "h2", text: lines[0].slice(3) });
      if (lines.length > 1) blocks.push({ type: "p", text: lines.slice(1).join(" ") });
    } else if (lines.every((l) => l.startsWith("- "))) {
      blocks.push({ type: "ul", items: lines.map((l) => l.slice(2)) });
    } else if (lines.every((l) => /^\d+\.\s/.test(l))) {
      blocks.push({ type: "ol", items: lines.map((l) => l.replace(/^\d+\.\s/, "")) });
    } else {
      blocks.push({ type: "p", text: lines.join(" ") });
    }
  }
  return blocks;
};

const PostBody = ({ content }) => (
  <div className="text-ink-soft text-[1.06rem] leading-[1.75]">
    {parse(content).map((block, i) => {
      switch (block.type) {
        case "h2":
          return (
            <h2 key={i} className="mt-10 mb-3 font-display text-2xl font-bold text-ink">
              {block.text}
            </h2>
          );
        case "ul":
          return (
            <ul key={i} className="my-5 space-y-2.5">
              {block.items.map((item, j) => (
                <li key={j} className="flex gap-3">
                  <span className="mt-[0.7em] w-1.5 h-1.5 rounded-full bg-brand-600 shrink-0" aria-hidden="true" />
                  <span>{inline(item)}</span>
                </li>
              ))}
            </ul>
          );
        case "ol":
          return (
            <ol key={i} className="my-5 space-y-3">
              {block.items.map((item, j) => (
                <li key={j} className="flex gap-3">
                  <span className="mt-0.5 w-7 h-7 rounded-lg bg-brand-100 text-brand-700 font-display font-bold text-sm flex items-center justify-center shrink-0">
                    {j + 1}
                  </span>
                  <span>{inline(item)}</span>
                </li>
              ))}
            </ol>
          );
        default:
          return (
            <p key={i} className="my-5">
              {inline(block.text)}
            </p>
          );
      }
    })}
  </div>
);

export default PostBody;
