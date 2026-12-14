'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/app-context';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

const DECK_SPRING = { type: 'spring' as const, stiffness: 340, damping: 32, mass: 0.85 };
const CAROUSEL_EASE = [0.16, 1, 0.3, 1] as const;

interface AtlasLayer {
  id: string;
  num: string;
  titleEn: string;
  titleAr: string;
  codeName: string;
  summaryEn: string;
  summaryAr: string;
  metricA: { labelEn: string; labelAr: string; value: string };
  metricB: { labelEn: string; labelAr: string; value: string };
  accentBar: string;
  surfaceTint: string;
}

const ATLAS_LAYERS: AtlasLayer[] = [
  {
    id: 'interface',
    num: '01',
    titleEn: 'Interface & Swiss Design Layer',
    titleAr: 'طبقة الواجهة والتصميم السويسري',
    codeName: 'REACT 19 · TAILWIND V4 · 60 FPS MOTION',
    summaryEn:
      'Mathematically scaled typography, bilingual RTL/LTR symmetry, and GPU-only transform animations with zero Cumulative Layout Shift.',
    summaryAr:
      'طباعة رياضية دقيقة، وتناظر عربي/إنجليزي كامل RTL/LTR، وحركات معزولة بكرت الشاشة دون أي إزاحة للعناصر.',
    metricA: { labelEn: 'CLS Score', labelAr: 'ثبات التصميم', value: '0.000' },
    metricB: { labelEn: 'Contrast', labelAr: 'وضوح التباين', value: '14.8:1' },
    accentBar: '#38BDF8',
    surfaceTint: 'bg-white',
  },
  {
    id: 'edge',
    num: '02',
    titleEn: 'Next.js 15 Edge Runtime',
    titleAr: 'طبقة التشغيل السحابي الطرفي',
    codeName: 'APP ROUTER · STREAMING SSR · HTTP/3',
    summaryEn:
      'Streaming React Server Components, aggressive bundle splitting, and global CDN caching delivering sub-400ms first paint worldwide.',
    summaryAr:
      'بث فوري من الخادم، وتقسيم ذكي لحزم الكود، وتوزيع عالمي يحقق سرعة تحميل أقل من 0.4 ثانية.',
    metricA: { labelEn: 'Avg LCP', labelAr: 'سرعة العرض', value: '0.32s' },
    metricB: { labelEn: 'TTFB Edge', labelAr: 'استجابة الخادم', value: '24ms' },
    accentBar: '#3563FF',
    surfaceTint: 'bg-[#F8FBFF]',
  },
  {
    id: 'ai',
    num: '03',
    titleEn: 'AI Workflows & API Mesh',
    titleAr: 'طبقة الأتمتة والذكاء الاصطناعي',
    codeName: 'SERVER ACTIONS · TYPE-SAFE CONTRACTS',
    summaryEn:
      'Decoupled service endpoints, schema-validated payloads, and intelligent automation pipelines that eliminate manual operational bottlenecks.',
    summaryAr:
      'واجهات برمجية محمية بعقود TypeScript صارمة، مع مسارات أتمتة ذكية تسرّع العمليات التشغيلية.',
    metricA: { labelEn: 'Input INP', labelAr: 'استجابة التفاعل', value: '16ms' },
    metricB: { labelEn: 'Type Safety', labelAr: 'دقة العقود', value: '100%' },
    accentBar: '#0EA5E9',
    surfaceTint: 'bg-[#EFF6FF]',
  },
  {
    id: 'data',
    num: '04',
    titleEn: 'Pooled Relational Data Tier',
    titleAr: 'طبقة قواعد البيانات المترابطة',
    codeName: 'POSTGRESQL · CONNECTION POOLING',
    summaryEn:
      'ACID-compliant data architecture engineered with indexed query paths and connection pooling to sustain heavy concurrent spikes cleanly.',
    summaryAr:
      'بنية قواعد بيانات علائقية فائقة الاستقرار تتحمل آلاف الطلبات المتزامنة دون أي بطء في الاستعلامات.',
    metricA: { labelEn: 'Query Sync', labelAr: 'زمن الاستعلام', value: '<12ms' },
    metricB: { labelEn: 'Concurrency', labelAr: 'الاتصالات المتزامنة', value: '50K+' },
    accentBar: '#1D4ED8',
    surfaceTint: 'bg-[#F4F8FF]',
  },
  {
    id: 'security',
    num: '05',
    titleEn: 'Zero-Trust Security & Telemetry',
    titleAr: 'طبقة الأمان والمراقبة المستمرة',
    codeName: 'STRICT CSP · HSTS · AUDIT LOGS',
    summaryEn:
      'Strict Content-Security-Policy headers, server-side secret isolation, automated vulnerability gates, and real-time uptime verification.',
    summaryAr:
      'ترويسات حماية صارمة CSP، وعزل كامل للمفاتيح على الخادم، وفحص مستمر لضمان أقصى موثوقية.',
    metricA: { labelEn: 'SLA Uptime', labelAr: 'استقرار التشغيل', value: '99.99%' },
    metricB: { labelEn: 'Audit Grade', labelAr: 'تقييم الأمان', value: 'A+' },
    accentBar: '#08090D',
    surfaceTint: 'bg-[#FAFCFF]',
  },
];

