import type { Metadata } from 'next';
import GrokChat from './components/GrokChat';
import SiteControls from './components/SiteControls';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Srijan Pokhrel | AI/ML Engineer & Software Engineer in Nepal',
    template: '%s | Srijan Pokhrel',
  },
  description:
    'Srijan Pokhrel is an AI/ML Engineer and Software Engineer in Kathmandu, Nepal. Explore his work in machine learning, computer vision, NLP, AI automation, and full-stack software engineering.',
  metadataBase: new URL('https://srijanpokhrel.com.np'),
  alternates: {
    canonical: '/',
  },
  applicationName: 'Srijan Pokhrel Portfolio',
  authors: [
    {
      name: 'Srijan Pokhrel',
      url: 'https://srijanpokhrel.com.np',
    },
  ],
  creator: 'Srijan Pokhrel',
  publisher: 'Srijan Pokhrel',
  keywords: [
    'AI/ML Engineer in Nepal',
    'AI Engineer Nepal',
    'Machine Learning Engineer Nepal',
    'Software Engineer Nepal',
    'Software Developer Kathmandu',
    'Artificial Intelligence Nepal',
    'Machine Learning',
    'Computer Vision',
    'Natural Language Processing',
    'AI automation',
    'Full-stack software engineering',
    'Python developer Nepal',
    'Srijan Pokhrel',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Srijan Pokhrel',
    locale: 'en_NP',
    title: 'Srijan Pokhrel | AI/ML Engineer & Software Engineer in Nepal',
    description:
      'AI/ML Engineer and Software Engineer in Kathmandu, Nepal, building practical machine learning, AI automation, and full-stack software.',
    images: [
      {
        url: '/kathmandu-art-srijan.png',
        alt: 'Kathmandu Valley artwork by Srijan Pokhrel',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/kathmandu-art-srijan.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" data-view="desktop" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,700;1,6..72,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Person',
                  name: 'Srijan Pokhrel',
                  url: 'https://srijanpokhrel.com.np',
                  jobTitle: ['AI/ML Engineer', 'Software Engineer'],
                  description:
                    'AI/ML Engineer and Software Engineer based in Kathmandu, Nepal, working in machine learning, computer vision, natural language processing, AI automation, and full-stack software engineering.',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Kathmandu',
                    addressCountry: 'NP',
                  },
                  sameAs: [
                    'https://www.linkedin.com/in/srijanpokhrel',
                    'https://github.com/crizanp',
                  ],
                  knowsAbout: [
                    'Artificial intelligence',
                    'Machine learning',
                    'Computer vision',
                    'Natural language processing',
                    'AI automation',
                    'Full-stack software engineering',
                    'Python',
                    'TypeScript',
                    'Next.js',
                    'Node.js',
                  ],
                },
                {
                  '@type': 'WebSite',
                  name: 'Srijan Pokhrel',
                  url: 'https://srijanpokhrel.com.np',
                  inLanguage: 'en',
                },
              ],
            }).replace(/</g, '\\u003c'),
          }}
        />
        <SiteControls />
        <div className="viewport-shell">
          <div className="viewport-frame">
            <div className="iphone-island" aria-hidden="true">
              <span className="iphone-camera" />
            </div>
            <div className="viewport-scroll">{children}</div>
            <div className="iphone-home-bar" aria-hidden="true" />
            <GrokChat />
          </div>
        </div>
      </body>
    </html>
  );
}
