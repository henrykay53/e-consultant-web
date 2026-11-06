import { blogPosts } from "./blogPosts";

/** Newest first; posts with the same date keep their order in blogPosts.js. */
export const sortedPosts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));

/** "2026-11-06" → "6 November 2026", without time-zone drift. */
export const formatDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
};

/** Minutes to read at ~220 words a minute, never less than one. */
export const readingTime = (post) =>
  Math.max(1, Math.round(post.content.trim().split(/\s+/).length / 220));

/** The first tag is the post's topic. */
export const topicOf = (post) => post.tags[0];

/** Topics in the order they first appear among the newest posts. */
export const topics = [...new Set(sortedPosts.map(topicOf))];
