import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Clock, Lightbulb, BookOpen, ExternalLink } from "lucide-react";
import Seo from "./seo";
import CallBand from "./callBand";
import WhatsAppButton from "./whatsappButton";
import PostBody from "./postBody";
import { services } from "../data";
import { iconForService } from "../serviceIcons";
import { sortedPosts, topicOf, formatDate, readingTime } from "../blogUtils";
import { company, absoluteUrl } from "../siteConfig";

/** Same service first, then most shared tags, then newest. */
const relatedTo = (post) =>
  sortedPosts
    .filter((p) => p.id !== post.id)
    .map((p) => ({
      p,
      score:
        (p.relatedService === post.relatedService ? 10 : 0) +
        p.tags.filter((t) => post.tags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ p }) => p);

/** A stable offset per post, so each post shows the insect pattern differently. */
const patternOffset = (id) => {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return `${h % 360}px ${Math.floor(h / 360) % 360}px`;
};

const BlogDetail = () => {
  const { id } = useParams();
  const post = sortedPosts.find((p) => p.id === id);

  if (!post) return <Navigate to="/blog" replace />;

  const service = services.find((s) => s.id === post.relatedService);
  const ServiceIcon = iconForService(post.relatedService);
  const related = relatedTo(post);
  const patternStyle = { "--insects-pos": patternOffset(post.id) };

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    ...(post.image && { image: absoluteUrl(post.image) }),
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: { "@type": "Organization", name: company.name, url: `${company.url}/` },
    publisher: { "@id": `${company.url}/#business` },
    mainEntityOfPage: absoluteUrl(`/blog/${post.id}`),
    ...(post.sources?.length && { citation: post.sources.map((s) => s.url) }),
  };

  return (
    <>
      <Seo
        title={post.seoTitle || post.title}
        description={post.excerpt}
        path={`/blog/${post.id}`}
        image={post.image}
        type="article"
        schema={schema}
      />

      <article className="bg-white">
        <header className="insects overflow-hidden bg-gradient-to-b from-bone-200 to-bone border-b border-bone-300" style={patternStyle}>
          <div className="relative max-w-3xl mx-auto px-4 py-12 md:py-16">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:gap-2.5 transition-all"
            >
              <ArrowLeft size={16} aria-hidden="true" /> All guides
            </Link>

            <p className="mt-6 eyebrow text-brass-600">{topicOf(post)}</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold leading-[1.06]">{post.title}</h1>
            <p className="mt-5 text-lg text-ink-soft leading-relaxed">{post.excerpt}</p>

            <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-muted">
              <span className="font-semibold text-ink-soft">{post.author}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.updated && post.updated !== post.date && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock size={13} aria-hidden="true" /> {readingTime(post)} min read
              </span>
            </p>
          </div>
        </header>

        <div className="insects insects-gutters" style={patternStyle}>
        <div className="max-w-3xl mx-auto px-4 py-12">
          {post.image && (
            <img
              src={post.image}
              alt=""
              width="1200"
              height="600"
              className="w-full h-64 md:h-80 object-cover rounded-2xl border-4 border-white shadow-xl shadow-brand-950/10 mb-10"
            />
          )}

          {post.takeaways?.length > 0 && (
            <aside className="rounded-2xl border border-brass-300 bg-brass-100/50 p-6">
              <p className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <Lightbulb size={19} className="text-brass-600" aria-hidden="true" />
                The short version
              </p>
              <ul className="mt-4 space-y-2.5">
                {post.takeaways.map((t) => (
                  <li key={t} className="flex gap-3 text-ink-soft">
                    <span className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-brass-600 shrink-0" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <PostBody content={post.content} />

          {service && (
            <aside className="mt-12 relative overflow-hidden rounded-2xl bg-brand-900 bugs-dark p-6 sm:p-7 text-white">
              <div className="relative flex flex-col sm:flex-row sm:items-center gap-5">
                <span className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 text-brass-300 flex items-center justify-center shrink-0">
                  <ServiceIcon size={22} aria-hidden="true" />
                </span>
                <div className="flex-grow">
                  <p className="font-display text-xl font-bold">Need {service.title.toLowerCase()}?</p>
                  <p className="mt-1 text-sm text-brand-100/80">
                    Message us and we&apos;ll book an inspection. Your quote follows once we&apos;ve seen the problem.
                  </p>
                  <Link
                    to={`/services#${service.id}`}
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-brass-300 hover:gap-2.5 transition-all"
                  >
                    How we handle it <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
                <WhatsAppButton source={`blog-service-${post.id}`} variant="onDark" size="md" />
              </div>
            </aside>
          )}

          {post.sources?.length > 0 && (
            <section className="mt-12 border-t border-bone-300 pt-8" aria-labelledby="sources-heading">
              <h2 id="sources-heading" className="flex items-center gap-2 font-display text-lg font-bold">
                <BookOpen size={18} className="text-brand-600" aria-hidden="true" />
                Sources
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                This guide summarises the following. Follow the links for the full guidance.
              </p>
              <ol className="mt-4 space-y-2.5 text-sm">
                {post.sources.map((s) => (
                  <li key={s.url}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-start gap-1.5 text-brand-700 hover:text-brand-800"
                    >
                      <span>
                        <span className="font-semibold underline underline-offset-4 decoration-brand-300 group-hover:decoration-brand-600">
                          {s.title}
                        </span>
                        <span className="text-ink-muted"> — {s.publisher}</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </span>
                      <ExternalLink size={13} className="mt-1 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <p className="mt-10 text-sm text-ink-muted border-t border-bone-300 pt-6">
            <span className="font-semibold text-ink-soft">{post.author}.</span> {post.authorBio} This guide
            is general information, not medical advice. In an emergency, go to the nearest hospital.
          </p>
        </div>
        </div>
      </article>

      <CallBand
        heading="Dealing with this in your own home?"
        body={`We've been clearing pests across Lagos since ${company.foundedYear}. Tell us what you're seeing and we'll book an inspection.`}
        source={`band-blog-${post.id}`}
      />

      {related.length > 0 && (
        <section className="bg-bone section-y">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="font-display text-2xl font-bold">Keep reading</h2>
            <ul className="mt-6 grid md:grid-cols-3 gap-4">
              {related.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/blog/${p.id}`}
                    className="group flex flex-col h-full border border-bone-300 rounded-2xl p-5 bg-white hover:border-brand-300 hover:shadow-md transition-all"
                  >
                    <span className="eyebrow text-brass-600">{topicOf(p)}</span>
                    <span className="mt-2 font-display font-bold leading-snug flex-grow group-hover:text-brand-700 transition-colors">
                      {p.title}
                    </span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 group-hover:gap-2.5 transition-all">
                      Read <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
};

export default BlogDetail;
