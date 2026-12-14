'use client';

import React, { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { CodexMark } from '@/components/ui/codex-mark';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useInView,
  useReducedMotion,
} from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

const SPRING_FAST = { type: 'spring' as const, stiffness: 300, damping: 28, mass: 0.85 };
const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

interface StageSpec {
  num: string;
  id: string;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  descEn: string;
  descAr: string;
  metricLabelEn: string;
  metricLabelAr: string;
  metricValue: string;
  ringTilt: number;
  coreScale: number;
  accentHex: string;
}

const ONBOARDING_STAGES: StageSpec[] = [
  {
    num: '01',
    id: 'discovery',
    titleEn: 'Discovery & Alignment',
    titleAr: 'الاكتشاف وتحديد الرؤية',
    subtitleEn: 'Product Blueprint',
    subtitleAr: 'مخطط المنتج الرقمي',
    descEn:
      'Deep architectural mapping of your business model, conversion bottlenecks, and user journeys before a single line of code is written.',
    descAr:
      'دراسة متعمقة لنموذج عملك، ونقاط التحول البيعي، ورحلة المستخدم قبل كتابة أي سطر برمجي.',
    metricLabelEn: 'Kickoff Clarity',
    metricLabelAr: 'خطة الانطلاق',
    metricValue: '48h Spec',
    ringTilt: -14,
    coreScale: 1,
    accentHex: '#0EA5E9',
  },
  {
    num: '02',
    id: 'architecture',
    titleEn: 'Spatial Architecture',
    titleAr: 'المعمارية والتصميم الهندسي',
    subtitleEn: 'System Contracts',
    subtitleAr: 'عقود الأنظمة والبيانات',
    descEn:
      'Interactive Figma prototypes paired with strict TypeScript data schemas, API contracts, and sub-second edge caching blueprints.',
    descAr:
      'نماذج تفاعلية متقدمة مقترنة بهيكل بيانات محمي وعقود برمجية دقيقة تضمن سرعة التوسع.',
    metricLabelEn: 'Type Coverage',
    metricLabelAr: 'أمان الأكواد',
    metricValue: '100% TS',
    ringTilt: 18,
    coreScale: 1.05,
    accentHex: '#3563FF',
  },
  {
    num: '03',
    id: 'engineering',
    titleEn: 'Precision Engineering',
    titleAr: 'التطوير عالي الدقة',
    subtitleEn: '60 FPS Craft',
    subtitleAr: 'أداء وتفاعل 60 إطار',
    descEn:
      'Weekly production sprints delivering Next.js 15 interfaces, native mobile builds, and GPU-composited motion tuned to 60 FPS.',
    descAr:
      'سباقات تطوير أسبوعية تسلم واجهات Next.js سريعة وتطبيقات أصلية وحركات انسيابية مسرّعة بالمعالج الرسومي.',
    metricLabelEn: 'Frame Budget',
    metricLabelAr: 'معدل السلاسة',
    metricValue: '60 FPS',
    ringTilt: -24,
    coreScale: 1.09,
    accentHex: '#38BDF8',
  },
  {
    num: '04',
    id: 'scale',
    titleEn: 'Launch & Continuous Scale',
    titleAr: 'الإطلاق والتوسع المستمر',
    subtitleEn: 'Edge Telemetry',
    subtitleAr: 'ثبات ومراقبة سحابية',
    descEn:
      'Zero-downtime global deployment, automated Core Web Vitals telemetry, and 100% full source repository handover.',
    descAr:
      'إطلاق عالمي بدون أي توقف، مع مراقبة حية لسرعة الاستجابة وتسليم كامل لملكية الكود المصدري.',
    metricLabelEn: 'Edge Availability',
    metricLabelAr: 'جاهزية السحابة',
    metricValue: '99.99%',
    ringTilt: 8,
    coreScale: 1.03,
    accentHex: '#1D4ED8',
  },
];

