import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { blogs } from '../../data';
import PostSummary from '../../components/PostSummary';

export function generateStaticParams() {
  return blogs.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = blogs.find((item) => item.slug === params.slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.summary,
      url: `/blog/${post.slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.summary,
      images: ['/kathmandu-art-srijan.png'],
    },
  };
}

export default function BlogPage({ params }: { params: { slug: string } }) {
  const post = blogs.find((b) => b.slug === params.slug);
  if (!post) notFound();

  return (
    <main className="article-page">
      <Link className="back-link" href="/">
        ← Back
      </Link>
      <h1 className="article-title">{post.title}</h1>
      <p className="article-byline">
        {post.date} · Srijan Pokhrel
      </p>

      <aside className="post-summary" aria-label="Simple summary">
        <span className="post-summary-label">In short</span>
        <p>{post.summary}</p>
        <PostSummary title={post.title} summary={post.summary} />
      </aside>

      <div className="article-body">
        {post.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </main>
  );
}