export function AtlasSpatialArchitecture() {
  const { t, isRtl } = useApp();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'3d' | 'compact'>('3d');
  const prefersReducedMotion = Boolean(useReducedMotion());

  const activeLayer = ATLAS_LAYERS[selectedIndex];
  const total = ATLAS_LAYERS.length;
  const prevChar = isRtl ? '→' : '←';
  const nextChar = isRtl ? '←' : '→';

  const handlePrev = () => setSelectedIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setSelectedIndex((prev) => (prev + 1) % total);

  // Ordered slots for the unselected cards tucked neatly in the 3D rack below
  const unselectedIndices = ATLAS_LAYERS.map((_, i) => i).filter((i) => i !== selectedIndex);

  return (
    <section className="py-20 lg:py-28 w-full bg-[#F5F9FF] text-[#08090D] border-b border-[#D8E6FA] relative overflow-x-clip">
      <div className="w-full max-w-none mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        {/* Header Row + Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14 text-start">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black text-[#08090D] tracking-tight leading-[1.08] [text-wrap:balance]">
              {t('Spatial system architecture built for', 'معمارية طبقات متكاملة صُممت')}{' '}
              <span className="text-[#3563FF]">
                {t('Production Depth.', 'للأداء والقوة التشغيلية.')}
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base lg:text-[17px] text-slate-600 leading-relaxed max-w-2xl">
              {t(
                'Pull any layer cleanly forward from the 3D stack or flip seamlessly across the horizontal Compact Deck.',
                'اسحب أي طبقة من الصف ثلاثي الأبعاد لتظهر أمامك بوضوح تام، أو بدّل لوضع الكاروسيل الأفقي للتنقل السريع بين البطاقات.'
              )}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start lg:self-end p-1.5 rounded-2xl bg-white border border-[#D8E6FA] shadow-xs shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              aria-pressed={viewMode === '3d'}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-colors cursor-pointer ${
                viewMode === '3d' ? 'bg-[#08090D] text-white' : 'text-slate-600 hover:text-[#08090D]'
              }`}
            >
              {t('3D Pull-Out Stack', 'طبقات ثلاثية الأبعاد')}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('compact')}
              aria-pressed={viewMode === 'compact'}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-colors cursor-pointer ${
                viewMode === 'compact' ? 'bg-[#3563FF] text-white' : 'text-slate-600 hover:text-[#08090D]'
              }`}
            >
              {t('Compact Deck', 'عرض الكاروسيل')}
            </button>
          </div>
        </div>

        {/* Main Split: Icon-Free 5-Layer Directory + Interactive Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT: Icon-Free 5-Layer Directory + Active Telemetry Summary */}
          <div className="lg:col-span-6 space-y-5 text-start">
            <div className="space-y-2.5">
              {ATLAS_LAYERS.map((layer, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-pressed={isSelected}
                    className={`group w-full flex items-center justify-between gap-4 p-4 rounded-2xl border text-start transition-[border-color,background-color,box-shadow] duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-white border-[#3563FF] shadow-[0_12px_30px_rgba(53,99,255,0.12)]'
                        : 'bg-white/85 border-[#D8E6FA] hover:bg-white hover:border-[#3563FF]/50'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`font-mono text-sm font-black tabular-nums shrink-0 transition-colors ${
                          isSelected
                            ? 'text-[#3563FF]'
                            : 'text-slate-400 group-hover:text-[#3563FF]'
                        }`}
                      >
                        {layer.num}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm sm:text-base font-bold text-[#08090D] truncate">
                          {t(layer.titleEn, layer.titleAr)}
                        </div>
                        <div className="text-[10px] font-mono text-slate-500 truncate mt-0.5">
                          {layer.codeName}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`font-mono text-xs font-bold transition-transform duration-200 shrink-0 ${
                        isSelected
                          ? 'text-[#3563FF] translate-x-0.5 rtl:-translate-x-0.5'
                          : 'text-slate-300 group-hover:text-[#3563FF]'
                      }`}
                    >
                      {nextChar}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Layer Detail Card */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeLayer.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.16, ease: CAROUSEL_EASE }}
                className="p-6 rounded-2xl bg-[#08090D] text-white border border-[#1E293B] shadow-[0_18px_44px_rgba(8,9,13,0.16)]"
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-[#38BDF8] mb-2">
                  <span>{activeLayer.codeName}</span>
                  <span className="tabular-nums">{activeLayer.num} / 05</span>
                </div>
                <h3 className="font-heading text-xl font-bold text-white mb-2">
                  {t(activeLayer.titleEn, activeLayer.titleAr)}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                  {t(activeLayer.summaryEn, activeLayer.summaryAr)}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
                  <div className="p-3 rounded-xl bg-white/[0.05] border border-white/10">
                    <div className="text-[10px] font-mono text-slate-400 uppercase">
                      {t(activeLayer.metricA.labelEn, activeLayer.metricA.labelAr)}
                    </div>
                    <div className="text-lg font-mono font-bold text-[#38BDF8] mt-0.5 tabular-nums">
                      {activeLayer.metricA.value}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.05] border border-white/10">
                    <div className="text-[10px] font-mono text-slate-400 uppercase">
                      {t(activeLayer.metricB.labelEn, activeLayer.metricB.labelAr)}
                    </div>
                    <div className="text-lg font-mono font-bold text-white mt-0.5 tabular-nums">
                      {activeLayer.metricB.value}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT: Interactive Showcase Stage (3D Pull-Out Stack OR Horizontal Compact Carousel) */}
          <div className="lg:col-span-6">
            <div
              className="relative h-[530px] sm:h-[570px] rounded-[28px] bg-white border border-[#CFE0FA] shadow-[0_24px_60px_rgba(53,99,255,0.09)] overflow-hidden flex flex-col justify-between p-5 sm:p-7 [contain:layout_style_paint]"
              style={{ perspective: '1200px' }}
            >
              {/* Subtle Blueprint Grid */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-60 pointer-events-none"
                style={{
                  backgroundSize: '36px 36px',
                  backgroundImage:
                    'linear-gradient(to right, rgba(53, 99, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(53, 99, 255, 0.05) 1px, transparent 1px)',
                }}
              />

              {/* Stage Top Controls */}
              <div className="relative z-40 flex items-center justify-between text-[11px] font-mono text-slate-600">
                <span className="uppercase tracking-wider font-semibold">
                  {viewMode === '3d'
                    ? t('Click any card to pull forward', 'اختر أي بطاقة لتبرز أمامك بوضوح')
                    : t('Horizontal Deck Carousel', 'اسحب أو تنقل بين البطاقات')}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={t('Previous layer', 'الطبقة السابقة')}
                    className="w-8 h-8 rounded-lg bg-[#F5F9FF] hover:bg-[#3563FF] hover:text-white border border-[#CFE0FA] flex items-center justify-center text-[#08090D] font-bold transition-colors cursor-pointer"
                  >
                    {prevChar}
                  </button>
                  <span className="text-[#3563FF] font-bold tabular-nums px-1.5">
                    {activeLayer.num} / 05
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={t('Next layer', 'الطبقة التالية')}
                    className="w-8 h-8 rounded-lg bg-[#F5F9FF] hover:bg-[#3563FF] hover:text-white border border-[#CFE0FA] flex items-center justify-center text-[#08090D] font-bold transition-colors cursor-pointer"
                  >
                    {nextChar}
                  </button>
                </div>
              </div>

              {/* MODE 1: 3D PULL-OUT STACK (Selected card slides forward upright with pure #08090D black text; unselected cards tuck neatly back-to-front in drawer slots) */}
              {viewMode === '3d' ? (
                <div
                  className="relative flex-1 w-full flex items-center justify-center my-2"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {ATLAS_LAYERS.map((layer, idx) => {
                    const isSelected = idx === selectedIndex;
                    const rackSlot = unselectedIndices.indexOf(idx);

                    // Active card sits cleanly in the upper-front focal zone completely straight (rotateX: 0),
                    // while the 4 unselected cards fan back-to-front below it so every card's numbered title tab peeks cleanly and is clickable.
                    const targetY = isSelected ? -98 : 58 + rackSlot * 32;
                    const targetScale = isSelected ? 1.02 : 0.88 + rackSlot * 0.03;
                    const targetRotateX = isSelected ? 0 : 10;
                    const zIdx = isSelected ? 50 : 20 + rackSlot * 4;

                    return (
                      <motion.button
                        key={layer.id}
                        type="button"
                        onClick={() => setSelectedIndex(idx)}
                        aria-label={t(layer.titleEn, layer.titleAr)}
                        aria-pressed={isSelected}
                        initial={false}
                        animate={{
                          y: targetY,
                          scale: targetScale,
                          rotateX: prefersReducedMotion ? 0 : targetRotateX,
                          opacity: 1,
                        }}
                        transition={prefersReducedMotion ? { duration: 0.12 } : DECK_SPRING}
                        style={{
                          zIndex: zIdx,
                          transformStyle: 'preserve-3d',
                          willChange: 'transform',
                        }}
                        className={`absolute w-full max-w-[420px] rounded-3xl border p-4 sm:p-5 text-start cursor-pointer text-[#08090D] overflow-hidden ${
                          layer.surfaceTint
                        } ${
                          isSelected
                            ? 'h-[195px] sm:h-[205px] border-[#3563FF] shadow-[0_24px_54px_rgba(8,9,13,0.16)] flex flex-col justify-between'
                            : 'h-[116px] sm:h-[124px] border-[#C7DCFA] shadow-[0_6px_18px_rgba(8,9,13,0.07)] hover:border-[#3563FF] flex flex-col justify-start'
                        }`}
                      >
                        {/* Top Accent Strip */}
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[3px]"
                          style={{ backgroundColor: layer.accentBar }}
                        />

                        {/* Header Row — Always cleanly visible in pure #08090D black typography */}
                        <div className="flex items-center justify-between gap-3 w-full">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="font-mono text-xs font-black text-[#3563FF] tabular-nums shrink-0">
                              {layer.num}
                            </span>
                            <span className="font-heading text-sm sm:text-base font-bold text-[#08090D] truncate">
                              {t(layer.titleEn, layer.titleAr)}
                            </span>
                          </div>
                          <span className="font-mono text-[10px] font-bold text-[#08090D] uppercase shrink-0">
                            {layer.metricA.value}
                          </span>
                        </div>

                        {/* Body Content — Pure #08090D black typography */}
                        {isSelected ? (
                          <>
                            <div className="mt-2">
                              <div className="text-[10px] font-mono font-bold text-[#3563FF] uppercase tracking-wider mb-1">
                                {layer.codeName}
                              </div>
                              <p className="text-xs sm:text-[13px] text-[#08090D] leading-relaxed line-clamp-2 font-medium">
                                {t(layer.summaryEn, layer.summaryAr)}
                              </p>
                            </div>

                            <div className="mt-auto pt-2.5 border-t border-[#D8E6FA] flex items-center justify-between text-[11px] font-mono tabular-nums text-[#08090D]">
                              <span>
                                <span className="text-slate-600 me-1.5">
                                  {t(layer.metricA.labelEn, layer.metricA.labelAr)}:
                                </span>
                                <span className="font-black text-[#08090D]">{layer.metricA.value}</span>
                              </span>
                              <span>
                                <span className="text-slate-600 me-1.5">
                                  {t(layer.metricB.labelEn, layer.metricB.labelAr)}:
                                </span>
                                <span className="font-black text-[#3563FF]">{layer.metricB.value}</span>
                              </span>
                            </div>
                          </>
                        ) : (
                          <p className="mt-2 text-[11px] font-mono text-[#08090D] truncate">
                            {layer.codeName}
                          </p>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              ) : (
                /* MODE 2: COMPACT DECK — Dedicated Horizontal Carousel (Zero blur, zero transparency, crisp black text in every card) */
                <div className="relative flex-1 w-full flex items-center overflow-hidden my-2">
                  <motion.div
                    drag={prefersReducedMotion ? false : 'x'}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.16}
                    onDragEnd={(_e, info) => {
                      if (info.offset.x < -45 || info.velocity.x < -380) {
                        if (isRtl) handlePrev();
                        else handleNext();
                      } else if (info.offset.x > 45 || info.velocity.x > 380) {
                        if (isRtl) handleNext();
                        else handlePrev();
                      }
                    }}
                    className="flex w-full touch-pan-y cursor-grab active:cursor-grabbing"
                    animate={{
                      x: isRtl ? `${selectedIndex * 100}%` : `-${selectedIndex * 100}%`,
                    }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.1 }
                        : { duration: 0.34, ease: CAROUSEL_EASE }
                    }
                    style={{ willChange: 'transform' }}
                  >
                    {ATLAS_LAYERS.map((layer, idx) => {
                      const isSelected = idx === selectedIndex;
                      return (
                        <div
                          key={layer.id}
                          className="w-full shrink-0 px-1 sm:px-2 flex items-center justify-center"
                        >
                          <article
                            className={`relative w-full max-w-[440px] rounded-3xl border p-6 sm:p-7 text-start text-[#08090D] bg-white overflow-hidden transition-[border-color,box-shadow] duration-200 ${
                              isSelected
                                ? 'border-[#3563FF] shadow-[0_18px_42px_rgba(53,99,255,0.12)]'
                                : 'border-[#CFE0FA] shadow-[0_8px_22px_rgba(8,9,13,0.06)]'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className="absolute inset-x-0 top-0 h-[3px]"
                              style={{ backgroundColor: layer.accentBar }}
                            />

                            <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-[#EFF6FF]">
                              <span className="font-mono text-lg font-black text-[#3563FF] tabular-nums">
                                {layer.num}
                              </span>
                              <span className="text-[10px] font-mono font-bold text-[#08090D] uppercase tracking-wider">
                                {layer.codeName}
                              </span>
                            </div>

                            <h3 className="font-heading text-xl sm:text-2xl font-black text-[#08090D] leading-snug mb-3">
                              {t(layer.titleEn, layer.titleAr)}
                            </h3>

                            <p className="text-xs sm:text-sm text-[#08090D] leading-relaxed font-medium mb-6">
                              {t(layer.summaryEn, layer.summaryAr)}
                            </p>

                            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#EFF6FF]">
                              <div className="p-3 rounded-xl bg-[#F5F9FF] border border-[#D8E6FA]">
                                <div className="text-[10px] font-mono text-[#08090D] uppercase">
                                  {t(layer.metricA.labelEn, layer.metricA.labelAr)}
                                </div>
                                <div className="text-base sm:text-lg font-mono font-black text-[#08090D] mt-0.5 tabular-nums">
                                  {layer.metricA.value}
                                </div>
                              </div>
                              <div className="p-3 rounded-xl bg-[#F5F9FF] border border-[#D8E6FA]">
                                <div className="text-[10px] font-mono text-[#08090D] uppercase">
                                  {t(layer.metricB.labelEn, layer.metricB.labelAr)}
                                </div>
                                <div className="text-base sm:text-lg font-mono font-black text-[#3563FF] mt-0.5 tabular-nums">
                                  {layer.metricB.value}
                                </div>
                              </div>
                            </div>
                          </article>
                        </div>
                      );
                    })}
                  </motion.div>
                </div>
              )}

              {/* Bottom Progress Indicators */}
              <div className="relative z-40 flex items-center justify-between text-[10px] font-mono text-slate-600">
                <div className="flex items-center gap-1.5">
                  {ATLAS_LAYERS.map((layer, dotIdx) => (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedIndex(dotIdx)}
                      aria-label={t(layer.titleEn, layer.titleAr)}
                      className={`h-2 rounded-full transition-[width,background-color] duration-200 cursor-pointer ${
                        dotIdx === selectedIndex
                          ? 'w-8 bg-[#3563FF]'
                          : 'w-2.5 bg-slate-300 hover:bg-[#3563FF]/60'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[#08090D] font-bold truncate max-w-[200px]">
                  {t(activeLayer.titleEn, activeLayer.titleAr)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
