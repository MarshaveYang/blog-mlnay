'use client'

import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { PostCard } from '@/components/post-card'
import { CAMP_LABELS, type Camp, type PostMeta } from '@/lib/post-types'

const ALL = '全部'
const ALL_CAMPS = 'all'

export function PostList({ posts }: { posts: PostMeta[] }) {
  const [category, setCategory] = useState(ALL)
  const [query, setQuery] = useState('')
  const [camp, setCamp] = useState<Camp | typeof ALL_CAMPS>(ALL_CAMPS)
  const [campOpen, setCampOpen] = useState(false)

  const categories = useMemo(
    () => [ALL, ...Array.from(new Set(posts.map((post) => post.category)))],
    [posts],
  )

  const campCounts = useMemo(() => {
    const counts = new Map<Camp, number>()
    for (const post of posts) {
      if (post.camp) counts.set(post.camp, (counts.get(post.camp) ?? 0) + 1)
    }
    return counts
  }, [posts])

  const keyword = query.trim().toLowerCase()
  const visible = posts.filter((post) => {
    if (category !== ALL && post.category !== category) return false
    if (camp !== ALL_CAMPS && post.camp !== camp) return false
    if (!keyword) return true
    const haystack = [
      post.title,
      post.description,
      ...post.tags,
      ...(post.keywords ?? []),
      post.camp ? CAMP_LABELS[post.camp] : '',
    ]
    return haystack.some((text) => text.toLowerCase().includes(keyword))
  })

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
        <div className="search-wrap">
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
          <button
            type="button"
            className="camp-filter-btn"
            aria-haspopup="listbox"
            aria-expanded={campOpen}
            aria-label={camp === ALL_CAMPS ? '按营地过滤' : `按营地过滤，当前：${CAMP_LABELS[camp]}`}
            aria-pressed={camp !== ALL_CAMPS}
            onClick={() => setCampOpen((open) => !open)}
          >
            <SlidersHorizontal aria-hidden="true" />
          </button>
          {campOpen ? (
            <div className="camp-menu" role="listbox" aria-label="按营地过滤">
              <button
                type="button"
                role="option"
                aria-selected={camp === ALL_CAMPS}
                className="camp-menu-item"
                onClick={() => {
                  setCamp(ALL_CAMPS)
                  setCampOpen(false)
                }}
              >
                全部营地
                <span>{posts.length} 篇</span>
              </button>
              {(Object.keys(CAMP_LABELS) as Camp[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  role="option"
                  aria-selected={camp === item}
                  className="camp-menu-item"
                  onClick={() => {
                    setCamp(item)
                    setCampOpen(false)
                  }}
                >
                  {CAMP_LABELS[item]}
                  <span>{campCounts.get(item) ?? 0} 篇</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        共 {visible.length} 篇文章{camp !== ALL_CAMPS ? `，营地：${CAMP_LABELS[camp]}` : ''}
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
