import { PostList } from '@/components/post-list'
import { getAllPosts, toMeta } from '@/lib/posts'

export default function HomePage() {
  const posts = getAllPosts().map(toMeta)

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-10 px-4 pt-10 md:pt-16">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">肉身尚未启程，数字工地已经开工</h1>
        <p className="max-w-xl leading-relaxed text-muted-foreground text-pretty">
          我是慕岚奈，建筑师，也是架构师。这里记录一个还没出发的人，怎么边营建、边存档：服务器选型、联通海外的方案、踩过的坑。免费，无需登录，安全帽请自备。
        </p>
      </header>
      <PostList posts={posts} />
    </main>
  )
}
