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
}

export function formatDate(date: string): string {
  const [y, m, d] = date.split('-')
  if (!y || !m || !d) return date
  return `${y} 年 ${Number(m)} 月 ${Number(d)} 日`
}
