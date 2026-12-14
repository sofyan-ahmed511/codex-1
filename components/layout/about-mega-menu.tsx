'use client';

import React, { useState, useCallback, useRef } from 'react';
import Link from 'next/link';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from 'motion/react';
import { ABOUT_NAV_LINKS, NAV_CTA, type AboutNavLink } from '@/lib/navigation';
import { AboutArchitectureVisual } from '@/components/ui/about-architecture-visual';

interface AboutMegaMenuProps {
  t: (en: string, ar: string) => string;
  isRtl: boolean;
  onNavigate: () => void;
}

const MENU_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface AboutPreviewMeta {
  number: string;
  kickerEn: string;
  kickerAr: string;
  summaryEn: string;
  summaryAr: string;
  highlightsEn: string;
  highlightsAr: string;
  footerTagEn: string;
  footerTagAr: string;
}

const ABOUT_PREVIEW_META: Record<string, AboutPreviewMeta> = {
  'studio-overview': {
    number: '01',
    kickerEn: 'Studio Identity',
    kickerAr: 'هوية الاستوديو',
    summaryEn:
      'Independent software engineering practice designing high-velocity web apps, mobile products, and custom platforms.',
    summaryAr:
      'استوديو هندسة برمجيات مستقل يبني مواقع وتطبيقات فائقة السرعة بدون قوالب جاهزة.',
    highlightsEn: '200+ Launches · 99.8% Success · Full Code Ownership',
    highlightsAr: '200+ مشروع · 99.8% نجاح · ملكية كاملة للكود',
    footerTagEn: 'Engineering Practice',
    footerTagAr: 'الفلسفة الهندسية',
  },
  'delivery-process': {
    number: '02',
    kickerEn: 'Execution Lifecycle',
    kickerAr: 'دورة التنفيذ',
    summaryEn:
      'Structured four-stage roadmap covering discovery, system architecture, bespoke build, and edge cloud launch.',
    summaryAr:
      'منهجية رباعية دقيقة تبدأ بالتحليل والمعمارية وتنتهي بإطلاق سحابي بدون توقف.',
    highlightsEn: 'Discovery · Architecture · Build · Continuous Scale',
    highlightsAr: 'الاكتشاف · المعمارية · التطوير · التوسع',
    footerTagEn: '4-Stage Roadmap',
    footerTagAr: 'خطة التنفيذ',
  },
  'pricing-estimator': {
    number: '03',
    kickerEn: 'Transparent Investments',
    kickerAr: 'وضوح الاستثمار',
    summaryEn:
      'Milestone-driven engagements and interactive project scope estimations tailored cleanly to product complexity.',
    summaryAr:
      'تسعير واضح قائم على المراحل مع حاسبة تفاعلية لتقدير التكلفة والمدة الزمنية بدقة.',
    highlightsEn: 'Fixed Milestones · Clear Scope · Zero Hidden Fees',
    highlightsAr: 'مراحل محددة · نطاق واضح · بدون رسوم خفية',
    footerTagEn: 'Scope Estimator',
    footerTagAr: 'تقدير التكلفة',
  },
  careers: {
    number: '04',
    kickerEn: 'Engineering Talent',
    kickerAr: 'انضم لفريقنا',
    summaryEn:
      'Join senior product designers, Next.js engineers, and mobile architects shipping high-craft international software.',
    summaryAr:
      'انضم إلى نخبة من مهندسي الواجهات والأنظمة السحابية لبناء منتجات رقمية عالمية المستوى.',
    highlightsEn: 'Remote & Studio · Technical Code Review · Fast Track',
    highlightsAr: 'عمل مرن · مراجعة كود متخصصة · بيئة هندسية',
    footerTagEn: 'Open Roles',
    footerTagAr: 'الوظائف المتاحة',
  },
  insights: {
    number: '05',
    kickerEn: 'Engineering Journal',
    kickerAr: 'المقالات التقنية',
    summaryEn:
      'Deep technical guides on Core Web Vitals optimization, Next.js 15 architecture, design systems, and SEO.',
    summaryAr:
      'أدلة هندسية معمقة حول تحسين السرعة، معمارية الويب الحديثة، ونظم التصميم الرقمية.',
    highlightsEn: 'Core Web Vitals · UI Craft · Full-Stack Guides',
    highlightsAr: 'أداء الويب · تصميم الواجهات · هندسة الأنظمة',
    footerTagEn: 'Editorial Archive',
    footerTagAr: 'أرشيف المعرفة',
  },
  contact: {
    number: '06',
    kickerEn: 'Direct Channel',
    kickerAr: 'تواصل مباشر',
    summaryEn:
      'Speak directly with a lead software architect to review your goals, timeline, and technical requirements.',
    summaryAr:
      'تواصل مباشرة مع مهندس معماري لمراجعة أهداف مشروعك والجدول الزمني والمتطلبات التقنية.',
    highlightsEn: '< 24h Architect Reply · NDA Ready · Free Scoping',
    highlightsAr: 'رد خلال 24 ساعة · سرية تامة · دراسة مجانية',
    footerTagEn: 'Project Intake',
    footerTagAr: 'بدء المشروع',
  },
};

