import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { blogCategories, projectCategories, projectStatuses } from './site.config';

const blogIds = blogCategories.map((c) => c.id) as [string, ...string[]];
const projectIds = projectCategories.map((c) => c.id) as [string, ...string[]];
const statusIds = Object.keys(projectStatuses) as [string, ...string[]];

// Each post is a folder: src/content/blog/<folder>/index.md (+ its images).
// The folder name becomes the URL: /blog/<folder>/
const blog = defineCollection({
  loader: glob({ pattern: '**/index.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      category: z.enum(blogIds),
      summary: z.string().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // Folder name of a project in src/content/projects, to link them.
      project: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

// Each project is a folder: src/content/projects/<folder>/index.md
// The folder name becomes the URL: /projects/<folder>/
const projects = defineCollection({
  loader: glob({ pattern: '**/index.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      category: z.enum(projectIds),
      status: z.enum(statusIds).default('active'),
      description: z.string(),
      stack: z.array(z.string()).default([]),
      // Any of: paper, code, repo, demo, play, docs, video, website
      links: z.record(z.string(), z.string()).default({}),
      // Optional "owner/repo". If set, tool projects list GitHub releases.
      github: z.string().regex(/^[\w.-]+\/[\w.-]+$/, 'use the form owner/repo').optional(),
      role: z.string().optional(),
      with: z.string().optional(),
      period: z.string().optional(),
      date: z.coerce.date().optional(),
      featured: z.boolean().default(false),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog, projects };
