import { PostList } from '@/components/post-list'
import { getAllPosts, toMeta } from '@/lib/posts'

export default function HomePage() {
  const posts = getAllPosts().map(toMeta)

  return (
    <>
      <header className="hero">
        <h1>知识库</h1>
        <p className="intro">
          肉身尚未启程，数字工地已经开工。——这里分享联通海外的信息：先储备知识，再一座营地一座营地把脚手架搭起来。开源工具免费，规则从零搭建，安全帽请自备。
        </p>
      </header>
      <PostList posts={posts} />
    </>
  )
}
