import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { ContactClient } from './contact-client';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Engineering Leadership',
  description:
    'Connect directly with Codex senior architects at our Cairo, Egypt headquarters for bespoke software, Next.js platforms, and dedicated engineering squads.',
  path: '/contact',
});

export default function ContactPage() {
  return <ContactClient />;
}
