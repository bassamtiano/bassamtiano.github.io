import rss from '@astrojs/rss';
import { site } from '../site.config';
import { getPosts, blogCat } from '../lib/data';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: `${site.name.short} — Blog`,
    description: site.description,
    site: context.site,
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.summary ?? '',
      categories: [blogCat(p.data.category).label],
      link: `/blog/${p.id}/`,
    })),
  });
}
