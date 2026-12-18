import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const CONTENT_DIR = path.join(process.cwd(), 'content')
const CHINESE_CHARS_PER_MINUTE = 400
const LATIN_WORDS_PER_MINUTE = 200

import { CAMP_LABELS, STAGE_LABELS, type Camp, type PostMeta, type Stage } from './post-types'

export type { PostMeta }

export type Post = PostMeta & {
  body: string
  format: 'md' | 'mdx'
}

function toDateString(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return String(value ?? '')
}

function estimateReadingMinutes(body: string): number {
  const cjk = body.match(/[\u4e00-\u9fff]/g)?.length ?? 0
  const words = body.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g)?.length ?? 0
  return Math.max(1, Math.round(cjk / CHINESE_CHARS_PER_MINUTE + words / LATIN_WORDS_PER_MINUTE))
}

function readPostFile(fileName: string): Post {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, fileName), 'utf8')
  const { data, content } = matter(raw)
  const slug = String(data.slug ?? fileName.replace(/\.mdx?$/, ''))
  return {
    title: String(data.title ?? slug),
    seoTitle: data.seoTitle ? String(data.seoTitle) : undefined,
    slug,
    date: toDateString(data.date),
    description: String(data.description ?? ''),
    category: String(data.category ?? '未分类'),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    author: String(data.author ?? ''),
    readingMinutes: estimateReadingMinutes(content),
    order: typeof data.order === 'number' ? data.order : undefined,
    camp: typeof data.camp === 'string' && data.camp in CAMP_LABELS ? (data.camp as Camp) : undefined,
    series: data.series ? String(data.series) : undefined,
    stage: typeof data.stage === 'string' && data.stage in STAGE_LABELS ? (data.stage as Stage) : undefined,
    keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : undefined,
    updated: data.updated ? toDateString(data.updated) : undefined,
    body: content,
    format: fileName.endsWith('.mdx') ? 'mdx' : 'md',
  }
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(CONTENT_DIR)) return []
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => /\.mdx?$/.test(file))
    .map(readPostFile)
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title, 'zh')))
}

export function toMeta({ body: _body, format: _format, ...meta }: Post): PostMeta {
  return meta
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug)
}

export function getAdjacentPosts(post: Post): { prev?: PostMeta; next?: PostMeta } {
  const siblings = getAllPosts()
    .filter((candidate) => candidate.category === post.category)
    .sort((a, b) =>
      a.order !== undefined && b.order !== undefined
        ? a.order - b.order
        : a.date < b.date
          ? -1
          : a.date > b.date
            ? 1
            : a.title.localeCompare(b.title, 'zh'),
    )
  const index = siblings.findIndex((candidate) => candidate.slug === post.slug)
  if (index === -1) return {}
  return {
    prev: index > 0 ? toMeta(siblings[index - 1]) : undefined,
    next: index < siblings.length - 1 ? toMeta(siblings[index + 1]) : undefined,
  }
}

export function getRelatedPosts(post: Post, limit = 3): PostMeta[] {
  return getAllPosts()
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => ({
      candidate,
      score:
        (candidate.category === post.category ? 1 : 0) +
        candidate.tags.filter((tag) => post.tags.includes(tag)).length * 2,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ candidate }) => toMeta(candidate))
}
