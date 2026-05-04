import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Zakaria Oualmam — Technical Team Lead & Mobile Developer',
  description:
    'A cinematic 3D digital universe showcasing the work of Zakaria Oualmam — Technical Team Lead, Mobile & Full-Stack Developer.',
  keywords: ['Flutter', 'Kotlin', 'Mobile Developer', 'Team Lead', 'Full Stack', 'Zakaria Oualmam'],
  openGraph: {
    title: 'Zakaria Oualmam — Portfolio',
    description: 'Enter the digital universe.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Fira+Code:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning className="bg-[#050505] text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
