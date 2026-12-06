import type { Metadata, Viewport } from 'next';
import {
  Bricolage_Grotesque,
  Plus_Jakarta_Sans,
  IBM_Plex_Mono,
} from 'next/font/google';
import './globals.css';
import VisualEditsRuntime from '@/components/VisualEditsRuntime';

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['600', '700', '800'],
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '600'],
  display: 'swap',
});

function resolveMetadataBase(): URL | undefined {
  const raw = process.env.APP_URL?.trim();
  if (!raw || raw === 'MY_APP_URL') return undefined;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed;
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#172554',
};

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: 'Dhruv Gupta — Full-Stack Developer & Product Studio Portfolio',
  description:
    'Portfolio of Dhruv Gupta — Full-Stack Web Developer building production Next.js & TypeScript web apps, interactive UI/UX studios, and custom client builds with live project tracking.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Dhruv Gupta — Full-Stack Developer & Product Studio Portfolio',
    description:
      'Explore shipped Web Apps & SaaS builds, Interactive UI/UX Design Systems, and Client Engineering Services by Dhruv Gupta.',
    siteName: 'Dhruv Gupta Portfolio',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dhruv Gupta — Full-Stack Developer & Product Studio Portfolio',
    description:
      'Explore shipped Web Apps & SaaS builds, Interactive UI/UX Design Systems, and Client Engineering Services by Dhruv Gupta.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${plusJakartaSans.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#F7F5EE] text-[#111827] font-sans antialiased selection:bg-[#D9F238] selection:text-[#111827]"
      >
        {children}
        <VisualEditsRuntime />
      </body>
    </html>
  );
}
