'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { PostCard } from '@/components/post-card'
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
    <section aria-labelledby="posts-heading">
      <div className="filters">
        <h2 id="posts-heading" className="sr-only">
          文章列表
        </h2>
        <div role="group" aria-label="按分类筛选" className="filter-group">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className="filter-btn"
            >
              {item}
            </button>
          ))}
        </div>
        <label className="search">
          <span className="sr-only">搜索文章标题或摘要</span>
          <Search aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索标题或摘要"
            
          />
        </label>
      </div>

      <p aria-live="polite" className="sr-only">
        共 {visible.length} 篇文章
      </p>

      {visible.length > 0 ? (
        <ul className="rows">
          {visible.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty">
          没有找到匹配的文章，换个关键词试试。
        </div>
      )}
    </section>
  )
}
