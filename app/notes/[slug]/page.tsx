import Link from 'next/link';
import { notFound } from 'next/navigation';
import { notes } from '../../data';
import PostSummary from '../../components/PostSummary';

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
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

      <aside className="post-summary" aria-label="Simple summary">
        <span className="post-summary-label">In short</span>
        <p>{note.summary}</p>
        <PostSummary title={note.title} summary={note.summary} />
      </aside>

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
