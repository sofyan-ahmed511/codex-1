'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { useIntroPhase } from '@/lib/intro-store';
import { CodexMark } from '@/components/ui/codex-mark';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Compass,
  MessageCircle,
  PhoneCall,
} from 'lucide-react';

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export function HeroDynamic() {
  const { t, isRtl } = useApp();
  const introPhase = useIntroPhase();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const carouselRef = useRef<HTMLDivElement>(null);
  const isCarouselInView = useInView(carouselRef, { amount: 0.02 });
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    const syncVisibility = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, []);

  const isBackgroundVisible = shouldReduceMotion || introPhase !== 'active';
  const isHeroVisible =
    shouldReduceMotion || introPhase === 'hero-reveal' || introPhase === 'complete';
  const shouldAnimateCarousel =
    !shouldReduceMotion && isHeroVisible && isCarouselInView && isTabVisible;

  const dynamicWordsEn = ['Ideas', 'Vision', 'Brands', 'Growth', 'Impact'];
  const dynamicWordsAr = ['أفكارك', 'رؤيتك', 'علامتك', 'طموحك', 'نموك'];

  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || !isHeroVisible || !isCarouselInView || !isTabVisible) return;
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % dynamicWordsEn.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [dynamicWordsEn.length, shouldReduceMotion, isHeroVisible, isCarouselInView, isTabVisible]);

  const currentWord = isRtl ? dynamicWordsAr[wordIndex] : dynamicWordsEn[wordIndex];

  const quickActionTracks = [
    {
      href: 'https://wa.me/201080182554',
      external: true,
      icon: MessageCircle,
      en: 'WhatsApp Us',
      ar: 'كلمنا واتساب',
    },
    {
      href: '/contact',
      external: false,
      icon: PhoneCall,
      en: 'Free Consultation',
      ar: 'اطلب استشارة مجانية',
    },
    {
      href: '/about',
      external: false,
      icon: Compass,
      en: 'Discover Codex',
      ar: 'اتعرف على كودكس',
    },
  ];

  const column1Projects = [
    {
      titleEn: 'Apex Dynamics — Hypercar Studio',
      titleAr: 'أبيكس ديناميكس — استوديو المركبات',
      categoryEn: 'Automotive & 3D WebGL',
      categoryAr: 'محاكاة سيارات وتطوير ثلاثي الأبعاد',
      tag: '60 FPS 3D',
      image: '/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM_9b64477c.jpeg',
      url: '/work/apex-automotive-hypercar',
    },
    {
      titleEn: 'Aura Living — Luxury Hospitality',
      titleAr: 'أورا — أناقة فندقية تليق بضيوفك',
      categoryEn: 'Direct Booking Engine',
      categoryAr: 'محرك حجز وضيافة فاخرة',
      tag: '0.28s LCP',
      image: '/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM__1__40339435.jpeg',
      url: '/work/aura-hospitality-suites',
    },
    {
      titleEn: 'Al-Ameed — Artisan Tea & Herbal Living',
      titleAr: 'شاي وأعشاب لكل أوقاتك — العميد',
      categoryEn: 'E-Commerce Storefront',
      categoryAr: 'متجر تجارة إلكترونية متقدم',
      tag: 'Global Checkout',
      image: '/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM__2__21b5e997.jpeg',
      url: '/work/al-ameed-tea-commerce',
    },
    {
      titleEn: 'Vanguard — Institutional Wealth',
      titleAr: 'فانجارد — المنصة المالية المؤسسية',
      categoryEn: 'Fintech & Real-time Telemetry',
      categoryAr: 'إدارة أصول وبث أسعار لحظي',
      tag: 'Sub-50ms Sync',
      image: '/assets/images/project_fintech_portal_1793388646235.jpg',
      url: '/work/vanguard-fintech-portal',
    },
    {
      titleEn: 'Archipelago — Architecture & Living',
      titleAr: 'أرخبيل — متجر الأثاث المعماري',
      categoryEn: 'Headless Luxury Commerce',
      categoryAr: 'تجارة إلكترونية معمارية فاخرة',
      tag: 'Shopify GraphQL',
      image: '/assets/images/project_ecommerce_luxury_1793388646017.jpg',
      url: '/work/archipelago-luxury-commerce',
    },
  ];

  const column2Projects = [
    {
      titleEn: 'Make Sense & Stand Out',
      titleAr: 'استوديو الهوية البصرية والعلامات',
      categoryEn: 'Brand Strategy & Digital Voice',
      categoryAr: 'هوية رقمية واستراتيجية بصرية',
      tag: 'Creative Agency',
      image: '/assets/aistudio/WhatsApp_Image_2026-10-28_at_12.21.23_PM_b1fe8c49.jpeg',
      url: '/work',
    },
    {
      titleEn: 'Nomad — Ancient Wonders & Marvels',
      titleAr: 'نوماد — عجائب أثرية وسياحة معاصرة',
      categoryEn: 'Travel Booking Platform',
      categoryAr: 'منصة استكشاف وسياحة عالمية',
      tag: 'Multi-Currency',
      image: '/assets/aistudio/WhatsApp_Image_2026-04-29_at_11.12.04_PM__3___1__94df1c69.jpeg',
      url: '/work',
    },
    {
      titleEn: 'Habayeb — Gourmet Kitchen Delivery',
      titleAr: 'حبايب — أشهى الأكل لحد باب بيتك',
      categoryEn: 'Food Delivery & Ordering App',
      categoryAr: 'تطبيق طلب وتوصيل أطعمة فوري',
      tag: 'Live Order GPS',
      image: '/assets/aistudio/WhatsApp_Image_2026-04-29_at_11.12.08_PM__2__e6d9a2fc.jpeg',
      url: '/work',
    },
    {
      titleEn: 'Aether Systems — AI Distributed Console',
      titleAr: 'أنظمة إيثر — بنية تحتية سحابية ذكية',
      categoryEn: 'Enterprise Cloud Intelligence',
      categoryAr: 'إدارة عقد الذكاء الاصطناعي',
      tag: '99.99% Uptime',
      image: '/assets/images/project_ai_platform_1793388647406.jpg',
      url: '/work/aether-ai-systems-platform',
    },
    {
      titleEn: 'Kinetic Studio — Digital Craft Practice',
      titleAr: 'استوديو كاينتيك — الهندسة البرمجية',
      categoryEn: 'Workstation Environment',
      categoryAr: 'مقر العمل والتطوير الهندسي',
      tag: 'Pure Code',
      image: '/assets/images/agency_studio_space_1793388647334.jpg',
      url: '/about',
    },
  ];

  return (
    <section
      id="hero-section"
      className="relative w-full min-h-[100dvh] overflow-x-clip bg-[linear-gradient(170deg,#F9FBFF_0%,#EEF4FF_52%,#E3EEFE_100%)] text-[#08090D] flex flex-col justify-between"
    >
      {/* STAGE 01 — Background Activation (Composited Lighting & Technical Grid) */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.015 }}
        animate={isBackgroundVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.015 }}
        transition={{ duration: 0.44, ease: EASE_CURVE }}
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 56% 50% at 16% 24%, rgba(255, 255, 255, 0.94) 0%, transparent 72%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 58% at 77% 48%, rgba(53, 99, 255, 0.14) 0%, rgba(53, 99, 255, 0.04) 54%, transparent 78%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 30% 24% at 62% 86%, rgba(14, 165, 233, 0.07) 0%, transparent 72%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-75"
          style={{
            backgroundSize: '44px 44px',
            backgroundImage:
              'linear-gradient(to right, rgba(53, 99, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(53, 99, 255, 0.05) 1px, transparent 1px)',
            maskImage:
              'radial-gradient(ellipse 80% 72% at 58% 44%, black 28%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 72% at 58% 44%, black 28%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Main Hero Full-Width Content Container */}
      <div className="relative z-10 w-full max-w-none mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-24 sm:pt-28 lg:pt-28 pb-10 sm:pb-12 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-10 xl:gap-14 2xl:gap-20 items-center">
          {/* EDITORIAL & ACTION COLUMN (Right side in RTL Arabic, Left side in LTR English) */}
          <div className="lg:col-span-6 min-w-0 flex flex-col items-start text-start relative z-20">
            {/* Architectural Signature Hairline (Zero static pill boxes) */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.38, delay: 0.08, ease: EASE_CURVE }}
              className="mb-5 sm:mb-6 flex items-center gap-3"
            >
              <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                <CodexMark className="w-full h-full" />
              </div>
              <span className="h-[1px] w-7 bg-gradient-to-r from-[#3563FF] to-[#0EA5E9]" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#3563FF]">
                {t('Cairo HQ · Global Engineering Studio', 'المقر الرئيسي القاهرة · استوديو هندسي عالمي')}
              </span>
            </motion.div>

            {/* STAGE 02 — High-Contrast Typographic Headline */}
            <h1 className="font-special w-full max-w-full text-[clamp(2rem,6.8vw,2.85rem)] sm:text-[clamp(2.55rem,4.9vw,3.35rem)] lg:text-[clamp(2.5rem,3.45vw,3.65rem)] xl:text-[clamp(2.85rem,3.7vw,4.15rem)] tracking-[0.01em] leading-[1.12] text-[#08090D] [text-wrap:balance]">
              {isRtl ? (
                <>
                  {/* Line 1 */}
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={shouldReduceMotion ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      animate={isHeroVisible ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      transition={{ duration: 0.45, delay: 0.14, ease: EASE_CURVE }}
                      className="inline-flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3.5"
                    >
                      <span className="text-[#08090D]">نحوّل</span>
                      <span className="relative inline-flex items-baseline px-1">
                        <span className="relative z-10 inline-flex items-center overflow-hidden h-[1.24em] align-baseline">
                          <AnimatePresence mode="popLayout">
                            <motion.span
                              key={currentWord}
                              initial={
                                shouldReduceMotion
                                  ? { opacity: 0 }
                                  : { y: '105%', opacity: 0 }
                              }
                              animate={{ y: '0%', opacity: 1 }}
                              exit={
                                shouldReduceMotion
                                  ? { opacity: 0 }
                                  : { y: '-105%', opacity: 0 }
                              }
                              transition={{
                                duration: 0.44,
                                ease: EASE_CURVE,
                              }}
                              className="inline-block whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-[#3563FF] via-[#2563EB] to-[#0EA5E9] origin-center pe-1"
                            >
                              {currentWord}
                            </motion.span>
                          </AnimatePresence>
                        </span>
                      </span>
                    </motion.span>
                  </span>

                  {/* Line 2 */}
                  <span className="block overflow-hidden mt-1.5">
                    <motion.span
                      initial={shouldReduceMotion ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      animate={isHeroVisible ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      transition={{ duration: 0.45, delay: 0.26, ease: EASE_CURVE }}
                      className="block text-[#08090D]"
                    >
                      إلى منصات رقمية
                    </motion.span>
                  </span>

                  {/* Line 3 */}
                  <span className="block overflow-hidden mt-1.5">
                    <motion.span
                      initial={shouldReduceMotion ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      animate={isHeroVisible ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      transition={{ duration: 0.45, delay: 0.38, ease: EASE_CURVE }}
                      className="block text-[#08090D]"
                    >
                      تفرض{' '}
                      <span className="text-[#3563FF] underline decoration-[#38BDF8]/65 decoration-4 underline-offset-8">
                        حضورها
                      </span>
                      <span className="text-[#3563FF]">.</span>
                    </motion.span>
                  </span>
                </>
              ) : (
                <>
                  {/* Line 1 */}
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={shouldReduceMotion ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      animate={isHeroVisible ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      transition={{ duration: 0.45, delay: 0.14, ease: EASE_CURVE }}
                      className="inline-flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3.5"
                    >
                      <span className="text-[#08090D]">We Engineer</span>
                      <span className="relative inline-flex items-baseline px-1">
                        <span className="relative z-10 inline-flex items-center overflow-hidden h-[1.24em] align-baseline">
                          <AnimatePresence mode="popLayout">
                            <motion.span
                              key={currentWord}
                              initial={
                                shouldReduceMotion
                                  ? { opacity: 0 }
                                  : { y: '105%', opacity: 0 }
                              }
                              animate={{ y: '0%', opacity: 1 }}
                              exit={
                                shouldReduceMotion
                                  ? { opacity: 0 }
                                  : { y: '-105%', opacity: 0 }
                              }
                              transition={{
                                duration: 0.44,
                                ease: EASE_CURVE,
                              }}
                              className="inline-block whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-[#3563FF] via-[#2563EB] to-[#0EA5E9] origin-center pe-1"
                            >
                              {currentWord}
                            </motion.span>
                          </AnimatePresence>
                        </span>
                      </span>
                    </motion.span>
                  </span>

                  {/* Line 2 */}
                  <span className="block overflow-hidden mt-1.5">
                    <motion.span
                      initial={shouldReduceMotion ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      animate={isHeroVisible ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      transition={{ duration: 0.45, delay: 0.26, ease: EASE_CURVE }}
                      className="block text-[#08090D]"
                    >
                      Into High-Velocity
                    </motion.span>
                  </span>

                  {/* Line 3 */}
                  <span className="block overflow-hidden mt-1.5">
                    <motion.span
                      initial={shouldReduceMotion ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      animate={isHeroVisible ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      transition={{ duration: 0.45, delay: 0.38, ease: EASE_CURVE }}
                      className="block text-[#08090D]"
                    >
                      Digital{' '}
                      <span className="text-[#3563FF] underline decoration-[#38BDF8]/65 decoration-4 underline-offset-8">
                        Systems
                      </span>
                      <span className="text-[#3563FF]">.</span>
                    </motion.span>
                  </span>
                </>
              )}
            </h1>

            {/* STAGE 04 — Focused Value Proposition */}
            <motion.p
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.4, delay: 0.52, ease: EASE_CURVE }}
              className="mt-5 sm:mt-6 text-sm sm:text-base lg:text-[17px] text-slate-600 max-w-xl font-normal leading-relaxed text-balance"
            >
              {t(
                'Bespoke Next.js platforms, native mobile apps, and AI workflows engineered for sub-second speed, search authority, and measurable conversion growth.',
                'نصمّم ونبرمج منصات الويب السريعة، تطبيقات الهواتف، وأنظمة الذكاء الاصطناعي بمعايير أداء فائقة تُضاعف ثقة عملائك ومبيعاتك من اليوم الأول.'
              )}
            </motion.p>

            {/* STAGE 05 — Command CTA Deck */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.42, delay: 0.64, ease: EASE_CURVE }}
              className="mt-7 sm:mt-8 w-full flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <Link
                href="/get-started"
                className="btn-codex-primary group inline-flex items-center gap-3 min-h-[54px] ps-6 pe-3 py-2.5 rounded-2xl font-bold text-sm sm:text-base text-white bg-gradient-to-r from-[#3563FF] to-[#1D4ED8] shadow-[0_14px_34px_rgba(53,99,255,0.3)]"
              >
                <span>{t('Start Your Project', 'ابدأ مشروعك الآن')}</span>
                <span className="w-9 h-9 rounded-xl bg-white/16 border border-white/25 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                </span>
              </Link>

              <Link
                href="/work"
                className="btn-codex-outline group inline-flex items-center gap-3 min-h-[54px] px-6 py-2.5 rounded-2xl font-bold text-sm sm:text-base text-[#08090D] border border-[#C6DAFA] bg-white shadow-[0_8px_24px_rgba(8,9,13,0.05)]"
              >
                <span>{t('Explore Selected Work', 'استعرض سابقة الأعمال')}</span>
                <ArrowUpRight className="w-4 h-4 text-[#3563FF] group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" />
              </Link>
            </motion.div>

            {/* Direct Action Buttons Bar */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.4, delay: 0.76, ease: EASE_CURVE }}
              className="mt-7 w-full max-w-xl grid grid-cols-1 sm:grid-cols-3 gap-2.5"
            >
              {quickActionTracks.map((track) => {
                const Icon = track.icon;
                const sharedClass =
                  'btn-codex-outline group flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/90 border border-[#D8E6FA] shadow-[0_4px_14px_rgba(53,99,255,0.04)] cursor-pointer';
                if (track.external) {
                  return (
                    <a
                      key={track.href}
                      href={track.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={sharedClass}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Icon className="w-3.5 h-3.5 text-[#3563FF] group-hover:text-white shrink-0 transition-colors" />
                        <span className="text-xs font-bold text-[#08090D] group-hover:text-white truncate transition-colors">
                          {t(track.en, track.ar)}
                        </span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" />
                    </a>
                  );
                }
                return (
                  <Link key={track.href} href={track.href} className={sharedClass}>
                    <span className="flex items-center gap-2 min-w-0">
                      <Icon className="w-3.5 h-3.5 text-[#3563FF] group-hover:text-white shrink-0 transition-colors" />
                      <span className="text-xs font-bold text-[#08090D] group-hover:text-white truncate transition-colors">
                        {t(track.en, track.ar)}
                      </span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" />
                  </Link>
                );
              })}
            </motion.div>

            {/* Architectural Proof & Velocity Strip */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.38, delay: 0.88, ease: EASE_CURVE }}
              className="mt-7 sm:mt-9 pt-5 border-t border-[#D2E2FA] w-full max-w-xl grid grid-cols-3 gap-4 sm:gap-6"
            >
              <div className="group text-start">
                <div className="font-mono text-xl sm:text-2xl font-black text-[#08090D] tabular-nums group-hover:text-[#3563FF] transition-colors">
                  200+
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-slate-500 mt-0.5">
                  {t('Systems Shipped', 'مشروعاً منجزاً')}
                </div>
              </div>

              <div className="group text-start border-s border-[#D2E2FA] ps-4 sm:ps-6">
                <div className="font-mono text-xl sm:text-2xl font-black text-[#3563FF] tabular-nums">
                  99.8%
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-slate-500 mt-0.5">
                  {t('Client Retention', 'ثقة واستمرار العملاء')}
                </div>
              </div>

              <div className="group text-start border-s border-[#D2E2FA] ps-4 sm:ps-6">
                <div className="font-mono text-xl sm:text-2xl font-black text-[#08090D] tabular-nums flex items-center gap-1.5">
                  <span>0.32s</span>
                  <Cloud className="w-3.5 h-3.5 text-[#0EA5E9] hidden sm:inline" />
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-slate-500 mt-0.5">
                  {t('Edge Response', 'سرعة الاستجابة')}
                </div>
              </div>
            </motion.div>
          </div>

          {/* STAGE 06 — Portfolio Showcase Columns (Single-Layer Entrance + GPU Pause When Offscreen) */}
          <div
            ref={carouselRef}
            className="lg:col-span-6 min-w-0 w-full relative z-10 h-[430px] sm:h-[520px] lg:h-[600px] xl:h-[660px] overflow-hidden rounded-3xl [contain:layout_style_paint]"
            style={{
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
            }}
          >
            <div className="w-full h-full grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5 px-0.5 sm:px-1">
              {/* COLUMN 1 */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                transition={{ duration: 0.55, delay: 0.56, ease: EASE_CURVE }}
                className="relative h-full overflow-hidden"
              >
                <div
                  className={`flex flex-col gap-3.5 sm:gap-5 ${
                    shouldReduceMotion
                      ? ''
                      : `animate-hero-up ${shouldAnimateCarousel ? 'will-change-transform' : 'animate-marquee-paused'}`
                  }`}
                >
                  {[...column1Projects, ...column1Projects].map((proj, idx) => (
                    <div
                      key={`col1-${idx}`}
                      className="group relative block rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-[#DCE8FA] shadow-[0_10px_28px_rgba(8,9,13,0.06)] hover:border-[#3563FF]/55 hover:shadow-[0_16px_38px_rgba(53,99,255,0.14)] transition-[border-color,box-shadow] duration-250 select-none cursor-default"
                    >
                      <div className="px-3 py-2 bg-[#F7FAFF] border-b border-[#E5EFFC] flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#3563FF]" />
                          <span className="w-2 h-2 rounded-full bg-[#0EA5E9]" />
                          <span className="w-2 h-2 rounded-full bg-slate-300" />
                        </div>
                        <span className="text-[9px] font-mono font-medium text-slate-500 truncate max-w-[100px]">
                          {proj.tag}
                        </span>
                      </div>

                      <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#EFF6FF]">
                        <Image
                          src={proj.image}
                          alt={t(proj.titleEn, proj.titleAr)}
                          fill
                          priority={idx === 0}
                          sizes="(max-width: 768px) 46vw, 24vw"
                          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>

                      <div className="p-3 sm:p-3.5 bg-white">
                        <p className="font-heading text-xs sm:text-sm text-[#08090D] truncate">
                          {t(proj.titleEn, proj.titleAr)}
                        </p>
                        <p className="text-[10px] sm:text-[11px] text-[#3563FF] font-medium mt-0.5 truncate">
                          {t(proj.categoryEn, proj.categoryAr)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* COLUMN 2 */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 }}
                animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 }}
                transition={{ duration: 0.55, delay: 0.64, ease: EASE_CURVE }}
                className="relative h-full overflow-hidden"
              >
                <div
                  className={`flex flex-col gap-3.5 sm:gap-5 ${
                    shouldReduceMotion
                      ? ''
                      : `animate-hero-down ${shouldAnimateCarousel ? 'will-change-transform' : 'animate-marquee-paused'}`
                  }`}
                >
                  {[...column2Projects, ...column2Projects].map((proj, idx) => (
                    <div
                      key={`col2-${idx}`}
                      className="group relative block rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-[#DCE8FA] shadow-[0_10px_28px_rgba(8,9,13,0.06)] hover:border-[#3563FF]/55 hover:shadow-[0_16px_38px_rgba(53,99,255,0.14)] transition-[border-color,box-shadow] duration-250 select-none cursor-default"
                    >
                      <div className="px-3 py-2 bg-[#F7FAFF] border-b border-[#E5EFFC] flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#3563FF]" />
                          <span className="w-2 h-2 rounded-full bg-[#0EA5E9]" />
                          <span className="w-2 h-2 rounded-full bg-slate-300" />
                        </div>
                        <span className="text-[9px] font-mono font-medium text-slate-500 truncate max-w-[100px]">
                          {proj.tag}
                        </span>
                      </div>

                      <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#EFF6FF]">
                        <Image
                          src={proj.image}
                          alt={t(proj.titleEn, proj.titleAr)}
                          fill
                          priority={idx === 0}
                          sizes="(max-width: 768px) 46vw, 24vw"
                          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>

                      <div className="p-3 sm:p-3.5 bg-white">
                        <p className="font-heading text-xs sm:text-sm text-[#08090D] truncate">
                          {t(proj.titleEn, proj.titleAr)}
                        </p>
                        <p className="text-[10px] sm:text-[11px] text-[#3563FF] font-medium mt-0.5 truncate">
                          {t(proj.categoryEn, proj.categoryAr)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
