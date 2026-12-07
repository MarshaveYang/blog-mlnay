import Link from 'next/link'
import { site } from '@/lib/site'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-primary" />
          {site.name}
        </Link>
        <nav aria-label="站点导航" className="flex items-center gap-5 text-sm">
          <Link href="/" className="text-muted-foreground hover:text-foreground">
            文章
          </Link>
          <a href={site.vpsUrl} className="text-muted-foreground hover:text-foreground">
            VPS 库存
          </a>
        </nav>
      </div>
    </header>
  )
}
