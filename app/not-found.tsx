import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="hero">
      <h1>页面不存在</h1>
      <p className="intro">这篇文章可能已经下线，或者链接写错了。</p>
      <Link href="/" className="btn primary">
        返回文章列表
      </Link>
    </div>
  )
}
