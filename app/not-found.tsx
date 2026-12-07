import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-start gap-4 px-4 pt-16">
      <h1 className="text-2xl font-bold">页面不存在</h1>
      <p className="text-muted-foreground">这篇文章可能已经下线，或者链接写错了。</p>
      <Link href="/" className="inline-flex h-10 items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground">
        返回文章列表
      </Link>
    </main>
  )
}
