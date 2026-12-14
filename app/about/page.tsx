import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { AboutClient } from './about-client';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Codex — Engineering Studio & Philosophy',
  description:
    'Founded in 2004, Codex builds high-performance Next.js platforms, mobile products, and dedicated engineering teams from our Cairo, Egypt headquarters.',
  path: '/about',
});

export default function AboutPage() {
  return <AboutClient />;
}
