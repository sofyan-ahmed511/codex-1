import React from 'react';
import dynamic from 'next/dynamic';
import { HeroDynamic } from '@/components/home/hero-dynamic';
import { Capabilities } from '@/components/home/capabilities';

// Code-split below-the-fold interactive sections while preserving SSR HTML for SEO
const NumbersSuccess = dynamic(() =>
  import('@/components/home/numbers-success').then((m) => m.NumbersSuccess)
);
const EffectivenessChart = dynamic(() =>
  import('@/components/home/effectiveness-chart').then((m) => m.EffectivenessChart)
);
const LuminousCoreShowcase = dynamic(() =>
  import('@/components/home/luminous-core-showcase').then((m) => m.LuminousCoreShowcase)
);
const FeaturedCarousel = dynamic(() =>
  import('@/components/home/featured-carousel').then((m) => m.FeaturedCarousel)
);
const ServicesOverview = dynamic(() =>
  import('@/components/home/services-overview').then((m) => m.ServicesOverview)
);
const AtlasSpatialArchitecture = dynamic(() =>
  import('@/components/home/atlas-spatial-architecture').then((m) => m.AtlasSpatialArchitecture)
);
const TrustedLogosMarquee = dynamic(() =>
  import('@/components/home/trusted-logos-marquee').then((m) => m.TrustedLogosMarquee)
);
const VideoTestimonialsCarousel = dynamic(() =>
  import('@/components/home/video-testimonials-carousel').then((m) => m.VideoTestimonialsCarousel)
);
const TestimonialsCarousel = dynamic(() =>
  import('@/components/home/testimonials-carousel').then((m) => m.TestimonialsCarousel)
);
const Faq = dynamic(() => import('@/components/home/faq').then((m) => m.Faq));
const CosmicCta = dynamic(() =>
  import('@/components/home/cosmic-cta').then((m) => m.CosmicCta)
);

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-x-clip">
      {/* 01. Dynamic Hero Reveal */}
      <HeroDynamic />

      {/* 02. Infinite Capability Marquee Strip */}
      <Capabilities />

      {/* 03. Core Pillars & Verified Metrics */}
      <div className="cv-section">
        <NumbersSuccess />
      </div>

      {/* 04. Stack Effectiveness Telemetry Vertical Pill Chart */}
      <div className="cv-section">
        <EffectivenessChart />
      </div>

      {/* 06. Interactive 3D Luminous Core Onboarding & Methodology */}
      <div className="cv-section">
        <LuminousCoreShowcase />
      </div>

      {/* 07. Featured Work Project Carousel */}
      <div className="cv-section">
        <FeaturedCarousel />
      </div>

      {/* 08. 07 Core Engineering Disciplines Interactive Stage */}
      <div className="cv-section">
        <ServicesOverview />
      </div>

      {/* 09. Atlas 3D Spatial Architecture Showcase */}
      <div className="cv-section">
        <AtlasSpatialArchitecture />
      </div>

      {/* 10. Trusted Enterprise Client Logos Horizontal Marquee */}
      <div className="cv-section">
        <TrustedLogosMarquee />
      </div>

      {/* 11. CEO Video Testimonials Carousel & 9:16 Player Modal */}
      <div className="cv-section">
        <VideoTestimonialsCarousel />
      </div>

      {/* 12. Client Endorsements Carousel */}
      <div className="cv-section">
        <TestimonialsCarousel />
      </div>

      {/* 12. Frequently Asked Questions Accordion */}
      <div className="cv-section">
        <Faq />
      </div>

      {/* 13. Cosmic CTA Card */}
      <div className="cv-section">
        <CosmicCta />
      </div>
    </div>
  );
}
