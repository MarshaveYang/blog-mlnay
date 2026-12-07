'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { PostCard } from '@/components/post-card'
import { cn } from '@/lib/utils'
import type { PostMeta } from '@/lib/post-types'

const ALL = '全部'

export function PostList({ posts }: { posts: PostMeta[] }) {
  const [category, setCategory] = useState(ALL)
  const [query, setQuery] = useState('')

  const categories = useMemo(
    () => [ALL, ...Array.from(new Set(posts.map((post) => post.category)))],
    [posts],
  )

  const keyword = query.trim().toLowerCase()
  const visible = posts.filter(
    (post) =>
      (category === ALL || post.category === category) &&
      (!keyword ||
        post.title.toLowerCase().includes(keyword) ||
        post.description.toLowerCase().includes(keyword)),
  )

  return (
    <section aria-labelledby="posts-heading" className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 id="posts-heading" className="sr-only">
          文章列表
        </h2>
        <div role="group" aria-label="按分类筛选" className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={cn(
                'h-9 rounded-md border px-4 text-sm font-medium transition-colors',
                category === item
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground hover:border-primary/50',
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="relative flex items-center md:w-64">
          <span className="sr-only">搜索文章标题或摘要</span>
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 size-4 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索标题或摘要"
            className="h-9 w-full rounded-md border border-border bg-card pr-3 pl-9 text-sm placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
          />
        </label>
      </div>

      <p aria-live="polite" className="sr-only">
        共 {visible.length} 篇文章
      </p>

      {visible.length > 0 ? (
        <ul className="flex flex-col gap-4">
          {visible.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-lg border border-dashed border-border bg-card px-6 py-12 text-center text-sm text-muted-foreground">
          没有找到匹配的文章，换个关键词试试。
        </div>
      )}
    </section>
  )
}
