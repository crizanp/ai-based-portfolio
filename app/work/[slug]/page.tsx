import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects } from '../../data';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) return {};

  const description = `${project.description} ${project.contribution}`;

  return {
    title: project.title,
    description,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      type: 'website',
      title: project.title,
      description,
      url: `/work/${project.slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description,
      images: ['/kathmandu-art-srijan.png'],
    },
  };
}

export default function WorkPage({ params }: { params: { slug: string } }) {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) notFound();

  return (
    <main className="article-page">
      <Link className="back-link" href="/#work">
        ← Back
      </Link>
      <h1 className="article-title">{project.title}</h1>
      <p className="article-byline">{project.category}</p>

      <div className="project-status">
        {project.visibility === 'confidential'
          ? 'Client details are confidential'
          : 'Available for a closer look'}
      </div>

      <div className="article-body">
        <p>{project.description}</p>
        <p>{project.contribution}</p>
      </div>

      <section className="project-technologies" aria-label="Technologies">
        <h2>Technologies</h2>
        <ul className="note-bullets">
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </section>

      <p className="project-coming-soon">
        Full case study, screenshots and live links are being prepared.
      </p>
    </main>
  );
}
