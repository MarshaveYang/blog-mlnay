import { formatDate, type PostMeta } from '@/lib/post-types'

export function PostMetaLine({ post }: { post: PostMeta }) {
  return (
    <div className="meta-line">
      <span className="cat">{post.category}</span>
      {post.order != null && <span>手记 {String(post.order).padStart(2, '0')}</span>}
      {post.author && <span>{post.author}</span>}
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span>约 {post.readingMinutes} 分钟读完</span>
    </div>
  )
}
