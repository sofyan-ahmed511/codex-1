'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from 'motion/react';
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
  Plus,
  X,
} from 'lucide-react';

interface FounderProfile {
  id: string;
  nameEn: string;
  nameAr: string;
  roleCode: string;
  roleEn: string;
  roleAr: string;
  portrait: string;
  whatsappUrl: string;
  portfolioUrl: string;
  linkedinUrl: string;
  facebookUrl: string;
  instagramUrl: string;
}

const FOUNDERS: FounderProfile[] = [
  {
    id: 'sofyan-ahmed',
    nameEn: 'Sofyan Ahmed',
    nameAr: 'سفيان أحمد',
    roleCode: 'CEO',
    roleEn: 'Founder & CEO',
    roleAr: 'المؤسس · CEO',
    portrait: '/assets/images/founder_sofyan_portrait_1797260401821.jpg',
    whatsappUrl: 'https://wa.me/201080182554',
    portfolioUrl: '/work',
    linkedinUrl: 'https://linkedin.com',
    facebookUrl: 'https://facebook.com',
    instagramUrl: 'https://instagram.com',
  },
  {
    id: 'kareem-nabil',
    nameEn: 'Kareem Nabil',
    nameAr: 'كريم نبيل',
    roleCode: 'CTO',
    roleEn: 'Co-Founder · CTO',
    roleAr: 'الشريك المؤسس · CTO',
    portrait: '/assets/images/founder_kareem_cto_1797260403230.jpg',
    whatsappUrl: 'https://wa.me/201080182554',
    portfolioUrl: '/services/custom-websites',
    linkedinUrl: 'https://linkedin.com',
    facebookUrl: 'https://facebook.com',
    instagramUrl: 'https://instagram.com',
  },
  {
    id: 'mariam-adel',
    nameEn: 'Mariam Adel',
    nameAr: 'مريم عادل',
    roleCode: 'CDO',
    roleEn: 'Co-Founder · CDO',
    roleAr: 'مديرة التصميم · CDO',
    portrait: '/assets/images/founder_mariam_design_1797260403603.jpg',
    whatsappUrl: 'https://wa.me/201080182554',
    portfolioUrl: '/work',
    linkedinUrl: 'https://linkedin.com',
    facebookUrl: 'https://facebook.com',
    instagramUrl: 'https://instagram.com',
  },
  {
    id: 'mostafa-hassan',
    nameEn: 'Mostafa Hassan',
    nameAr: 'مصطفى حسن',
    roleCode: 'VP AI',
    roleEn: 'Head of AI · VP',
    roleAr: 'رئيس الذكاء · VP AI',
    portrait: '/assets/images/founder_mostafa_ai_1797260403962.jpg',
    whatsappUrl: 'https://wa.me/201080182554',
    portfolioUrl: '/services/ai-automation',
    linkedinUrl: 'https://linkedin.com',
    facebookUrl: 'https://facebook.com',
    instagramUrl: 'https://instagram.com',
  },
  {
    id: 'rana-elmasry',
    nameEn: 'Rana El-Masry',
    nameAr: 'رنا المصري',
    roleCode: 'VP Eng',
    roleEn: 'Mobile Lead · VP',
    roleAr: 'هندسة الجوال · VP',
    portrait: '/assets/images/founder_rana_mobile_1797260403134.jpg',
    whatsappUrl: 'https://wa.me/201080182554',
    portfolioUrl: '/services/mobile-apps',
    linkedinUrl: 'https://linkedin.com',
    facebookUrl: 'https://facebook.com',
    instagramUrl: 'https://instagram.com',
  },
  {
    id: 'amr-soliman',
    nameEn: 'Amr Soliman',
    nameAr: 'عمرو سليمان',
    roleCode: 'CSA',
    roleEn: 'Systems Architect · CSA',
    roleAr: 'مهندس الأنظمة · CSA',
    portrait: '/assets/images/founder_amr_arch_1797260403813.jpg',
    whatsappUrl: 'https://wa.me/201080182554',
    portfolioUrl: '/offshore',
    linkedinUrl: 'https://linkedin.com',
    facebookUrl: 'https://facebook.com',
    instagramUrl: 'https://instagram.com',
  },
];