export function LuminousCoreShowcase() {
  const { t, isRtl } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);
  const [pulseCount, setPulseCount] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stageRef, { amount: 0.15 });
  const prefersReducedMotion = Boolean(useReducedMotion());

  const activeStage = ONBOARDING_STAGES[activeIndex];
  const arrowChar = isRtl ? '←' : '→';

  // GPU pointer tracking without triggering React re-renders on mousemove
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 24, mass: 0.6 });

  const orbRotateY = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const orbRotateX = useTransform(smoothY, [-0.5, 0.5], [16, -16]);
  const glintX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const glintY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || e.pointerType === 'touch') return;
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      pointerX.set(nx);
      pointerY.set(ny);
    },
    [pointerX, pointerY, prefersReducedMotion]
  );

  const handlePointerLeave = useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
  }, [pointerX, pointerY]);

  const triggerOrbPulse = () => {
    setPulseCount((prev) => prev + 1);
    setActiveIndex((prev) => (prev + 1) % ONBOARDING_STAGES.length);
  };

  return (
    <section
      ref={stageRef}
      className="py-20 lg:py-28 w-full bg-white text-[#08090D] border-b border-[#D8E6FA] relative overflow-hidden"
    >
      <div className="w-full max-w-none mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10 text-start">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black text-[#08090D] tracking-tight leading-[1.08] [text-wrap:balance]">
              {t('A proven methodology that ensures', 'منهجية هندسية تفاعلية تضمن')}{' '}
              <span className="font-special text-[#3563FF] underline decoration-[#38BDF8]/60 decoration-4 underline-offset-8">
                {t('Exceptional', 'نتائج استثنائية')}
              </span>{' '}
              {t('delivery, every sprint.', 'في كل مرحلة.')}
            </h2>
          </div>

          <Link
            href="/process"
            className="btn-codex-outline group inline-flex items-center gap-2.5 self-start lg:self-end px-6 py-3 rounded-xl border border-[#CFE0FA] bg-[#F5F9FF] text-xs font-mono font-bold text-[#08090D] shrink-0"
          >
            <span>{t('Explore Complete Process', 'استكشف المنهجية الكاملة')}</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
              {arrowChar}
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* LEFT STAGE — Interactive 3D Volumetric Codex Luminous Core */}
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="lg:col-span-5 rounded-[28px] bg-[#08090D] text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden border border-[#1E293B] shadow-[0_24px_60px_rgba(8,9,13,0.18)] min-h-[430px] sm:min-h-[480px] [contain:layout_style_paint]"
          >
            {/* Subtle Technical Grid Layer */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-25 pointer-events-none"
              style={{
                backgroundSize: '32px 32px',
                backgroundImage:
                  'linear-gradient(to right, rgba(53, 99, 255, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(53, 99, 255, 0.25) 1px, transparent 1px)',
                maskImage: 'radial-gradient(circle at 50% 48%, black 32%, transparent 85%)',
                WebkitMaskImage: 'radial-gradient(circle at 50% 48%, black 32%, transparent 85%)',
              }}
            />

            {/* Top Readout Bar */}
            <div className="relative z-10 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400 uppercase tracking-[0.16em]">
                {t('Interactive Core', 'النواة التفاعلية')}
              </span>
              <span className="font-bold text-[#38BDF8] tabular-nums">
                {activeStage.num} · {activeStage.metricValue}
              </span>
            </div>

            {/* 3D Luminous Orb Centerpiece */}
            <div
              className="relative z-10 flex-1 flex items-center justify-center my-6"
              style={{ perspective: '900px' }}
            >
              <motion.button
                type="button"
                onClick={triggerOrbPulse}
                aria-label={t('Cycle interactive engineering phase', 'الانتقال للمرحلة الهندسية التالية')}
                style={
                  prefersReducedMotion
                    ? undefined
                    : { rotateX: orbRotateX, rotateY: orbRotateY, transformStyle: 'preserve-3d' }
                }
                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-full flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                {/* Radial Volumetric Halo (No heavy CSS filter blur) */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    scale: prefersReducedMotion ? 1 : activeStage.coreScale,
                  }}
                  transition={SPRING_FAST}
                  className="absolute -inset-8 rounded-full pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${activeStage.accentHex}44 0%, rgba(53, 99, 255, 0.14) 48%, transparent 72%)`,
                  }}
                />

                {/* Click Pulse Shockwave Ring */}
                <AnimatePresence>
                  {!prefersReducedMotion && pulseCount > 0 && (
                    <motion.span
                      key={pulseCount}
                      aria-hidden="true"
                      initial={{ scale: 0.86, opacity: 0.75 }}
                      animate={{ scale: 1.55, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.65, ease: EASE_CURVE }}
                      className="absolute inset-0 rounded-full border-2 border-[#38BDF8] pointer-events-none"
                    />
                  )}
                </AnimatePresence>

                {/* Primary Orbital Precision Ring */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    rotateZ: activeStage.ringTilt,
                    rotateX: 64,
                  }}
                  transition={SPRING_FAST}
                  className="absolute -inset-4 rounded-full border border-[#38BDF8]/55 pointer-events-none shadow-[0_0_24px_rgba(14,165,233,0.28)]"
                >
                  <motion.span
                    animate={
                      !prefersReducedMotion && isInView
                        ? { rotate: 360 }
                        : { rotate: 0 }
                    }
                    transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 block"
                  >
                    <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#38BDF8] shadow-[0_0_14px_#38BDF8]" />
                  </motion.span>
                </motion.div>

                {/* Secondary Counter-Orbital Ring */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    rotateZ: -activeStage.ringTilt * 1.2,
                    rotateY: 58,
                  }}
                  transition={SPRING_FAST}
                  className="absolute inset-1 rounded-full border border-[#3563FF]/50 pointer-events-none"
                />

                {/* Volumetric Translucent Sphere Body */}
                <div
                  className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full border border-white/25 overflow-hidden flex items-center justify-center shadow-[inset_0_10px_28px_rgba(255,255,255,0.28),inset_0_-18px_36px_rgba(8,9,13,0.9),0_20px_50px_rgba(53,99,255,0.4)]"
                  style={{
                    background: `radial-gradient(circle at 32% 28%, #E0F2FE 0%, ${activeStage.accentHex} 40%, #1E3A8A 74%, #08090D 100%)`,
                  }}
                >
                  {/* Dynamic Pointer Specular Rim Reflection */}
                  <motion.div
                    aria-hidden="true"
                    style={prefersReducedMotion ? undefined : { x: glintX, y: glintY }}
                    className="absolute -top-6 -start-6 w-28 h-28 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.72)_0%,transparent_70%)] pointer-events-none"
                  />

                  {/* Centered Codex Origami Core Mark */}
                  <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#08090D]/80 border border-white/20 p-3 flex items-center justify-center shadow-lg">
                    <CodexMark className="w-full h-full" />
                  </div>
                </div>
              </motion.button>
            </div>

            {/* Bottom Interactive Stage Readout */}
            <div className="relative z-10 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-mono text-[#38BDF8] uppercase tracking-wider">
                  {t(activeStage.subtitleEn, activeStage.subtitleAr)}
                </div>
                <div className="text-base sm:text-lg font-bold text-white mt-0.5">
                  {t(activeStage.titleEn, activeStage.titleAr)}
                </div>
              </div>

              <button
                type="button"
                onClick={triggerOrbPulse}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-[#3563FF] border border-white/15 text-xs font-mono font-bold text-white transition-colors cursor-pointer shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>{t('Next Phase', 'المرحلة التالية')}</span>
              </button>
            </div>
          </div>

          {/* RIGHT STAGE — 4 Interactive Onboarding Architecture Cards */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-3.5">
            {ONBOARDING_STAGES.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`group relative w-full text-start p-5 sm:p-6 rounded-2xl border transition-[border-color,background-color,box-shadow,transform] duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#F5F9FF] border-[#3563FF]/60 shadow-[0_14px_34px_rgba(53,99,255,0.1)]'
                      : 'bg-white border-[#D8E6FA] hover:border-[#3563FF]/45 hover:bg-[#FAFDCFF]/30'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="luminaActiveStageBar"
                      transition={prefersReducedMotion ? { duration: 0.1 } : SPRING_FAST}
                      className="absolute inset-y-3 start-0 w-[3px] rounded-full bg-[#3563FF]"
                    />
                  )}

                  <div className="flex items-start gap-4 sm:gap-6 ps-2">
                    <span
                      className={`font-mono text-2xl sm:text-4xl font-black tracking-tight tabular-nums shrink-0 transition-colors duration-200 ${
                        isSelected ? 'text-[#3563FF]' : 'text-slate-300 group-hover:text-[#3563FF]/70'
                      }`}
                    >
                      {stage.num}
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3
                          className={`font-heading text-lg sm:text-xl font-bold transition-colors ${
                            isSelected ? 'text-[#08090D]' : 'text-[#08090D] group-hover:text-[#3563FF]'
                          }`}
                        >
                          {t(stage.titleEn, stage.titleAr)}
                        </h3>
                        <span className="font-mono text-xs font-bold text-[#3563FF] tabular-nums">
                          {stage.metricValue}
                        </span>
                      </div>

                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {t(stage.descEn, stage.descAr)}
                      </p>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 shrink-0 mt-1.5 transition-transform duration-200 rtl:rotate-180 ${
                        isSelected
                          ? 'text-[#3563FF] translate-x-0.5 rtl:-translate-x-0.5'
                          : 'text-slate-300 group-hover:text-[#3563FF]'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
