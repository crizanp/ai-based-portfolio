import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { notes } from '../../data';
import PostSummary from '../../components/PostSummary';

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const note = notes.find((item) => item.slug === params.slug);
  if (!note) return {};

  return {
    title: `${note.title} — Notes`,
    description: note.summary,
    alternates: {
      canonical: `/notes/${note.slug}`,
    },
    openGraph: {
      type: 'article',
      title: `${note.title} — Notes by Srijan Pokhrel`,
      description: note.summary,
      url: `/notes/${note.slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${note.title} — Notes by Srijan Pokhrel`,
      description: note.summary,
      images: ['/kathmandu-art-srijan.png'],
    },
  };
}

export default function NotePage({ params }: { params: { slug: string } }) {
  const note = notes.find((n) => n.slug === params.slug);
  if (!note) notFound();

  return (
    <main className="article-page">
      <Link className="back-link" href="/">
        ← Back
      </Link>
      <h1 className="article-title">{note.title}</h1>
      <p className="article-byline">Srijan Pokhrel</p>
      <PostSummary
        title={note.title}
        contentKind="note"
        content={[
          note.summary,
          ...note.sections.flatMap((section) => [
            section.heading,
            ...section.points,
          ]),
        ].join('\n')}
      />

      {note.sections.map((section) => (
        <section className="note-section" key={section.heading}>
          <h2>{section.heading}</h2>
          <ul className="note-bullets">
            {section.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
