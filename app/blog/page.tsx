import Link from 'next/link'
import { posts } from '../../data/posts'
import PageTop from '../../components/PageTop'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Thoughts on building, shipping, and learning.',
}

export default function BlogPage() {
  return (
    <>
      <PageTop title="Blog" place="blog">
        <p>Thoughts on building, shipping, and learning.</p>
      </PageTop>
      <section className="soil">
        <div className="wrap py-14 grid grid-cols-1 gap-8">
          {posts.map(post => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="panel panel-link p-6">
              <h2 className="font-pixel text-2xl md:text-3xl leading-tight">{post.title}</h2>
              <p className="mt-2">{post.summary}</p>
              <p className="mt-3 text-sm font-bold text-soil">{post.published}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
