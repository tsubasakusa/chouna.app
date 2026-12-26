import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CREATURE_IDS } from './lib/cover';

// 沒放首圖時要用哪一隻動物當預設圖；不填就自動挑
const creature = z.enum(CREATURE_IDS).optional();

// 文章：長篇內容
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    creature,
    draft: z.boolean().default(false),
  }),
});

// 消息：短篇公告、更新紀錄
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    cover: z.string().optional(),
    creature,
    life: z.string().optional(), // 對應 lives 的檔名，例如 coach
    draft: z.boolean().default(false),
  }),
});

// 生命：每個生命住在自己的子網域（不是「工具」）
const lives = defineCollection({
  loader: glob({ pattern: '**/*.{yml,yaml}', base: './src/content/lives' }),
  schema: z.object({
    name: z.string(),
    emoji: z.string().default('🌱'),
    tagline: z.string(),
    description: z.string().optional(),
    subdomain: z.string().optional(), // coach → coach.chouna.app
    stage: z.enum(['seed', 'sprout', 'tree']).default('seed'), // 種子 → 萌芽 → 成樹
    element: z.enum(['wind', 'water', 'fire', 'earth']).optional(),
    order: z.number().default(100),
  }),
});

export const collections = { posts, news, lives };
