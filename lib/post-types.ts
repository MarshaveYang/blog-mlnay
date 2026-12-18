export type Camp = 'intro' | 'server' | 'x' | 'phone' | 'bank' | 'green-card' | 'ignition'

export type Stage = 'choose' | 'order' | 'setup' | 'maintain' | 'troubleshoot' | 'compare'

export const CAMP_LABELS: Record<Camp, string> = {
  intro: '定位',
  server: '一号·服务器',
  x: '二号·X 平台',
  phone: '三号·手机卡',
  bank: '四号·银行卡',
  'green-card': '五号·绿卡',
  ignition: '点火支线',
}

export const STAGE_LABELS: Record<Stage, string> = {
  choose: '选型',
  order: '订购',
  setup: '开通配置',
  maintain: '维护保号',
  troubleshoot: '排障',
  compare: '对照',
}

export type PostMeta = {
  title: string
  seoTitle?: string
  slug: string
  date: string
  description: string
  category: string
  tags: string[]
  author: string
  readingMinutes: number
  order?: number
  camp?: Camp
  series?: string
  stage?: Stage
  keywords?: string[]
  updated?: string
}

export function formatDate(date: string): string {
  const [y, m, d] = date.split('-')
  if (!y || !m || !d) return date
  return `${y} 年 ${Number(m)} 月 ${Number(d)} 日`
}