interface AboutDirectoryRowProps {
  item: AboutNavLink;
  index: number;
  number: string;
  isActive: boolean;
  isDimmed: boolean;
  isRtl: boolean;
  shouldReduceMotion: boolean;
  t: (en: string, ar: string) => string;
  onActivate: (id: string) => void;
  onNavigate: () => void;
}

function AboutDirectoryRow({
  item,
  index,
  number,
  isActive,
  isDimmed,
  isRtl,
  shouldReduceMotion,
  t,
  onActivate,
  onNavigate,
}: AboutDirectoryRowProps) {
  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0.1 }
          : { duration: 0.22, delay: 0.03 + index * 0.02, ease: MENU_EASE }
      }
      className="relative"
    >
      <Link
        href={item.href}
        onMouseEnter={() => onActivate(item.id)}
        onFocus={() => onActivate(item.id)}
        onClick={onNavigate}
        className={`group relative flex items-baseline gap-3 py-3 px-1 border-b border-slate-200/75 transition-opacity duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3563FF]/50 focus-visible:rounded-md ${
          isDimmed ? 'opacity-45' : 'opacity-100'
        }`}
      >
        <span
          className={`font-mono tabular-nums text-[11px] font-semibold transition-colors duration-200 shrink-0 ${
            isActive ? 'text-[#3563FF]' : 'text-slate-400'
          }`}
        >
          {number}
        </span>

        <span
          className={`min-w-0 flex-1 text-[13.5px] sm:text-[14px] tracking-[-0.015em] transition-[transform,color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] truncate ${
            isActive
              ? `font-bold text-[#3563FF] ${isRtl ? '-translate-x-1.5' : 'translate-x-1.5'}`
              : 'font-semibold text-[#08090D]'
          }`}
        >
          {t(item.titleEn, item.titleAr)}
        </span>

        {/* Custom Drawn Electric-Blue Architectural Rule + Micro Geometric Marker (Zero Icons) */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-[-1px] inset-x-0 h-[1.5px] bg-[#3563FF] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isRtl ? 'origin-right' : 'origin-left'
          } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-[-3px] ${
            isRtl ? 'left-0' : 'right-0'
          } w-1.5 h-1.5 rotate-45 bg-[#3563FF] transition-[transform,opacity] duration-200 ${
            isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}
        />
      </Link>
    </motion.div>
  );
}

export function AboutMegaMenu({ t, isRtl, onNavigate }: AboutMegaMenuProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const cachedRectRef = useRef<{ left: number; top: number } | null>(null);

  const mouseX = useMotionValue(420);
  const mouseY = useMotionValue(180);
  const pointerHighlight = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, rgba(53, 99, 255, 0.055), transparent 72%)`;

  const handlePointerEnter = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (shouldReduceMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      cachedRectRef.current = { left: rect.left, top: rect.top };
    },
    [shouldReduceMotion]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (shouldReduceMotion) return;
      const rect = cachedRectRef.current ?? e.currentTarget.getBoundingClientRect();
      cachedRectRef.current = rect;
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    },
    [mouseX, mouseY, shouldReduceMotion]
  );

  const activeItem = ABOUT_NAV_LINKS.find((item) => item.id === activeId) ?? null;
  const activeMeta = activeItem ? ABOUT_PREVIEW_META[activeItem.id] : null;
  const activeKey = activeItem ? activeItem.id : 'about-studio-signature';

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: -8, clipPath: 'inset(0% 0% 100% 0% round 22px)' }
      }
      animate={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 22px)' }
      }
      exit={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: -6, clipPath: 'inset(0% 0% 100% 0% round 22px)' }
      }
      transition={shouldReduceMotion ? { duration: 0.12 } : { duration: 0.22, ease: MENU_EASE }}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onMouseLeave={() => {
        cachedRectRef.current = null;
        setActiveId(null);
      }}
      className="relative w-full max-w-[840px] mx-auto rounded-[22px] bg-white border border-[#D8E6FA] shadow-[0_24px_60px_rgba(8,9,13,0.12),0_4px_18px_rgba(53,99,255,0.08)] p-5 sm:p-6 text-start overflow-hidden max-h-[calc(100vh-6.5rem)] overflow-y-auto"
    >
      {/* Subtle Top Structural Accent Hairline */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-12 h-[2px] bg-gradient-to-r from-transparent via-[#3563FF]/55 to-transparent pointer-events-none"
      />

      {/* Ambient Pointer-Reactive Light Layer */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: pointerHighlight }}
          className="absolute inset-0 pointer-events-none"
        />
      )}

      {/* TRUE 50/50 BALANCED TWO-COLUMN LAYOUT MATCHING SERVICES MEGA MENU */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-5 sm:gap-6 items-stretch">
        {/* LEFT COLUMN (50%) — ICON-FREE NUMBERED ABOUT DIRECTORY */}
        <div className="flex flex-col justify-between min-w-0">
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/80 shrink-0">
            <span className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.16em] text-slate-500">
              {t('Studio & Practice', 'عن الاستوديو ومنهجية العمل')}
            </span>
            <Link
              href="/about"
              onClick={onNavigate}
              className="text-[11px] font-mono font-semibold text-[#3563FF] hover:text-[#08090D] transition-colors"
            >
              {t('About Codex', 'عن Codex')}
            </Link>
          </div>

          <div className="flex-1 flex flex-col justify-between py-1">
            {ABOUT_NAV_LINKS.map((item, idx) => (
              <AboutDirectoryRow
                key={item.id}
                item={item}
                index={idx}
                number={String(idx + 1).padStart(2, '0')}
                isActive={activeId === item.id}
                isDimmed={activeId !== null && activeId !== item.id}
                isRtl={isRtl}
                shouldReduceMotion={shouldReduceMotion}
                t={t}
                onActivate={setActiveId}
                onNavigate={onNavigate}
              />
            ))}
          </div>

          <div className="pt-2.5 border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-500 shrink-0">
            <span className="font-mono tabular-nums">
              {t('06 Studio Chapters', '06 أقسام تعريفية')}
            </span>
            <Link
              href={NAV_CTA.href}
              onClick={onNavigate}
              className="font-semibold text-[#08090D] hover:text-[#3563FF] transition-colors"
            >
              {t(NAV_CTA.labelEn, NAV_CTA.labelAr)}
            </Link>
          </div>
        </div>

        {/* RIGHT COLUMN (50%) — FIXED-GEOMETRY DARK ARCHITECTURAL PREVIEW STAGE */}
        <div className="min-w-0 h-full rounded-[16px] bg-[#08090D] text-white p-5 flex flex-col justify-between relative overflow-hidden border border-white/10">
          {/* Subtle Architectural Grid Geometry */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="codexAboutGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(53, 99, 255, 0.25)" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#codexAboutGrid)" />
          </svg>

          {/* Controlled Electric Blue Ambient Glow (Zero runtime blur filter) */}
          <div
            aria-hidden="true"
            className="absolute -bottom-12 -end-12 w-48 h-48 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(53,99,255,0.28) 0%, transparent 70%)',
            }}
          />

          {/* 1. Top Identity Bar (Fixed Height) */}
          <div className="relative z-10 h-5 shrink-0 flex items-center justify-between">
            <span className="font-heading font-black tracking-tight text-sm text-white">
              Codex
            </span>
            <span className="flex items-center gap-1.5 text-[10px] font-mono tabular-nums text-slate-400">
              <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#0EA5E9] inline-block" />
              {activeMeta ? activeMeta.number : 'PRACTICE'}
            </span>
          </div>

          {/* 2. Visual Preview Stage (Locked 144px Height — Zero Layout Shift) */}
          <div className="relative z-10 mt-3 h-[144px] w-full shrink-0 rounded-[12px] overflow-hidden bg-[#0D1119] border border-white/10">
            <AnimatePresence initial={false}>
              <motion.div
                key={`visual-${activeKey}`}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)', scale: 0.985 }
                }
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
                }
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 1.015 }
                }
                transition={{ duration: 0.22, ease: MENU_EASE }}
                className="absolute inset-0 flex items-center justify-center p-2"
              >
                <AboutArchitectureVisual itemId={activeItem?.id ?? null} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3. Editorial Copy Stage (Locked 138px Height — Zero Layout Shift) */}
          <div className="relative z-10 mt-3.5 h-[138px] shrink-0 overflow-hidden">
            <AnimatePresence initial={false}>
              {activeItem && activeMeta ? (
                <motion.div
                  key={`copy-${activeItem.id}`}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 7 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
                  transition={{ duration: 0.18, ease: MENU_EASE }}
                  className="absolute inset-0 flex flex-col justify-start"
                >
                  <div className="text-[13.5px] font-bold text-[#3563FF] tracking-tight truncate">
                    {t(activeItem.titleEn, activeItem.titleAr)}
                  </div>
                  <p className="mt-1.5 text-[12px] text-slate-300 leading-[1.55] line-clamp-3">
                    {t(activeMeta.summaryEn, activeMeta.summaryAr)}
                  </p>
                  <div className="mt-2.5 text-[10.5px] font-mono text-slate-400 leading-[1.45] line-clamp-2">
                    {t(activeMeta.highlightsEn, activeMeta.highlightsAr)}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="copy-about-signature"
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 7 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
                  transition={{ duration: 0.18, ease: MENU_EASE }}
                  className="absolute inset-0 flex flex-col justify-start"
                >
                  <p className="text-[15px] font-semibold text-white leading-snug tracking-tight">
                    {t(
                      'Inside Codex: Craft, Speed & Accountability.',
                      'داخل Codex: الدقة الهندسية والوضوح الكامل.'
                    )}
                  </p>
                  <p className="mt-2 text-[12px] text-slate-400 leading-[1.55] line-clamp-3">
                    {t(
                      'Hover any section on the left to preview our workflow, pricing clarity, open roles, and insights.',
                      'مرّر على أي قسم لاستعراض منهجية التنفيذ، وضوح التسعير، الوظائف المتاحة، أو المقالات التقنية.'
                    )}
                  </p>
                  <div className="mt-3 text-[10.5px] font-mono text-slate-500 truncate">
                    {t(
                      'Studio · Process · Pricing · Careers · Insights · Contact',
                      'الاستوديو · المنهجية · التسعير · الوظائف · المقالات · التواصل'
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 4. Card Footer (Fixed Height) */}
          <div className="relative z-10 mt-2.5 pt-2.5 border-t border-white/10 shrink-0 flex items-center justify-between text-[11px]">
            <span className="font-mono text-slate-400">
              {activeMeta
                ? t(activeMeta.footerTagEn, activeMeta.footerTagAr)
                : t('Company Directory', 'دليل الشركة')}
            </span>
            <Link
              href={activeItem ? activeItem.href : '/about'}
              onClick={onNavigate}
              className="font-semibold text-white hover:text-[#3563FF] transition-colors"
            >
              {activeItem ? t('Explore', 'عرض الصفحة') : t('Overview', 'نظرة عامة')}
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
