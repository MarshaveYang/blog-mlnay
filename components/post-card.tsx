import Link from 'next/link'
import { PostMetaLine } from '@/components/post-meta-line'
import type { PostMeta } from '@/lib/post-types'

export function PostCard({ post, compact = false }: { post: PostMeta; compact?: boolean }) {
  return (
    <article className="group relative flex flex-col gap-3 rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/40 md:p-6">
      <PostMetaLine post={post} />
      <h3 className={compact ? 'text-base font-semibold text-balance' : 'text-lg font-semibold text-balance md:text-xl'}>
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-primary">
          {post.title}
        </Link>
      </h3>
      {!compact && <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{post.description}</p>}
    </article>
  )
}
