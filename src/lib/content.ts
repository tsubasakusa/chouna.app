import { getCollection, type CollectionEntry } from 'astro:content';

export const ROOT_DOMAIN = 'chouna.app';

export const STAGE_LABEL = { seed: '種子', sprout: '萌芽', tree: '成樹' } as const;
export const ELEMENT_LABEL = { wind: '風', water: '水', fire: '火', earth: '土' } as const;

const visible = (entry: { data: { draft: boolean } }) => import.meta.env.DEV || !entry.data.draft;
const byDateDesc = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.getTime() - a.data.date.getTime();

export async function getPosts() {
  return (await getCollection('posts', visible)).sort(byDateDesc);
}

export async function getNews() {
  return (await getCollection('news', visible)).sort(byDateDesc);
}

export async function getLives() {
  return (await getCollection('lives')).sort((a, b) => a.data.order - b.data.order);
}

/** 只有長成樹的生命才有可以拜訪的子網域 */
export function lifeUrl(life: CollectionEntry<'lives'>) {
  const { stage, subdomain } = life.data;
  return stage === 'tree' && subdomain ? `https://${subdomain}.${ROOT_DOMAIN}` : undefined;
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('zh-TW', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'UTC' });
}

const EXCERPT_LENGTH = 90;

/** 把 Markdown 內文壓成一段純文字 */
function plainText(markdown: string) {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ') // 程式碼區塊
    .replace(/<[^>]+>/g, ' ') // HTML 標籤
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ') // 圖片
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // 連結只留文字
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, '') // 標題、引言、清單符號
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** 列表卡片上的預覽文字：有摘要用摘要，沒有就取內文開頭，超過長度以 ... 結尾 */
export function excerptOf(entry: { body?: string; data: { description?: string } }) {
  const text = entry.data.description?.trim() || plainText(entry.body ?? '');
  const chars = [...text];
  return chars.length > EXCERPT_LENGTH ? `${chars.slice(0, EXCERPT_LENGTH).join('').trimEnd()}...` : text;
}

export const tagUrl = (tag: string) => `/tags/${encodeURIComponent(tag)}/`;

/** 所有標籤與各自的文章數，文章多的排前面 */
export async function getTags() {
  const counts = new Map<string, number>();
  for (const post of await getPosts()) {
    for (const tag of post.data.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count);
}

/** 分享預覽圖：有上傳首圖用首圖，沒有就用 build 時產生的小動物圖 */
export function shareImageOf(entry: { collection: string; id: string; data: { cover?: string } }) {
  return entry.data.cover ?? `/og/${entry.collection}/${entry.id}.png`;
}
