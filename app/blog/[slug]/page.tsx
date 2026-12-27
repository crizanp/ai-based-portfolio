import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogs } from '../../data';

export function generateStaticParams() {
  return blogs.map((post) => ({ slug: post.slug }));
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

      <div className="article-body">
        {post.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </main>
  );
}
