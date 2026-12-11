import Link from 'next/link'
import { BookOpen, House, Server, SquareArrowOutUpRight } from 'lucide-react'
import { site } from '@/lib/site'

export function BottomBar() {
  return (
    <nav className="bottombar" aria-label="站点导航">
      <div className="tabs">
        <a href="https://mlnay.com">
          <House aria-hidden="true" />
          主站
        </a>
        <Link href="/" className="on" aria-current="page">
          <BookOpen aria-hidden="true" />
          博客
        </Link>
        <a href={site.vpsUrl}>
          <Server aria-hidden="true" />
          VPS
        </a>
        <a href="https://x.mlnay.com">
          <SquareArrowOutUpRight aria-hidden="true" />
          X 工具
        </a>
      </div>
    </nav>
  )
}
