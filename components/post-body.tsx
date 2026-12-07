import Link from 'next/link'
import type { ComponentPropsWithoutRef } from 'react'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import { getAllPosts, type Post } from '@/lib/posts'

function createAnchor(knownSlugs: Set<string>) {
  return function Anchor({ href = '', children, ...props }: ComponentPropsWithoutRef<'a'>) {
    if (/^https?:\/\//.test(href)) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
          {children}
        </a>
      )
    }
    const [pathPart, hash] = href.split('#')
    const slug = pathPart.replace(/^\/(blog\/)?/, '').replace(/\/$/, '')
    const internalHref = pathPart.startsWith('/') && knownSlugs.has(slug) ? `/blog/${slug}${hash ? `#${hash}` : ''}` : href
    if (internalHref.startsWith('/')) {
      return (
        <Link href={internalHref} {...props}>
          {children}
        </Link>
      )
    }
    return (
      <a href={internalHref} {...props}>
        {children}
      </a>
    )
  }
}

function Table(props: ComponentPropsWithoutRef<'table'>) {
  return (
    <div role="region" aria-label="表格，可横向滚动" tabIndex={0} className="overflow-x-auto rounded-lg border border-border bg-card">
      <table {...props} />
    </div>
  )
}

export function PostBody({ post }: { post: Post }) {
  const knownSlugs = new Set(getAllPosts().map((p) => p.slug))

  return (
    <div className="prose-zh">
      <MDXRemote
        source={post.body}
        components={{ a: createAnchor(knownSlugs), table: Table }}
        options={{
          mdxOptions: {
            format: post.format,
            remarkPlugins: [remarkGfm],
            rehypePlugins: [
              rehypeSlug,
              [
                rehypeAutolinkHeadings,
                {
                  behavior: 'append',
                  properties: { className: ['heading-anchor'], ariaLabel: '本节链接' },
                  content: { type: 'text', value: '#' },
                },
              ],
            ],
          },
        }}
      />
    </div>
  )
}