type TooltipPlacement = 'top' | 'right' | 'bottom' | 'left';

// Symmetric 5-point circular orbit around center trigger button (radius 70px)
const ORBIT_COORDS: readonly { x: number; y: number; placement: TooltipPlacement }[] = [
  { x: 0, y: -70, placement: 'top' }, // Top (12 o'clock) — WhatsApp (badge above)
  { x: 67, y: -22, placement: 'right' }, // Right (2 o'clock) — Portfolio (badge to the right)
  { x: 41, y: 57, placement: 'bottom' }, // Bottom-Right (5 o'clock) — LinkedIn (badge below)
  { x: -41, y: 57, placement: 'bottom' }, // Bottom-Left (7 o'clock) — Facebook (badge below)
  { x: -67, y: -22, placement: 'left' }, // Left (10 o'clock) — Instagram (badge to the left)
];

const TOOLTIP_POSITION_CLASS: Record<TooltipPlacement, string> = {
  top: 'bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 translate-y-1.5 group-hover/orbit:translate-y-0 group-focus-within/orbit:translate-y-0',
  right:
    'left-[calc(100%+10px)] top-1/2 -translate-y-1/2 -translate-x-1.5 group-hover/orbit:translate-x-0 group-focus-within/orbit:translate-x-0',
  bottom:
    'top-[calc(100%+10px)] left-1/2 -translate-x-1/2 -translate-y-1.5 group-hover/orbit:translate-y-0 group-focus-within/orbit:translate-y-0',
  left: 'right-[calc(100%+10px)] top-1/2 -translate-y-1/2 translate-x-1.5 group-hover/orbit:translate-x-0 group-focus-within/orbit:translate-x-0',
};

const TOOLTIP_CARET_CLASS: Record<TooltipPlacement, string> = {
  top: 'left-1/2 -translate-x-1/2 -bottom-1 border-r border-b border-white/20',
  right: 'top-1/2 -translate-y-1/2 -left-1 border-l border-b border-white/20',
  bottom: 'left-1/2 -translate-x-1/2 -top-1 border-l border-t border-white/20',
  left: 'top-1/2 -translate-y-1/2 -right-1 border-r border-t border-white/20',
};

