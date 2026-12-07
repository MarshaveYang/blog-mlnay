import { formatDate, type PostMeta } from '@/lib/post-types'

export function PostMetaLine({ post }: { post: PostMeta }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
      <span className="rounded-sm bg-primary/10 px-2 py-0.5 font-medium text-primary">{post.category}</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden="true">·</span>
      <span>约 {post.readingMinutes} 分钟读完</span>
    </div>
  )
}
