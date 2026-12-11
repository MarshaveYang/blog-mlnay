import Link from 'next/link'
import { PostMetaLine } from '@/components/post-meta-line'
import type { PostMeta } from '@/lib/post-types'

export function PostCard({ post, compact = false }: { post: PostMeta; compact?: boolean }) {
  return (
    <article className="post-row">
      <PostMetaLine post={post} />
      <h3>
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h3>
      {!compact && <p className="desc">{post.description}</p>}
    </article>
  )
}
