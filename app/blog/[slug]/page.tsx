import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PageTop from "../../../components/PageTop";
import { posts } from "../../../data/posts";

interface Props {
  params: Promise<{ slug: string }>;
}

// Required for static export: list all slugs to pre-render
export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.summary,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return notFound();
  return (
    <article>
      <PageTop title={post.title} place="blog">
        <p>{post.summary}</p>
      </PageTop>
      <div className="soil">
        <div className="wrap py-14">
          <div className="panel p-6 md:p-10">
            <p className="text-sm font-bold text-soil">Published {post.published}</p>
            <p className="mt-4 text-lg">Placeholder content. Replace with MDX integration later.</p>
          </div>
        </div>
      </div>
    </article>
  );
}
