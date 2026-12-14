import type { Metadata } from 'next';
import {
  Mogra,
  Pacifico,
  Plus_Jakarta_Sans,
  Alexandria,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/lib/app-context';
import { IntroExperience } from '@/components/intro/intro-experience';
import { MegaNavbar } from '@/components/layout/mega-navbar';
import { Footer } from '@/components/layout/footer';
import { FloatingActions } from '@/components/ui/floating-actions';

const mogra = Mogra({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  variable: '--font-mogra',
  display: 'swap',
});

const pacifico = Pacifico({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  variable: '--font-pacifico',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const alexandria = Alexandria({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-alexandria',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

const baseUrl = process.env.APP_URL || 'https://codex.digital';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Codex — Build · Innovate · Grow | Elite Digital Engineering',
    template: '%s | Codex Digital',
  },
  description:
    'Codex engineers high-performance digital experiences, bespoke web applications, mobile apps, and offshore dedicated engineering squads for modern enterprises worldwide.',
  alternates: {
    canonical: '/',
  },
  keywords: [
    'Software Development Agency',
    'Custom Web Design',
    'Mobile Apps iOS Android',
    'Offshore Developers Egypt',
    'AI Systems & Automation',
    'E-Commerce Platforms',
    'Codex Digital Studio',
  ],
  authors: [{ name: 'Codex Digital' }],
  creator: 'Codex Digital',
  publisher: 'Codex Digital',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Codex — Build · Innovate · Grow | Elite Digital Engineering',
    description:
      'Codex engineers high-performance digital experiences, bespoke web applications, mobile apps, and offshore engineering teams.',
    type: 'website',
    url: '/',
    locale: 'en_US',
    siteName: 'Codex Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Codex — Build · Innovate · Grow | Elite Digital Engineering',
    description:
      'Codex engineers high-performance digital experiences, bespoke web applications, and conversion-focused architectures.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Codex Digital',
  description:
    'Elite software engineering studio and offshore development teams. Designing websites, iOS & Android apps, and custom enterprise architectures.',
  url: baseUrl,
  telephone: '+201080182554',
  priceRange: '$$$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'District 5 Business Campus, New Cairo',
    addressLocality: 'Cairo',
    postalCode: '11835',
    addressCountry: 'EG',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 30.0074,
    longitude: 31.4913,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '08:00',
    closes: '20:00',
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
      className={`light ${mogra.variable} ${pacifico.variable} ${jakarta.variable} ${alexandria.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(window.location.pathname==='/'&&!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)){document.documentElement.setAttribute('data-intro','pending');setTimeout(function(){document.documentElement.removeAttribute('data-intro');},4200);}}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="min-h-screen flex flex-col antialiased selection:bg-[#0066FF] selection:text-white"
        suppressHydrationWarning
      >
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 pointer-events-none [transform:translateZ(0)]"
          style={{
            background:
              'radial-gradient(ellipse 85% 55% at 88% 8%, rgba(186, 220, 255, 0.45) 0%, transparent 65%), radial-gradient(ellipse 70% 50% at 15% 85%, rgba(207, 229, 255, 0.45) 0%, transparent 70%), linear-gradient(135deg, #F8FBFF 0%, #EFF6FF 48%, #E5F0FE 100%)',
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#0066FF] focus:text-white focus:font-bold focus:text-sm focus:shadow-xl"
        >
          Skip to main content
        </a>
        <AppProvider>
          <IntroExperience />
          <MegaNavbar />
          <main id="main-content" className="flex-1 relative">
            {children}
          </main>
          <Footer />
          <FloatingActions />
        </AppProvider>
      </body>
    </html>
  );
}
