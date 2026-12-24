import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import site from '../data/site.json';
import { getNews, getPosts } from '../lib/content';

export async function GET(context: APIContext) {
  const posts = (await getPosts()).map((post) => ({
    title: post.data.title,
    description: post.data.description,
    pubDate: post.data.date,
    link: `/posts/${post.id}/`,
  }));
  const news = (await getNews()).map((item) => ({
    title: item.data.title,
    description: item.data.description,
    pubDate: item.data.date,
    link: `/news/${item.id}/`,
  }));

  return rss({
    title: site.title,
    description: site.tagline,
    site: context.site!,
    items: [...posts, ...news].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime()),
    customData: '<language>zh-TW</language>',
  });
}
