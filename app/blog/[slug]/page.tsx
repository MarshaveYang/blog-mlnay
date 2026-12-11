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
    <div className="article">
      <article>
        <header>
          <Link href="/" className="back-link">
            <ArrowLeft aria-hidden="true" />
            全部文章
          </Link>
          <PostMetaLine post={toMeta(post)} />
          <h1>{post.title}</h1>
          <p className="lede">{post.description}</p>
          {post.tags.length > 0 && (
            <ul aria-label="标签" className="tags">
              {post.tags.map((tag) => (
                <li key={tag}>
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </header>
        <PostBody post={post} />
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="related">
          <h2 id="related-heading">
            相关阅读
          </h2>
          <ul className="rows">
            {related.map((item) => (
              <li key={item.slug}>
                <PostCard post={item} compact />
              </li>
            ))}
          </ul>
        </section>
      )}

      <StockCta />
    </div>
  )
}
