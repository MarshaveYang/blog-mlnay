import Link from 'next/link'
import { site } from '@/lib/site'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
        <a href="https://mlnay.com" className="flex items-center gap-2 font-semibold tracking-tight">
          <img src="/logo-mark.png" width="32" height="32" alt="" className="size-8" />
          <span>mlnay <span className="font-normal text-muted-foreground">· 出海营地</span></span>
        </a>
        <nav aria-label="站点导航" className="flex items-center gap-5 text-sm">
          <Link href="/" className="text-muted-foreground hover:text-foreground">
            文章
          </Link>
          <a href="https://mlnay.com" className="text-muted-foreground hover:text-foreground">
            主站
          </a>
          <a href={site.vpsUrl} className="text-muted-foreground hover:text-foreground">
            VPS 精选
          </a>
        </nav>
      </div>
    </header>
  )
}
