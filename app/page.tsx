
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { blogs, notes, projects } from './data';

const selectedWorkSlugs = [
  '3d-portfolio',
  'kati-rupaya',
  'foxbeep',
  'solubility-prediction',
  'nepali-unicode-converter',
  'business-management-systems',
];

const selectedWork = selectedWorkSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is (typeof projects)[number] => Boolean(project));
const LIST_PAGE_SIZE = 6;

export default function Home() {
  const [bioMode, setBioMode] = useState<'default' | 'long'>('default');
  const [visibleNotes, setVisibleNotes] = useState(LIST_PAGE_SIZE);
  const [visibleBlogs, setVisibleBlogs] = useState(LIST_PAGE_SIZE);
  const [visibleWork, setVisibleWork] = useState(LIST_PAGE_SIZE);

  return (
    <main className="page">
      <div className="layout">
        <div className="content">
          <h1 className="handle">@srijanpokhrel</h1>
          <p className="home-specialty">
            AI/ML Engineer &amp; Software Engineer in Nepal
          </p>

          {/* Bio */}
          <section aria-label="Bio">
            <div className="bio-bar">
              <span className="bio-label">Bio</span>

              <div
                className="bio-tabs"
                role="tablist"
                aria-label="Bio length"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={bioMode === 'default'}
                  aria-controls="bio-content"
                  className={bioMode === 'default' ? 'active' : ''}
                  onClick={() => setBioMode('default')}
                >
                  Default
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={bioMode === 'long'}
                  aria-controls="bio-content"
                  className={bioMode === 'long' ? 'active' : ''}
                  onClick={() => setBioMode('long')}
                >
                  Long
                </button>
              </div>
            </div>

            <div
              className="bio-copy"
              id="bio-content"
              role="tabpanel"
            >
              {bioMode === 'default' ? (
                <>
                  <p>
                    AI/ML Engineer & Full-Stack Developer navigating the
                    AGI & RSI era. Building things that probably weren't
                    supposed to be built by one person.
                  </p>

                  <p>
                    Software, machine learning, backend systems, design,
                    video editing — I enjoy exploring it all. My usual
                    approach is simple: learn it, build it, ship it, and
                    pretend it was the plan all along.
                  </p>

                  <p>
                    Currently Software Engineer at{' '}
                    <a
                      className="inline-link"
                      href="https://foxbeep.com"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Foxbeep
                    </a>
                    , building products, automations, and occasionally
                    debugging my own confidence. Interested in AI,
                    intelligent systems, and turning ridiculous ideas
                    into actual software.
                  </p>

                  <p>
                    My only real limitation is probably the API rate
                    limit. 🚀
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Hey, I'm Srijan Pokhrel. AI/ML Engineer, Full-Stack
                    Developer, and professional enthusiast of things
                    I haven't tried yet. Currently navigating the AGI
                    & RSI era, where the possibilities are endless
                    and my browser has approximately 47 open tabs.
                  </p>

                  <p>
                    I'm pursuing an M.Sc. in Informatics and Intelligent
                    Systems Engineering at IOE Thapathali Campus,
                    Kathmandu, after completing my B.E. in Computer
                    Engineering at IOE Purwanchal Campus. Basically,
                    still collecting more ways to make computers do
                    interesting things.
                  </p>

                  <p>
                    By day, I'm the Engineer at{' '}
                    <a
                      className="inline-link"
                      href="https://foxbeep.com"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Foxbeep
                    </a>
                    , where I work on software products, AI-powered
                    solutions, backend architecture, and real-time
                    applications. My toolbox includes Next.js,
                    Node.js, PostgreSQL, Prisma, Redis, WebSockets,
                    React Native, and whatever technology the next
                    interesting problem requires.
                  </p>

                  <p>
                    I've also worked with production SQL and Python
                    at Arihant Multifibres and taught Python and C
                    at Secondary and Higher School. Apparently,
                    explaining code to humans is harder than
                    explaining it to machines.
                  </p>

                  <p>
                    Some things I've built include Kati Rupaya
                    (Nepali currency recognition using computer
                    vision), machine learning models for molecular
                    solubility prediction, a 500k+ word Romanized
                    Nepali-to-Unicode converter, and various business
                    management platforms.
                  </p>

                  <p>
                    I'm interested in AI, machine learning,
                    intelligent systems, automation, and building
                    products that solve actual problems. I also
                    enjoy exploring the creative side of technology:
                    design, video editing, and whatever else catches
                    my curiosity.
                  </p>

                  <p>
                    My philosophy? I don't need to know how to do
                    everything. I just need to be curious enough to
                    figure it out. The AGI era is going to be
                    interesting. Hopefully, my API limits survive it.
                  </p>
                </>
              )}
            </div>
          </section>

          {/* Notes */}
          <section className="section" id="notes">
            <h2>Notes</h2>

            <ul className="notes-list">
              {notes.slice(0, visibleNotes).map((note) => (
                <li key={note.slug}>
                  <Link
                    className="note-link"
                    href={`/notes/${note.slug}`}
                  >
                    {note.title}
                  </Link>
                </li>
              ))}
            </ul>
            {visibleNotes < notes.length && (
              <button
                className="load-more"
                type="button"
                onClick={() =>
                  setVisibleNotes((count) => count + LIST_PAGE_SIZE)
                }
              >
                Load more notes ↓
              </button>
            )}
          </section>

          {/* Blogs */}
          <section className="section" id="blogs">
            <h2>Blogs</h2>

            <ul className="blog-rows">
              {blogs.slice(0, visibleBlogs).map((post) => (
                <li key={post.slug}>
                  <Link
                    className="blog-row-link"
                    href={`/blog/${post.slug}`}
                  >
                    <span className="blog-title">
                      {post.title}
                    </span>

                    <span className="blog-date">
                      {post.date}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {visibleBlogs < blogs.length && (
              <button
                className="load-more"
                type="button"
                onClick={() =>
                  setVisibleBlogs((count) => count + LIST_PAGE_SIZE)
                }
              >
                Load more blogs ↓
              </button>
            )}
          </section>

          {/* Selected Work */}
          <section className="section" id="work">
            <h2>Selected Work</h2>

            <ul className="blog-rows">
              {selectedWork.slice(0, visibleWork).map((item) => (
                <li key={item.slug}>
                  <Link
                    className="work-row"
                    href={`/work/${item.slug}`}
                  >
                    <span className="blog-title">
                      {item.title}
                    </span>

                    <span className="blog-date">
                      {item.category}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {visibleWork < selectedWork.length && (
              <button
                className="load-more"
                type="button"
                onClick={() =>
                  setVisibleWork((count) => count + LIST_PAGE_SIZE)
                }
              >
                Load more work ↓
              </button>
            )}
          </section>

          {/* Footer */}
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

              <a href="mailto:srijan.082msise017@tcioe.edu.np">
                Email
              </a>

              <a
                href="https://calendly.com/srijan-082msise017-tcioe/30min"
                target="_blank"
                rel="noreferrer"
              >
                Book a call
              </a>
            </div>

            <span>Kathmandu, Nepal</span>
          </footer>
        </div>

        {/* Illustration */}
        <aside className="artwork" aria-label="Illustration">
          <div className="artwork-frame">
            <img
              src="/kathmandu-art-srijan.png"
              alt="Illustrated modern skyline above the Kathmandu Valley, terraced fields, and a white stupa"
            />
            <button
              type="button"
              className="artwork-summary-btn"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent('sita:ask', {
                    detail: { prompt: 'Summarize this image' },
                  })
                )
              }
            >
              Summarize this image ↗
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}
