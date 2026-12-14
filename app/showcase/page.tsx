import type { Metadata } from 'next';
import React from 'react';
import { ShowcaseClientLoader } from '@/components/showcase/showcase-client-loader';

export const metadata: Metadata = {
  title: '3D Architectural Fly-Over Showcase',
  description:
    'Real-time 14.5-second interactive 3D architectural presentation of the Codex digital engineering homepage.',
};

export default function ShowcasePage() {
  return <ShowcaseClientLoader />;
}
