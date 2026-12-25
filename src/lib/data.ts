import fs from 'node:fs';
import path from 'node:path';
import { load as loadYaml } from 'js-yaml';
import { z } from 'astro/zod';
import { getCollection, type CollectionEntry } from 'astro:content';
import { blogCategories, projectCategories, projectStatuses, topics } from '../site.config';

export type Post = CollectionEntry<'blog'>;
export type Project = CollectionEntry<'projects'>;

const topicIds = topics.map((t) => t.id) as unknown as [string, ...string[]];

const PubSchema = z.object({
  title: z.string(),
  authors: z.array(z.string()).min(1),
  venue: z.string(),
  year: z.number().int(),
  topics: z.array(z.enum(topicIds)).default([]),
  pdf: z.string().optional().default(''),
  code: z.string().optional().default(''),
  bibtex: z.string().optional(),
  project: z.string().optional(),
  selected: z.boolean().default(false),
});
export type Publication = z.infer<typeof PubSchema>;

let pubCache: Publication[] | null = null;

/** Reads src/data/publications.yaml and stops the build with a clear message if an entry is wrong. */
export function getPublications(): Publication[] {
  if (pubCache) return pubCache;
  const file = path.resolve('src/data/publications.yaml');
  const raw = loadYaml(fs.readFileSync(file, 'utf8')) ?? [];
  if (!Array.isArray(raw)) throw new Error('publications.yaml must be a list (each paper starts with "- title:")');
  pubCache = raw
    .map((entry, i) => {
      const res = PubSchema.safeParse(entry);
      if (!res.success) {
        const issues = res.error.issues.map((x) => `  - ${x.path.join('.')}: ${x.message}`).join('\n');
        throw new Error(`publications.yaml, paper #${i + 1} ("${(entry as any)?.title ?? '?'}") has a problem:\n${issues}\nAllowed topics: ${topicIds.join(', ')}`);
      }
      return res.data;
    })
    .map((p, i) => ({ p, i }))
    .sort((a, b) => b.p.year - a.p.year || a.i - b.i)
    .map(({ p }) => p);
  return pubCache;
}

/** Published posts, newest first. Drafts are hidden from the built site. */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('blog', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => !data.draft);
  return all.sort((a, b) => {
    if (a.data.featured !== b.data.featured) return a.data.featured ? -1 : 1;
    return (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0);
  });
}

/** Devlog numbers count up per project (or across all devlog posts with no project), oldest = #01. */
export function devlogNumbers(posts: Post[]): Map<string, number> {
  const groups = new Map<string, Post[]>();
  for (const p of posts.filter((p) => p.data.category === 'devlog')) {
    const key = p.data.project ?? '';
    groups.set(key, [...(groups.get(key) ?? []), p]);
  }
  const out = new Map<string, number>();
  for (const list of groups.values()) {
    [...list].sort((a, b) => a.data.date.getTime() - b.data.date.getTime()).forEach((p, i) => out.set(p.id, i + 1));
  }
  return out;
}

export function blogCat(id: string) {
  return blogCategories.find((c) => c.id === id) ?? { id, label: id, color: '#6B6A65' };
}
export function projectCat(id: string) {
  return projectCategories.find((c) => c.id === id) ?? { id, label: id, color: '#6B6A65' };
}
export function statusLabel(id: string) {
  return (projectStatuses as Record<string, string>)[id] ?? id;
}
export function topicLabel(id: string) {
  return topics.find((t) => t.id === id)?.label ?? id;
}

export function postLabel(post: Post, numbers: Map<string, number>) {
  const cat = blogCat(post.data.category);
  const n = numbers.get(post.id);
  return n ? `${cat.label} #${String(n).padStart(2, '0')}` : cat.label;
}

export function formatDate(d: Date) {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}.${p(d.getUTCMonth() + 1)}.${p(d.getUTCDate())}`;
}

export function readingMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
