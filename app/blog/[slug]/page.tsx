import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { PostBody } from '@/components/post-body'
import { PostCard } from '@/components/post-card'
import { PostMetaLine } from '@/components/post-meta-line'
import { StockCta } from '@/components/stock-cta'
import { getAllPosts, getPostBySlug, getRelatedPosts, toMeta } from '@/lib/posts'

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: 'article', title: post.title, description: post.description, publishedTime: post.date },
  }
}

export default async function PostPage({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()
  const related = getRelatedPosts(post)

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-12 px-4 pt-8 md:pt-12">
      <article className="flex flex-col gap-8">
        <header className="flex flex-col gap-4">
          <Link href="/" className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft aria-hidden="true" className="size-4" />
            全部文章
          </Link>
          <PostMetaLine post={toMeta(post)} />
          <h1 className="text-2xl font-bold tracking-tight text-balance md:text-4xl">{post.title}</h1>
          <p className="leading-relaxed text-muted-foreground text-pretty">{post.description}</p>
          {post.tags.length > 0 && (
            <ul aria-label="标签" className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <li key={tag} className="rounded-sm border border-border bg-card px-2 py-0.5 text-xs text-muted-foreground">
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </header>
        <div className="rounded-lg bg-card p-5 md:p-10">
          <PostBody post={post} />
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="flex flex-col gap-4">
          <h2 id="related-heading" className="text-lg font-semibold">
            相关阅读
          </h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {related.map((item) => (
              <li key={item.slug} className="flex">
                <div className="flex-1">
                  <PostCard post={item} compact />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <StockCta />
    </main>
  )
}
