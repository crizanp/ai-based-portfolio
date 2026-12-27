import type { Metadata } from 'next';
import GrokChat from './components/GrokChat';
import SiteControls from './components/SiteControls';
import './globals.css';

export const metadata: Metadata = {
  title: 'Srijan Pokhrel',
  description:
    'Engineer and builder from Nepal. Notes, projects, and experiments by Srijan Pokhrel.',
  metadataBase: new URL('https://srijanpokhrel.com.np'),
  openGraph: {
    title: 'Srijan Pokhrel',
    description:
      'Engineer and builder from Nepal. Notes, projects, and experiments by Srijan Pokhrel.',
    type: 'website',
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
