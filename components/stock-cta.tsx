import { ArrowUpRight } from 'lucide-react'
import { site } from '@/lib/site'

export function StockCta() {
  return (
    <aside className="stock-cta">
      <h2>看完了，去看实时库存</h2>
      <p>vps.mlnay.com 每 30 分钟抓一次官网，三网线路、折合月费、有货状态一目了然。</p>
      <a href={site.vpsUrl} className="btn primary">
        打开 vps.mlnay.com
        <ArrowUpRight aria-hidden="true" />
      </a>
    </aside>
  )
}
