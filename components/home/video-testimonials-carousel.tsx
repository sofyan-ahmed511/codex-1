'use client';

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { useApp } from '@/lib/app-context';
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

export interface CeoStory {
  id: string;
  ceoEn: string;
  ceoAr: string;
  companyEn: string;
  companyAr: string;
  portrait: string;
  /**
   * Drop in any real MP4/WebM path (e.g. `/assets/videos/my-video.mp4`),
   * direct HTTPS video URL, or YouTube/Vimeo share URL.
   */
  videoUrl: string;
}

const CEO_STORIES: CeoStory[] = [
  {
    id: 'karim-nexapay',
    ceoEn: 'Karim El-Masry',
    ceoAr: 'كريم المصري',
    companyEn: 'NexaPay',
    companyAr: 'نيكسا باي',
    portrait: '/assets/images/ceo_karim_portrait_1797255772570.jpg',
    videoUrl: '/assets/videos/ceo-story-01.mp4',
  },
  {
    id: 'tariq-tunworks',
    ceoEn: 'Tariq Al-Qahtani',
    ceoAr: 'طارق القحطاني',
    companyEn: 'Tun Works',
    companyAr: 'تون وركس',
    portrait: '/assets/images/ceo_tariq_portrait_1797255775106.jpg',
    videoUrl: '/assets/videos/ceo-story-02.mp4',
  },
  {
    id: 'nour-tio',
    ceoEn: 'Nour Mansour',
    ceoAr: 'نور منصور',
    companyEn: 'TiO Design',
    companyAr: 'تي أو ديزاين',
    portrait: '/assets/images/ceo_nour_portrait_1797255775727.jpg',
    videoUrl: '/assets/videos/ceo-story-03.mp4',
  },
  {
    id: 'omar-aether',
    ceoEn: 'Omar Abdelrahman',
    ceoAr: 'عمر عبدالرحمن',
    companyEn: 'Aether Systems',
    companyAr: 'إيثر للأنظمة',
    portrait: '/assets/images/ceo_omar_portrait_1797255775689.jpg',
    videoUrl: '/assets/videos/ceo-story-04.mp4',
  },
  {
    id: 'layla-archipelago',
    ceoEn: 'Layla El-Sherif',
    ceoAr: 'ليلى الشريف',
    companyEn: 'Archipelago',
    companyAr: 'أرخبيل',
    portrait: '/assets/images/ceo_layla_portrait_1797255775066.jpg',
    videoUrl: '/assets/videos/ceo-story-05.mp4',
  },
  {
    id: 'youssef-kayan',
    ceoEn: 'Youssef Hegazy',
    ceoAr: 'يوسف حجازي',
    companyEn: 'Kayan Mobility',
    companyAr: 'كيان للنقل',
    portrait: '/assets/images/ceo_youssef_portrait_1797255775490.jpg',
    videoUrl: '/assets/videos/ceo-story-06.mp4',
  },
  {
    id: 'hassan-quantum',
    ceoEn: 'Hassan Darwish',
    ceoAr: 'حسن درويش',
    companyEn: 'Quantum Capital',
    companyAr: 'كوانتوم',
    portrait: '/assets/images/ceo_hassan_portrait_1797257526547.jpg',
    videoUrl: '/assets/videos/ceo-story-07.mp4',
  },
  {
    id: 'salma-velocity',
    ceoEn: 'Salma Nassar',
    ceoAr: 'سلمى نصار',
    companyEn: 'Velocity',
    companyAr: 'فلوستي',
    portrait: '/assets/images/ceo_salma_portrait_1797257528577.jpg',
    videoUrl: '/assets/videos/ceo-story-08.mp4',
  },
  {
    id: 'khaled-vanguard',
    ceoEn: 'Khaled Al-Mutairi',
    ceoAr: 'خالد المطيري',
    companyEn: 'Vanguard',
    companyAr: 'فانجارد',
    portrait: '/assets/images/ceo_khaled_portrait_1797257528297.jpg',
    videoUrl: '/assets/videos/ceo-story-09.mp4',
  },
  {
    id: 'nadia-apex',
    ceoEn: 'Nadia Fahmy',
    ceoAr: 'نادية فهمي',
    companyEn: 'Apex Cloud',
    companyAr: 'أبيكس كلاود',
    portrait: '/assets/images/ceo_nadia_portrait_1797257529489.jpg',
    videoUrl: '/assets/videos/ceo-story-10.mp4',
  },
  {
    id: 'ziad-nile',
    ceoEn: 'Ziad Tarek',
    ceoAr: 'زياد طارق',
    companyEn: 'Nile Commerce',
    companyAr: 'نايل كوميرس',
    portrait: '/assets/images/ceo_ziad_portrait_1797257530384.jpg',
    videoUrl: '/assets/videos/ceo-story-11.mp4',
  },
  {
    id: 'ramy-pyramids',
    ceoEn: 'Ramy Soliman',
    ceoAr: 'رامي سليمان',
    companyEn: 'Pyramids Logistics',
    companyAr: 'بيراميدز',
    portrait: '/assets/images/ceo_ramy_portrait_1797257530281.jpg',
    videoUrl: '/assets/videos/ceo-story-12.mp4',
  },
];

function getExternalEmbedUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl, 'https://example.com');
    const host = parsed.hostname.replace(/^www\./, '');
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const v = parsed.searchParams.get('v');
      if (v) return `https://www.youtube-nocookie.com/embed/${v}?autoplay=1&rel=0`;
      if (parsed.pathname.startsWith('/shorts/')) {
        const shortId = parsed.pathname.split('/')[2];
        if (shortId) return `https://www.youtube-nocookie.com/embed/${shortId}?autoplay=1&rel=0`;
      }
      if (parsed.pathname.startsWith('/embed/')) return rawUrl;
    }
    if (host === 'youtu.be') {
      const id = parsed.pathname.slice(1);
      if (id) return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    }
    if (host === 'vimeo.com') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      if (id) return `https://player.vimeo.com/video/${id}?autoplay=1`;
    }
  } catch {
    return null;
  }
  return null;
}

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

function formatDuration(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const totalSec = Math.floor(sec);
  const mins = Math.floor(totalSec / 60);
  const rem = totalSec % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

export function VideoTestimonialsCarousel() {
  const { t, isRtl } = useApp();
  const isClient = useIsClient();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const firstSetRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerBoxRef = useRef<HTMLDivElement>(null);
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
  const [selectedStory, setSelectedStory] = useState<CeoStory | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const total = CEO_STORIES.length;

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

  // Measure single track loop width smoothly for infinite wrap across breakpoints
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

  // Seamless Mouse & Pointer Drag-to-Scroll with infinite loop wrapping & gentle inertia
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

      // Gentle 60fps infinite-wrap momentum coast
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

  const openModal = useCallback((story: CeoStory, idx: number) => {
    if (didDragMoveRef.current) return;
    setActiveIndex(idx);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(true);
    setSelectedStory(story);
  }, []);

  const closeModal = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setSelectedStory(null);
  }, []);

  const togglePlayPause = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  }, []);

  const handleSeek = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const vid = videoRef.current;
    const nextTime = Number(e.target.value);
    if (!vid || !Number.isFinite(nextTime)) return;
    vid.currentTime = nextTime;
    setCurrentTime(nextTime);
  }, []);

  const handleFullscreen = useCallback(() => {
    const box = playerBoxRef.current;
    if (!box) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (box.requestFullscreen) {
      box.requestFullscreen().catch(() => {});
    }
  }, []);

  // Guaranteed autoplay with silent-fallback so videos never stall on a still frame,
  // and NO body overflow lock so scrolling works smoothly behind the viewport-pinned popup.
  useEffect(() => {
    if (!selectedStory) return;

    const vid = videoRef.current;
    if (vid) {
      vid.play().catch(() => {
        vid.muted = true;
        vid.play().catch(() => {});
      });
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      } else if (e.key === ' ') {
        e.preventDefault();
        togglePlayPause();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const dir =
          (e.key === 'ArrowRight' && !isRtl) || (e.key === 'ArrowLeft' && isRtl) ? 1 : -1;
        const currIdx = CEO_STORIES.findIndex((s) => s.id === selectedStory.id);
        const nextIdx = (currIdx + dir + total) % total;
        openModal(CEO_STORIES[nextIdx], nextIdx);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedStory, closeModal, togglePlayPause, openModal, isRtl, total]);

  const selectedModalIdx = selectedStory
    ? CEO_STORIES.findIndex((s) => s.id === selectedStory.id)
    : -1;

  const embedUrl = selectedStory ? getExternalEmbedUrl(selectedStory.videoUrl) : null;
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      id="video-stories"
      className="py-20 lg:py-28 w-full bg-[#F5F9FF] text-[#08090D] border-b border-[#D8E6FA] relative overflow-hidden"
    >
      <div className="w-full max-w-none mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10">
        {/* Clean Header + Infinite Carousel Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-2xl space-y-2.5 text-start">
            <h2 className="font-heading text-3xl sm:text-5xl font-black text-[#08090D] tracking-tight leading-[1.1]">
              {t('Real Success', 'قصص نجاح')}{' '}
              <span className="text-[#3563FF] underline decoration-[#38BDF8]/60 decoration-4 underline-offset-8">
                {t('Stories', 'حقيقية')}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t(
                'Drag smoothly left or right in an endless loop, or click any story to play the video.',
                'اسحب بالماوس يميناً أو يساراً بلا توقف أو اضغط على أي كارت لتشغيل الفيديو.'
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
              aria-label={t('Previous CEO story', 'القصة السابقة')}
            >
              {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={() => stepInfinite(isRtl ? -1 : 1)}
              className="btn-codex-dark w-11 h-11 rounded-xl border border-[#08090D] bg-[#08090D] flex items-center justify-center text-white shadow-sm cursor-pointer"
              aria-label={t('Next CEO story', 'القصة التالية')}
            >
              {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Endless 360-Degree Mouse-Draggable Horizontal Viewport */}
      <div className="relative w-full overflow-hidden">
        <div
          dir="ltr"
          onPointerDown={handlePointerDown}
          onDragStart={(e) => e.preventDefault()}
          className={`w-full overflow-hidden py-3 touch-pan-y select-none ${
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
                {CEO_STORIES.map((story, idx) => {
                  const isFocused = idx === activeIndex;
                  return (
                    <button
                      key={`${copyIdx}-${story.id}`}
                      type="button"
                      dir={isRtl ? 'rtl' : 'ltr'}
                      tabIndex={copyIdx === 1 ? 0 : -1}
                      onClick={() => openModal(story, idx)}
                      aria-label={t(
                        `Play video story from ${story.ceoEn}, ${story.companyEn}`,
                        `تشغيل فيديو ${story.ceoAr}، ${story.companyAr}`
                      )}
                      className={`group relative shrink-0 w-[224px] sm:w-[244px] lg:w-[260px] aspect-[9/14] rounded-2xl overflow-hidden bg-[#08090D] text-start transition-[box-shadow,transform] duration-200 ${
                        isDragging
                          ? 'cursor-grabbing'
                          : 'cursor-pointer hover:-translate-y-1'
                      } ${
                        isFocused
                          ? 'shadow-[0_20px_46px_rgba(53,99,255,0.22)] ring-2 ring-[#3563FF]/80'
                          : 'shadow-[0_10px_26px_rgba(8,9,13,0.12)] hover:shadow-[0_18px_40px_rgba(53,99,255,0.2)]'
                      }`}
                    >
                      <Image
                        src={story.portrait}
                        alt={t(
                          `${story.ceoEn} — ${story.companyEn}`,
                          `${story.ceoAr} — ${story.companyAr}`
                        )}
                        fill
                        draggable={false}
                        sizes="(max-width: 640px) 224px, 260px"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        referrerPolicy="no-referrer"
                      />

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090D]/90 via-[#08090D]/15 to-transparent" />

                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <span
                          className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110 ${
                            isFocused
                              ? 'bg-[#3563FF] text-white shadow-[0_8px_26px_rgba(53,99,255,0.5)]'
                              : 'bg-[#08090D]/60 text-white group-hover:bg-[#3563FF]'
                          }`}
                        >
                          <Play className="w-5 h-5 fill-current ms-0.5" />
                        </span>
                      </div>

                      {/* Opposite Left / Right Minimal Overlay Directly on Photo */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 px-3.5 py-3.5 flex items-end justify-between gap-2 z-10">
                        <span className="text-[13px] sm:text-sm font-bold text-white leading-tight text-start">
                          {t(story.ceoEn, story.ceoAr)}
                        </span>
                        <span className="text-[11px] sm:text-xs font-semibold text-[#7CC4FF] leading-tight text-end shrink-0">
                          {t(story.companyEn, story.companyAr)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Pagination Dots */}
        <div className="mt-6 flex items-center justify-center gap-1.5 flex-wrap px-4">
          {CEO_STORIES.map((story, idx) => (
            <button
              key={story.id}
              type="button"
              onClick={() => jumpToDot(idx)}
              aria-label={t(`Go to ${story.ceoEn}`, `الانتقال إلى ${story.ceoAr}`)}
              className={`h-2 rounded-full transition-[width,background-color] duration-200 cursor-pointer ${
                activeIndex === idx ? 'w-7 bg-[#3563FF]' : 'w-2 bg-[#CFE0FA] hover:bg-[#3563FF]/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Viewport-Independent YouTube-Style Floating Video Modal (Rendered in document.body Portal) */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {selectedStory && (
              <motion.div
                key="video-story-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={closeModal}
                role="dialog"
                aria-modal="true"
                aria-label={t(
                  `${selectedStory.ceoEn} video testimonial`,
                  `فيديو شهادة ${selectedStory.ceoAr}`
                )}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-[#08090D]/75 backdrop-blur-[3px] p-4 sm:p-6"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const prevIdx = (selectedModalIdx - 1 + total) % total;
                    openModal(CEO_STORIES[prevIdx], prevIdx);
                  }}
                  aria-label={t('Previous video', 'الفيديو السابق')}
                  className="hidden md:flex w-11 h-11 rounded-full bg-white/15 hover:bg-[#3563FF] text-white items-center justify-center me-5 transition-colors cursor-pointer"
                >
                  {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                </button>

                <motion.div
                  ref={playerBoxRef}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative aspect-[9/16] w-[min(92vw,390px)] max-h-[88vh] rounded-3xl overflow-hidden bg-[#0F0F0F] border border-white/15 shadow-[0_32px_96px_rgba(0,0,0,0.72)] flex flex-col justify-between"
                >
                  {/* Top YouTube-style Channel Header & Close Button */}
                  <div className="absolute top-0 inset-x-0 p-3.5 bg-gradient-to-b from-black/85 via-black/45 to-transparent flex items-center justify-between gap-2 z-20 pointer-events-none">
                    <button
                      type="button"
                      onClick={closeModal}
                      aria-label={t('Close video', 'إغلاق الفيديو')}
                      className="pointer-events-auto w-9 h-9 rounded-full bg-black/70 hover:bg-[#FF0033] text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-2.5 bg-black/65 backdrop-blur-md border border-white/15 rounded-xl px-3 py-1.5">
                      <div className="text-end">
                        <span className="block text-xs font-bold text-white leading-tight">
                          {t(selectedStory.ceoEn, selectedStory.ceoAr)}
                        </span>
                        <span className="block text-[10px] font-mono text-[#7CC4FF]">
                          {t(selectedStory.companyEn, selectedStory.companyAr)}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 rounded-full bg-[#FF0033] shrink-0"
                      />
                    </div>
                  </div>

                  {embedUrl ? (
                    <iframe
                      key={selectedStory.id}
                      src={embedUrl}
                      title={t(selectedStory.ceoEn, selectedStory.ceoAr)}
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <>
                      <video
                        key={selectedStory.videoUrl}
                        ref={videoRef}
                        src={selectedStory.videoUrl}
                        autoPlay
                        loop
                        playsInline
                        preload="auto"
                        onClick={togglePlayPause}
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
                        onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
                        className="w-full h-full object-cover bg-[#0F0F0F] cursor-pointer"
                      />

                      {/* Center Pause Indicator Overlay */}
                      {!isPlaying && (
                        <button
                          type="button"
                          onClick={togglePlayPause}
                          aria-label={t('Resume playback', 'استئناف التشغيل')}
                          className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#FF0033]/95 text-white flex items-center justify-center shadow-[0_12px_36px_rgba(255,0,51,0.5)] z-20 cursor-pointer hover:scale-105 transition-transform"
                        >
                          <Play className="w-7 h-7 fill-current ms-1" />
                        </button>
                      )}

                      {/* Authentic YouTube-Style Bottom Transport & Red Scrubber Bar */}
                      <div className="absolute bottom-0 inset-x-0 px-3.5 pt-10 pb-3.5 bg-gradient-to-t from-black/95 via-black/70 to-transparent z-20 space-y-2">
                        <div className="relative h-4 flex items-center group/scrub" dir="ltr">
                          <div className="w-full h-1 bg-white/25 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#FF0033] transition-[width] duration-75"
                              style={{ width: `${progressPct}%` }}
                            />
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={duration || 1}
                            step={0.05}
                            value={currentTime}
                            onChange={handleSeek}
                            aria-label={t('Seek video timeline', 'تقديم أو تأخير الفيديو')}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                        </div>

                        <div className="flex items-center justify-between gap-3 text-white" dir="ltr">
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={togglePlayPause}
                              aria-label={isPlaying ? t('Pause', 'إيقاف مؤقت') : t('Play', 'تشغيل')}
                              className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
                            >
                              {isPlaying ? (
                                <Pause className="w-4 h-4 fill-current" />
                              ) : (
                                <Play className="w-4 h-4 fill-current ms-0.5" />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={toggleMute}
                              aria-label={isMuted ? t('Unmute audio', 'تشغيل الصوت') : t('Mute audio', 'كتم الصوت')}
                              className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
                            >
                              {isMuted ? (
                                <VolumeX className="w-4 h-4" />
                              ) : (
                                <Volume2 className="w-4 h-4" />
                              )}
                            </button>

                            <span className="font-mono text-[11px] font-semibold text-white/90 tabular-nums">
                              {formatDuration(currentTime)} / {formatDuration(duration)}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={handleFullscreen}
                            aria-label={t('Toggle fullscreen', 'ملء الشاشة')}
                            className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Maximize2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const nextIdx = (selectedModalIdx + 1) % total;
                    openModal(CEO_STORIES[nextIdx], nextIdx);
                  }}
                  aria-label={t('Next video', 'الفيديو التالي')}
                  className="hidden md:flex w-11 h-11 rounded-full bg-white/15 hover:bg-[#3563FF] text-white items-center justify-center ms-5 transition-colors cursor-pointer"
                >
                  {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                </button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
