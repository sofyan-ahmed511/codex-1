'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useApp } from '@/lib/app-context';
import { useInView, useReducedMotion } from 'motion/react';

interface PartnerLogo {
  id: string;
  src: string;
  altEn: string;
  altAr: string;
  width: number;
  height: number;
}

const PARTNER_LOGOS: PartnerLogo[] = [
  {
    id: 'quantum',
    src: '/assets/images/logos/quantum.png',
    altEn: 'Quantum Capital Group',
    altAr: 'مجموعة كوانتوم كابيتال',
    width: 355,
    height: 89,
  },
  {
    id: 'tunworks',
    src: '/assets/images/logos/tunworks.png',
    altEn: 'Tun Works Engineering',
    altAr: 'تون وركس للإنشاءات',
    width: 381,
    height: 66,
  },
  {
    id: 'tio',
    src: '/assets/images/logos/tio.png',
    altEn: 'TiO Design Studio',
    altAr: 'تي أو ديزاين للتصميم',
    width: 369,
    height: 63,
  },
  {
    id: 'archipelago',
    src: '/assets/images/logos/archipelago.png',
    altEn: 'Archipelago Retail Group',
    altAr: 'مجموعة أرخبيل للتجارة',
    width: 442,
    height: 73,
  },
  {
    id: 'nexapay',
    src: '/assets/images/logos/nexapay.png',
    altEn: 'NexaPay Financial',
    altAr: 'نيكسا باي للخدمات المالية',
    width: 293,
    height: 87,
  },
  {
    id: 'aether',
    src: '/assets/images/logos/aether.png',
    altEn: 'Aether AI Systems',
    altAr: 'إيثر للأنظمة الذكية',
    width: 315,
    height: 101,
  },
  {
    id: 'kayan',
    src: '/assets/images/logos/kayan.png',
    altEn: 'Kayan Smart Mobility',
    altAr: 'كيان للنقل الذكي',
    width: 270,
    height: 81,
  },
  {
    id: 'vanguard',
    src: '/assets/images/logos/vanguard.png',
    altEn: 'Vanguard Commerce',
    altAr: 'فانجارد للتجارة',
    width: 378,
    height: 76,
  },
  {
    id: 'velocity',
    src: '/assets/images/logos/velocity.png',
    altEn: 'Velocity Ventures',
    altAr: 'فلوستي فنتشرز',
    width: 319,
    height: 41,
  },
  {
    id: 'apex',
    src: '/assets/images/logos/apex.png',
    altEn: 'Apex Cloud Security',
    altAr: 'أبيكس كلاود',
    width: 400,
    height: 94,
  },
];

export function TrustedLogosMarquee() {
  const { t } = useApp();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.05 });
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    const syncVisibility = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, []);

  const isPaused = prefersReducedMotion || !isInView || !isTabVisible;

  return (
    <section
      ref={sectionRef}
      id="trusted-partners"
      aria-label={t('Companies That Trusted Codex', 'شركات ومؤسسات طموحة وثقت في خبرات Codex')}
      className="relative w-full py-14 sm:py-20 lg:py-24 border-y border-[#D8E6FA] bg-white/95 text-[#08090D] overflow-hidden select-none"
    >
      <div className="w-full max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 mb-10 sm:mb-14 text-center">
        <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-black text-[#08090D] tracking-tight leading-[1.16]">
          {t('Ambitious Enterprises That Trusted', 'شركات ومؤسسات طموحة وثقت في')}{' '}
          <span className="text-[#3563FF]">{t('Codex Expertise', 'خبرات Codex')}</span>
        </h2>
      </div>

      {/* Pure cropped logo images gliding continuously across full width */}
      <div className="relative w-full flex overflow-x-hidden py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-white to-transparent"
        />

        <div
          className={`animate-marquee motion-reduce:animate-none flex items-center shrink-0 ${
            isPaused ? 'animate-marquee-paused' : 'will-change-transform'
          }`}
        >
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex items-center gap-14 sm:gap-20 lg:gap-24 pe-14 sm:pe-20 lg:pe-24 shrink-0"
            >
              {PARTNER_LOGOS.map((logo) => (
                <div
                  key={`${logo.id}-${dup}`}
                  className="shrink-0 flex items-center justify-center opacity-85 hover:opacity-100 transition-[opacity,transform] duration-200 hover:scale-105 cursor-default"
                >
                  <Image
                    src={logo.src}
                    alt={t(logo.altEn, logo.altAr)}
                    width={logo.width}
                    height={logo.height}
                    sizes="(max-width: 640px) 150px, 210px"
                    className="h-11 sm:h-14 lg:h-16 w-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