export function FoundersCarousel() {
  const { t, isRtl } = useApp();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const firstSetRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  const loopWidthRef = useRef(0);
  const animRef = useRef<ReturnType<typeof animate> | null>(null);
  const inertiaRafRef = useRef<number>(0);

  const isDraggingRef = useRef(false);
  const dragStartClientXRef = useRef(0);
  const dragStartOffsetXRef = useRef(0);
  const lastMoveClientXRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const velocityPxPerFrameRef = useRef(0);
  const didDragMoveRef = useRef(false);

  const [isDragging, setIsDragging] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [openMenuKey, setOpenMenuKey] = useState<string | null>(null);

  const total = FOUNDERS.length;

  const wrapOffset = useCallback((rawX: number) => {
    const w = loopWidthRef.current;
    if (w <= 0) return rawX;
    let next = rawX;
    while (next > -w * 0.5) next -= w;
    while (next < -w * 1.5) next += w;
    return next;
  }, []);

  const syncIndexFromX = useCallback(
    (currentX: number) => {
      const w = loopWidthRef.current;
      if (w <= 0) return;
      const step = w / total;
      const offsetWithinSet = ((-currentX % w) + w) % w;
      const idx = Math.round(offsetWithinSet / step) % total;
      setActiveIndex(idx);
    },
    [total]
  );

  useEffect(() => {
    const measure = () => {
      const el = firstSetRef.current;
      if (!el) return;
      const width = el.getBoundingClientRect().width;
      if (width <= 0) return;
      const wasZero = loopWidthRef.current === 0;
      loopWidthRef.current = width;
      if (wasZero) {
        x.set(-width);
      } else {
        x.set(wrapOffset(x.get()));
      }
      syncIndexFromX(x.get());
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (firstSetRef.current) ro.observe(firstSetRef.current);
    return () => {
      ro.disconnect();
      animRef.current?.stop();
      if (inertiaRafRef.current) cancelAnimationFrame(inertiaRafRef.current);
    };
  }, [wrapOffset, syncIndexFromX, x]);

  const stopMotion = useCallback(() => {
    animRef.current?.stop();
    animRef.current = null;
    if (inertiaRafRef.current) {
      cancelAnimationFrame(inertiaRafRef.current);
      inertiaRafRef.current = 0;
    }
  }, []);

  const stepInfinite = useCallback(
    (steps: number) => {
      const w = loopWidthRef.current;
      if (w <= 0) return;
      stopMotion();

      const cardStep = w / total;
      const startX = wrapOffset(x.get());
      x.set(startX);
      const targetX = startX - steps * cardStep;

      if (prefersReducedMotion) {
        const wrapped = wrapOffset(targetX);
        x.set(wrapped);
        syncIndexFromX(wrapped);
        return;
      }

      animRef.current = animate(x, targetX, {
        type: 'spring',
        stiffness: 290,
        damping: 32,
        mass: 0.9,
        onUpdate: (latest) => {
          const wrapped = wrapOffset(latest);
          if (wrapped !== latest) {
            x.set(wrapped);
          }
          syncIndexFromX(wrapped);
        },
        onComplete: () => {
          const finalWrapped = wrapOffset(x.get());
          x.set(finalWrapped);
          syncIndexFromX(finalWrapped);
        },
      });
    },
    [total, stopMotion, wrapOffset, x, prefersReducedMotion, syncIndexFromX]
  );

  const jumpToDot = useCallback(
    (targetIdx: number) => {
      const diff = (targetIdx - activeIndex + total) % total;
      const shortest = diff > total / 2 ? diff - total : diff;
      stepInfinite(shortest);
    },
    [activeIndex, total, stepInfinite]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.button !== 0) return;
      stopMotion();

      isDraggingRef.current = true;
      didDragMoveRef.current = false;
      dragStartClientXRef.current = e.clientX;
      dragStartOffsetXRef.current = wrapOffset(x.get());
      x.set(dragStartOffsetXRef.current);

      lastMoveClientXRef.current = e.clientX;
      lastMoveTimeRef.current = performance.now();
      velocityPxPerFrameRef.current = 0;
      setIsDragging(true);
    },
    [stopMotion, wrapOffset, x]
  );

  useEffect(() => {
    if (!isDragging) return;

    const onPointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const deltaX = e.clientX - dragStartClientXRef.current;
      if (Math.abs(deltaX) > 6) {
        didDragMoveRef.current = true;
      }

      const now = performance.now();
      const dt = Math.max(8, now - lastMoveTimeRef.current);
      const instantDelta = e.clientX - lastMoveClientXRef.current;
      velocityPxPerFrameRef.current = (instantDelta / dt) * 16;
      lastMoveClientXRef.current = e.clientX;
      lastMoveTimeRef.current = now;

      const nextX = wrapOffset(dragStartOffsetXRef.current + deltaX);
      x.set(nextX);
      syncIndexFromX(nextX);
    };

    const onPointerUp = () => {
      isDraggingRef.current = false;
      setIsDragging(false);

      if (!prefersReducedMotion && Math.abs(velocityPxPerFrameRef.current) > 1.2) {
        let vel = Math.max(-28, Math.min(28, velocityPxPerFrameRef.current));
        const glide = () => {
          vel *= 0.92;
          if (Math.abs(vel) < 0.35) {
            inertiaRafRef.current = 0;
            return;
          }
          const next = wrapOffset(x.get() + vel);
          x.set(next);
          syncIndexFromX(next);
          inertiaRafRef.current = requestAnimationFrame(glide);
        };
        inertiaRafRef.current = requestAnimationFrame(glide);
      }

      window.setTimeout(() => {
        didDragMoveRef.current = false;
      }, 60);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [isDragging, prefersReducedMotion, wrapOffset, syncIndexFromX, x]);

  const toggleFounderLinks = useCallback((cardKey: string, idx: number) => {
    if (didDragMoveRef.current) return;
    setActiveIndex(idx);
    setOpenMenuKey((prev) => (prev === cardKey ? null : cardKey));
  }, []);

  return (
    <section
      id="founders"
      className="py-20 lg:py-28 w-full bg-white text-[#08090D] border-t border-[#D8E6FA] relative overflow-hidden"
    >
      <div className="w-full max-w-none mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10">
        {/* Header + Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-2xl space-y-2.5 text-start">
            <h2 className="font-heading text-3xl sm:text-5xl font-black text-[#08090D] tracking-tight leading-[1.1]">
              {t('Company', 'مؤسسو')}{' '}
              <span className="text-[#3563FF] underline decoration-[#38BDF8]/60 decoration-4 underline-offset-8">
                {t('Founders & Leadership', 'وقادة Codex')}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t(
                'Drag infinitely left or right, and click the center icon on any portrait to reveal portfolio and social channels.',
                'اسحب يميناً أو يساراً بلا توقف، واضغط على الأيقونة في منتصف أي صورة لظهور روابط التواصل والبورتفوليو بشكل دائري.'
              )}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-end">
            <span className="font-mono text-xs font-bold text-slate-500 tabular-nums me-2">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => stepInfinite(isRtl ? 1 : -1)}
              className="btn-codex-icon w-11 h-11 rounded-xl border border-[#CFE0FA] bg-white flex items-center justify-center text-[#08090D] shadow-sm cursor-pointer"
              aria-label={t('Previous founder', 'المؤسس السابق')}
            >
              {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={() => stepInfinite(isRtl ? -1 : 1)}
              className="btn-codex-dark w-11 h-11 rounded-xl border border-[#08090D] bg-[#08090D] flex items-center justify-center text-white shadow-sm cursor-pointer"
              aria-label={t('Next founder', 'المؤسس التالي')}
            >
              {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Endless 360-Degree Mouse-Draggable Horizontal Carousel */}
      <div className="relative w-full overflow-hidden">
        <div
          dir="ltr"
          onPointerDown={handlePointerDown}
          onDragStart={(e) => e.preventDefault()}
          className={`w-full overflow-hidden py-8 touch-pan-y select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <motion.div
            style={{ x }}
            className="flex w-max will-change-transform"
          >
            {[0, 1, 2].map((copyIdx) => (
              <div
                key={copyIdx}
                ref={copyIdx === 0 ? firstSetRef : undefined}
                aria-hidden={copyIdx !== 1}
                className="flex items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5 shrink-0"
              >
                {FOUNDERS.map((founder, idx) => {
                  const cardKey = `${copyIdx}-${founder.id}`;
                  const isOpen = openMenuKey === cardKey;
                  const isFocused = idx === activeIndex;

                  const orbitIcons = [
                    {
                      key: 'whatsapp',
                      label: t('WhatsApp', 'واتساب'),
                      href: founder.whatsappUrl,
                      icon: MessageCircle,
                      external: true,
                    },
                    {
                      key: 'portfolio',
                      label: t('Portfolio', 'البورتفوليو'),
                      href: founder.portfolioUrl,
                      icon: Briefcase,
                      external: founder.portfolioUrl.startsWith('http'),
                    },
                    {
                      key: 'linkedin',
                      label: 'LinkedIn',
                      href: founder.linkedinUrl,
                      icon: Linkedin,
                      external: true,
                    },
                    {
                      key: 'facebook',
                      label: 'Facebook',
                      href: founder.facebookUrl,
                      icon: Facebook,
                      external: true,
                    },
                    {
                      key: 'instagram',
                      label: 'Instagram',
                      href: founder.instagramUrl,
                      icon: Instagram,
                      external: true,
                    },
                  ];

                  return (
                    <div
                      key={cardKey}
                      dir={isRtl ? 'rtl' : 'ltr'}
                      className={`group relative shrink-0 w-[238px] sm:w-[258px] lg:w-[274px] aspect-[9/14] rounded-2xl overflow-visible transition-[transform] duration-200 ${
                        isOpen ? 'z-30' : 'z-10'
                      } ${isDragging ? 'cursor-grabbing' : 'hover:-translate-y-1'}`}
                    >
                      {/* Clipped Portrait Frame */}
                      <div
                        className={`relative w-full h-full rounded-2xl overflow-hidden bg-[#08090D] transition-shadow duration-200 ${
                          isFocused || isOpen
                            ? 'shadow-[0_22px_50px_rgba(53,99,255,0.22)] ring-2 ring-[#3563FF]/80'
                            : 'shadow-[0_10px_28px_rgba(8,9,13,0.12)] hover:shadow-[0_18px_40px_rgba(53,99,255,0.2)]'
                        }`}
                      >
                        <Image
                          src={founder.portrait}
                          alt={t(
                            `${founder.nameEn} — ${founder.roleEn}`,
                            `${founder.nameAr} — ${founder.roleAr}`
                          )}
                          fill
                          draggable={false}
                          sizes="(max-width: 640px) 238px, 274px"
                          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          referrerPolicy="no-referrer"
                        />

                        <div
                          className={`pointer-events-none absolute inset-0 transition-colors duration-250 ${
                            isOpen
                              ? 'bg-[#08090D]/55'
                              : 'bg-gradient-to-t from-[#08090D]/90 via-[#08090D]/15 to-transparent'
                          }`}
                        />

                        {/* Bottom Full Name + Role Code Fully Visible Without Truncation */}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-3.5 py-3.5 flex items-baseline justify-between gap-2 z-10">
                          <span className="text-[13px] sm:text-sm font-bold text-white leading-snug text-start">
                            {t(founder.nameEn, founder.nameAr)}
                          </span>
                          <span className="text-[11px] font-mono font-bold text-[#7CC4FF] leading-snug text-end shrink-0">
                            {founder.roleCode}
                          </span>
                        </div>
                      </div>

                      {/* Center Button + Pure Circular Orbital Ring + Outward Hover Labels */}
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-30">
                        <div className="relative flex items-center justify-center">
                          {/* Circular Orbital Ring Guide */}
                          <AnimatePresence>
                            {isOpen && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.55 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.55 }}
                                transition={{ duration: 0.2 }}
                                aria-hidden="true"
                                className="pointer-events-none absolute w-[140px] h-[140px] rounded-full border border-white/25"
                              />
                            )}
                          </AnimatePresence>

                          {/* 5 Circular Buttons Around Center with Outward Directional Hover Badges */}
                          <AnimatePresence>
                            {isOpen &&
                              orbitIcons.map((item, iconIdx) => {
                                const Icon = item.icon;
                                const pos = ORBIT_COORDS[iconIdx];
                                const delay = prefersReducedMotion ? 0 : iconIdx * 0.035;
                                const iconBtnClass =
                                  'pointer-events-auto w-10 h-10 rounded-full bg-white/95 hover:bg-[#3563FF] text-[#08090D] hover:text-white border border-white shadow-[0_8px_22px_rgba(8,9,13,0.35)] flex items-center justify-center transition-[background-color,color,transform] duration-200 hover:scale-110';

                                return (
                                  <motion.div
                                    key={item.key}
                                    initial={
                                      prefersReducedMotion
                                        ? { opacity: 0, x: pos.x, y: pos.y }
                                        : { opacity: 0, x: 0, y: 0, scale: 0.35 }
                                    }
                                    animate={{ opacity: 1, x: pos.x, y: pos.y, scale: 1 }}
                                    exit={
                                      prefersReducedMotion
                                        ? { opacity: 0 }
                                        : { opacity: 0, x: 0, y: 0, scale: 0.35 }
                                    }
                                    transition={{
                                      type: 'spring',
                                      stiffness: 420,
                                      damping: 24,
                                      delay,
                                    }}
                                    className="group/orbit absolute flex items-center justify-center z-20 hover:z-40 focus-within:z-40"
                                  >
                                    {item.external ? (
                                      <a
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${t(founder.nameEn, founder.nameAr)} — ${item.label}`}
                                        onPointerDown={(e) => e.stopPropagation()}
                                        onClick={(e) => e.stopPropagation()}
                                        className={iconBtnClass}
                                      >
                                        <Icon className="w-4 h-4" />
                                      </a>
                                    ) : (
                                      <Link
                                        href={item.href}
                                        aria-label={`${t(founder.nameEn, founder.nameAr)} — ${item.label}`}
                                        onPointerDown={(e) => e.stopPropagation()}
                                        onClick={(e) => e.stopPropagation()}
                                        className={iconBtnClass}
                                      >
                                        <Icon className="w-4 h-4" />
                                      </Link>
                                    )}

                                    {/* Outward Hover / Focus Label */}
                                    <span
                                      role="tooltip"
                                      dir={isRtl ? 'rtl' : 'ltr'}
                                      className={`pointer-events-none absolute z-50 px-2.5 py-1 rounded-lg bg-[#08090D]/95 text-white border border-white/20 text-[11px] font-bold whitespace-nowrap shadow-[0_10px_24px_rgba(8,9,13,0.45)] opacity-0 scale-90 group-hover/orbit:opacity-100 group-hover/orbit:scale-100 group-focus-within/orbit:opacity-100 group-focus-within/orbit:scale-100 transition-[opacity,transform] duration-150 ${TOOLTIP_POSITION_CLASS[pos.placement]}`}
                                    >
                                      {item.label}
                                      <span
                                        aria-hidden="true"
                                        className={`absolute w-2 h-2 rotate-45 bg-[#08090D]/95 ${TOOLTIP_CARET_CLASS[pos.placement]}`}
                                      />
                                    </span>
                                  </motion.div>
                                );
                              })}
                          </AnimatePresence>

                          {/* Center Trigger Toggle Icon */}
                          <button
                            type="button"
                            tabIndex={copyIdx === 1 ? 0 : -1}
                            onPointerDown={(e) => e.stopPropagation()}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFounderLinks(cardKey, idx);
                            }}
                            aria-expanded={isOpen}
                            aria-label={t(
                              `Toggle contact links for ${founder.nameEn}`,
                              `عرض روابط تواصل ${founder.nameAr}`
                            )}
                            className={`pointer-events-auto relative z-10 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-[transform,background-color] duration-200 cursor-pointer ${
                              isOpen
                                ? 'bg-white text-[#08090D] scale-105 shadow-[0_10px_28px_rgba(255,255,255,0.4)]'
                                : isFocused
                                ? 'bg-[#3563FF] text-white shadow-[0_8px_26px_rgba(53,99,255,0.5)] hover:scale-110'
                                : 'bg-[#08090D]/65 text-white hover:bg-[#3563FF] hover:scale-110 border border-white/25'
                            }`}
                          >
                            {isOpen ? (
                              <X className="w-5 h-5" />
                            ) : (
                              <Plus className="w-5 h-5 transition-transform duration-200 group-hover:rotate-90" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Pagination Dots */}
        <div className="mt-6 flex items-center justify-center gap-1.5 flex-wrap px-4">
          {FOUNDERS.map((founder, idx) => (
            <button
              key={founder.id}
              type="button"
              onClick={() => jumpToDot(idx)}
              aria-label={t(`Select ${founder.nameEn}`, `اختر ${founder.nameAr}`)}
              className={`h-2 rounded-full transition-[width,background-color] duration-200 cursor-pointer ${
                activeIndex === idx ? 'w-7 bg-[#3563FF]' : 'w-2 bg-[#CFE0FA] hover:bg-[#3563FF]/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
