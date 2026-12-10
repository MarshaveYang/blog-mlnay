import { site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-10">
        <div className="flex flex-col gap-2">
          <a href="https://mlnay.com" className="flex items-center gap-2 font-semibold tracking-tight">
            <img src="/logo-mark.png" width="32" height="32" alt="" className="size-8" />
            <span>mlnay <span className="font-normal text-muted-foreground">· 出海营地</span></span>
          </a>
          <p className="text-sm text-muted-foreground">
            先爬山，再出海。路线图没画完之前，先把营地搭稳。
          </p>
        </div>
        <nav aria-label="页脚导航" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a href="https://mlnay.com" className="text-muted-foreground hover:text-foreground">主站 ↗</a>
          <a href={site.vpsUrl} className="text-muted-foreground hover:text-foreground">VPS 精选 ↗</a>
          <a href="mailto:yang@mlnay.com" className="text-muted-foreground hover:text-foreground">联系 ↗</a>
        </nav>
        <div className="flex flex-col gap-1 text-xs text-muted-foreground">
          <p>推荐链接：通过链接购买我可能获得佣金，价格不变。续费与库存以官网为准。</p>
          <p>© {new Date().getFullYear()} {site.name} · Mountains Love Nomad Architect Yang</p>
        </div>
      </div>
    </footer>
  )
}
