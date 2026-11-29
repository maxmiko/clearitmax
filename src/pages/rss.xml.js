import rss from '@astrojs/rss';
import { getNotes, SITE } from '../lib';

export async function GET(context) {
  const notes = await getNotes();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    items: notes.map((n) => ({
      title: n.data.title,
      description: n.data.description,
      pubDate: n.data.date,
      link: `/notes/${n.id}`,
    })),
  });
}
