'use client';

import Link from 'next/link';
import { useState } from 'react';
import { blogs, notes } from './data';

const selectedWork = [
  {
    title: 'Kati Rupaya — Nepali Currency Recognition',
    meta: 'Computer Vision · ML',
  },
  {
    title: 'Foxbeep — AI-Powered Software & POS Platform',
    meta: 'CTO · Next.js · Redis',
  },
  {
    title: 'Solubility Prediction Model',
    meta: 'Machine Learning',
  },
  {
    title: 'Romanized Nepali to Unicode (500k+ words)',
    meta: 'NLP · Search',
  },
  {
    title: 'HMS, IMS, College & Task Systems',
    meta: 'Full-Stack',
  },
];

export default function Home() {
  const [bioMode, setBioMode] = useState<'default' | 'long'>('default');

  return (
    <main className="page">
      <div className="layout">
        <div className="content">
          <h1 className="handle">@srijanpokhrel</h1>

          <section aria-label="Bio">
            <div className="bio-bar">
              <span className="bio-label">Bio</span>
              <div className="bio-tabs" role="tablist" aria-label="Bio length">
                <button
                  type="button"
                  role="tab"
                  aria-selected={bioMode === 'default'}
                  className={bioMode === 'default' ? 'active' : ''}
                  onClick={() => setBioMode('default')}
                >
                  Default
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={bioMode === 'long'}
                  className={bioMode === 'long' ? 'active' : ''}
                  onClick={() => setBioMode('long')}
                >
                  Long
                </button>
              </div>
            </div>

            {bioMode === 'default' ? (
              <div className="bio-copy">
                <p>AI/ML Engineer in the AGI &amp; RSI era.</p>
                <p>
                  If I say I don’t know graphic design, I might be lying. If I
                  say I haven’t done video editing, I’m probably rendering a new
                  skill. If I say I can’t build something, I just haven’t asked
                  AI yet.
                </p>
                <p>
                  Full-stack developer by experience (CTO at{' '}
                  <a
                    className="inline-link"
                    href="https://foxbeep.com"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Foxbeep
                  </a>
                  ), AI/ML engineer by obsession, and a one-man startup by
                  curiosity. In this AGI world, the only thing I don’t know is
                  what I haven’t Googled, prompted, or shipped yet.
                </p>
              </div>
            ) : (
              <div className="bio-copy">
                <p>
                  AI/ML Engineer in the AGI &amp; RSI era—currently upgrading my
                  own neural weights via an M.Sc. in Informatics and Intelligent
                  Systems Engineering at IOE Thapathali Campus, Kathmandu (after
                  surviving a B.E. in Computer Engineering at IOE Purwanchal).
                </p>
                <p>
                  If I say I don’t know graphic design, I might be lying. If I
                  say I haven’t done video editing, I’m probably rendering a new
                  skill. If I say I can’t build something, I just haven’t asked
                  AI yet.
                </p>
                <p>
                  By day I’m Chief Technology Officer at{' '}
                  <a
                    className="inline-link"
                    href="https://foxbeep.com"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Foxbeep
                  </a>
                  , shipping AI-powered products and real-time platforms (Next.js,
                  Node.js, PostgreSQL, Prisma, Redis, WebSockets, React Native).
                  Before that, I wrangled production SQL &amp; Python at Arihant
                  Multifibres and taught Python &amp; C at Quest English
                  Boarding School—which trained me to debug anything without
                  crying.
                </p>
                <p>
                  Whether it’s real-time Nepali currency recognition (Kati
                  Rupaya), molecular solubility ML, or a 500k-word Nepali Unicode
                  converter—in this AGI world, the only thing I don’t know is
                  what I haven’t Googled, prompted, or built yet.
                </p>
              </div>
            )}
          </section>

          <section className="section" id="notes">
            <h2>Notes</h2>
            <ul className="notes-list">
              {notes.map((note) => (
                <li key={note.slug}>
                  <Link className="note-link" href={`/notes/${note.slug}`}>
                    {note.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="section" id="blogs">
            <h2>Blogs</h2>
            <ul className="blog-rows">
              {blogs.map((post) => (
                <li key={post.slug}>
                  <Link className="blog-row-link" href={`/blog/${post.slug}`}>
                    <span className="blog-title">{post.title}</span>
                    <span className="blog-date">{post.date}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="section" id="work">
            <h2>Selected Work</h2>
            <ul className="blog-rows">
              {selectedWork.map((item) => (
                <li key={item.title} className="work-row">
                  <span className="blog-title">{item.title}</span>
                  <span className="blog-date">{item.meta}</span>
                </li>
              ))}
            </ul>
          </section>

          <footer className="footer">
            <div className="footer-links">
              <a
                href="https://www.srijanpokhrel.com.np"
                target="_blank"
                rel="noreferrer"
              >
                Website
              </a>
              <a
                href="https://www.linkedin.com/in/srijanpokhrel"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a href="mailto:srijan.082msise017@tcioe.edu.np">Email</a>
            </div>
            <span>Kathmandu, Nepal</span>
          </footer>
        </div>

        <aside className="artwork" aria-label="Illustration">
          <img
            src="/kathmandu-art.jpg"
            alt="Illustrated modern skyline above the Kathmandu Valley, terraced fields, and a white stupa"
          />
        </aside>
      </div>
    </main>
  );
}
