// 分享預覽圖（1200×630 PNG）：build 時把預設的小動物圖轉成圖片。
// 圖上不放文字，因為部署主機沒有中文字型；標題由 og:title 提供。
import type { APIContext } from 'astro';
import sharp from 'sharp';
import { getNews, getPosts } from '../../lib/content';
import { pickCover, standaloneSvg, type Cover } from '../../lib/cover';

const WIDTH = 1200;
const HEIGHT = 630;
const SITE_COVER: Cover = { creature: 'tanuki', tone: 'leaf' }; // 首頁與列表頁共用

export async function getStaticPaths() {
  const entries = [...(await getPosts()), ...(await getNews())].filter((entry) => !entry.data.cover);
  return [
    { params: { path: 'default' }, props: { cover: SITE_COVER } },
    ...entries.map((entry) => {
      const seed = `${entry.collection}/${entry.id}`;
      return { params: { path: seed }, props: { cover: pickCover(seed, entry.data.creature) } };
    }),
  ];
}

export async function GET({ props }: APIContext<{ cover: Cover }>) {
  const png = await sharp(Buffer.from(standaloneSvg(props.cover, WIDTH, HEIGHT))).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
