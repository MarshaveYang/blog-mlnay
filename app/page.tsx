import { PostList } from '@/components/post-list'
import { getAllPosts, toMeta } from '@/lib/posts'

export default function HomePage() {
  const posts = getAllPosts().map(toMeta)

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-10 px-4 pt-10 md:pt-16">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">买对 VPS，少走弯路</h1>
        <p className="max-w-xl leading-relaxed text-muted-foreground text-pretty">
          选购指南、三网线路解读、补货避坑。写给第一次买 VPS 的人，也写给想买得更明白的人。
        </p>
      </header>
      <PostList posts={posts} />
    </main>
  )
}
