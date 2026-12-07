import { site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="mx-auto flex max-w-3xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <a href={site.vpsUrl} className="hover:text-foreground">
          vps.mlnay.com · 实时库存与价格
        </a>
      </div>
    </footer>
  )
}
