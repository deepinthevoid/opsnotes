import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

export async function GET(context) {
  const now = new Date();
  const posts = (await getCollection("posts"))
    .filter((post) => !post.data.draft && post.data.pubDate <= now)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: "Ops Notes",
    description:
      "Notes on power, incentives, failure modes, and accountability in modern systems.",
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blog/${post.data.slug ?? post.slug}/`,
    })),
  });
}
