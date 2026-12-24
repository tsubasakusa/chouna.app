import { getLives, lifeUrl } from '../../lib/content';

// 整片森林的清單：讓各子網域可以抓同一份資料，做共用導覽
export async function GET() {
  const lives = (await getLives()).map((life) => ({
    id: life.id,
    name: life.data.name,
    emoji: life.data.emoji,
    tagline: life.data.tagline,
    stage: life.data.stage,
    element: life.data.element ?? null,
    url: lifeUrl(life) ?? null,
  }));
  return Response.json(lives);
}
