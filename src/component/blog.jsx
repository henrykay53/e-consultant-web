import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import Seo from "./seo";
import PageHeader from "./pageHeader";
import CallBand from "./callBand";
import { logEvent } from "../helper";
import { iconForService } from "../serviceIcons";
import { sortedPosts, topics, topicOf, formatDate, readingTime } from "../blogUtils";

const ALL = "All";

/** Photo if the post has one, otherwise an icon tile for its service. */
const Cover = ({ post, className }) => {
  if (post.image) {
    return (
      <img
        src={post.image}
        alt=""
        width="640"
        height="360"
        loading="lazy"
        className={`w-full object-cover ${className}`}
      />
    );
  }
  const Icon = iconForService(post.relatedService);
  return (
    <div
      className={`relative overflow-hidden bg-brand-900 bugs-dark flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <Icon size={44} className="relative text-brass-300" />
    </div>
  );
};

const Meta = ({ post }) => (
  <p className="flex flex-wrap items-center gap-x-2 text-xs text-ink-muted">
    <time dateTime={post.date}>{formatDate(post.date)}</time>
    <span aria-hidden="true">·</span>
    <span className="inline-flex items-center gap-1">
      <Clock size={12} aria-hidden="true" /> {readingTime(post)} min read
    </span>
  </p>
);

const openPost = (post) => logEvent("blog_post_open", { label: post.title, post_id: post.id });

const FeaturedPost = ({ post }) => (
  <Link
    to={`/blog/${post.id}`}
    onClick={() => openPost(post)}
    className="group grid md:grid-cols-2 rounded-3xl overflow-hidden border border-bone-300 bg-bone hover:border-brand-300 hover:shadow-xl hover:shadow-brand-950/8 transition-all"
  >
    <Cover post={post} className="h-56 md:h-full min-h-[16rem]" />
    <div className="p-7 md:p-9 flex flex-col justify-center">
      <p className="eyebrow text-brass-600">Latest · {topicOf(post)}</p>
      <h2 className="mt-3 font-display text-2xl md:text-3xl font-bold leading-tight group-hover:text-brand-700 transition-colors">
        {post.title}
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">{post.excerpt}</p>
      <div className="mt-5">
        <Meta post={post} />
      </div>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 group-hover:gap-2.5 transition-all">
        Read the guide <ArrowRight size={15} aria-hidden="true" />
      </span>
    </div>
  </Link>
);

const PostCard = ({ post }) => (
  <article className="h-full">
    <Link
      to={`/blog/${post.id}`}
      onClick={() => openPost(post)}
      className="group flex flex-col h-full rounded-2xl overflow-hidden border border-bone-300 bg-bone hover:border-brand-300 hover:shadow-xl hover:shadow-brand-950/8 transition-all"
    >
      <Cover post={post} className="h-44" />
      <div className="p-6 flex flex-col flex-grow">
        <p className="eyebrow text-brass-600">{topicOf(post)}</p>
        <h3 className="mt-2 font-display text-lg font-bold leading-snug group-hover:text-brand-700 transition-colors">
          {post.title}
        </h3>
        <p className="mt-2 text-sm text-ink-soft leading-relaxed flex-grow">{post.excerpt}</p>
        <div className="mt-5">
          <Meta post={post} />
        </div>
      </div>
    </Link>
  </article>
);

const BlogList = () => {
  const [topic, setTopic] = useState(ALL);

  const posts = topic === ALL ? sortedPosts : sortedPosts.filter((p) => topicOf(p) === topic);
  const [featured, ...rest] = topic === ALL ? posts : [null, ...posts];

  return (
    <>
      <Seo
        title="Pest Control Guides for Lagos Homes"
        description="Practical, sourced pest control guides for Lagos homes, estates, short-lets and businesses: bed bugs, rodents and Lassa fever, snakes, cockroaches, termites and safe treatment."
        path="/blog"
      />

      <PageHeader
        eyebrow="Guides"
        title="Pest control, explained properly"
        lede="Practical guides for Lagos homes, estates and short-lets, based on public-health and university research, with every source listed."
      />

      <section className="bg-white section-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div role="group" aria-label="Filter guides by topic" className="flex flex-wrap gap-2">
            {[ALL, ...topics].map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={topic === t}
                onClick={() => setTopic(t)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                  topic === t
                    ? "bg-brand-600 border-brand-600 text-white"
                    : "bg-white border-bone-300 text-ink-soft hover:border-brand-300 hover:text-brand-700"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {featured && (
            <div className="mt-8">
              <FeaturedPost post={featured} />
            </div>
          )}

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      <CallBand
        heading="Reading up because something's already in the house?"
        body="Guides help. A technician helps faster. Tell us what you're seeing and we'll book an inspection."
        source="band-blog"
      />
    </>
  );
};

export default BlogList;
