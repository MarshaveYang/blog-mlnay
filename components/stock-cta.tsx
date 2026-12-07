import { ArrowUpRight } from 'lucide-react'
import { site } from '@/lib/site'

export function StockCta() {
  return (
    <aside className="flex flex-col gap-4 rounded-lg bg-foreground p-6 text-background md:flex-row md:items-center md:justify-between md:p-8">
      <div className="flex flex-col gap-1.5">
        <p className="text-lg font-semibold text-balance">看完了，去看实时库存</p>
        <p className="text-sm leading-relaxed text-background/70 text-pretty">
          vps.mlnay.com 每 30 分钟抓一次官网，三网线路、折合月费、有货状态一目了然。
        </p>
      </div>
      <a
        href={site.vpsUrl}
        className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        打开 vps.mlnay.com
        <ArrowUpRight aria-hidden="true" className="size-4" />
      </a>
    </aside>
  )
}
