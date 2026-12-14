'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useApp } from '@/lib/app-context';
import { SectionHeading } from '@/components/ui/section-heading';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionStyle,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const TrustedLogosMarquee = dynamic(() =>
  import('@/components/home/trusted-logos-marquee').then((m) => m.TrustedLogosMarquee)
);
const VideoTestimonialsCarousel = dynamic(() =>
  import('@/components/home/video-testimonials-carousel').then((m) => m.VideoTestimonialsCarousel)
);
const FoundersCarousel = dynamic(() =>
  import('@/components/about/founders-carousel').then((m) => m.FoundersCarousel)
);

export function AboutClient() {
  const { t, isRtl } = useApp();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 75%', 'end end'],
  });

  // Scroll-scrubbed GPU choreography (tight pacing with zero dead scroll tail):
  // 1) 0.00 -> 0.26: studio frame expands to 100% fullscreen background & locks sticky
  // 2) 0.27 -> 0.54: Mission rises alone from bottom edge (78vh) to vertical & horizontal center
  // 3) 0.58 -> 0.94: Vision rises from bottom edge (78vh) while Mission glides aside to pair side-by-side
  // 4) 0.94 -> 1.00: Immediate handoff to white Principles section on next scroll
  const frameClipPath = useTransform(
    scrollYProgress,
    [0, 0.26],
    ['inset(10% 8% 10% 8% round 28px)', 'inset(0% 0% 0% 0% round 0px)']
  );
  const bgScale = useTransform(scrollYProgress, [0, 0.32], [1.08, 1.0]);
  const scrimOpacity = useTransform(scrollYProgress, [0.16, 0.32], [0.14, 0.7]);

  const missionOpacity = useTransform(scrollYProgress, [0.27, 0.36], [0, 1]);
  const missionY = useTransform(scrollYProgress, [0.27, 0.54], ['78vh', '0vh']);
  const missionScale = useTransform(scrollYProgress, [0.27, 0.54], [0.94, 1]);
  const missionShift = useTransform(
    scrollYProgress,
    [0.58, 0.90],
    [isRtl ? '-52.8%' : '52.8%', '0%']
  );
  const missionMobileShift = useTransform(scrollYProgress, [0.58, 0.90], ['52%', '0%']);

  const visionOpacity = useTransform(scrollYProgress, [0.58, 0.68], [0, 1]);
  const visionY = useTransform(scrollYProgress, [0.58, 0.94], ['78vh', '0vh']);
  const visionScale = useTransform(scrollYProgress, [0.58, 0.94], [0.94, 1]);

  const missionMotionStyle: MotionStyle = {
    opacity: missionOpacity,
    y: missionY,
    scale: missionScale,
    '--ms': missionShift,
    '--ms-y': missionMobileShift,
  } as MotionStyle;

  const principles = [
    {
      titleEn: 'Clarity Before Complexity',
      titleAr: 'الوضوح قبل التعقيد',
      descEn:
        'We resist unnecessary abstractions. Software must be as simple as possible to remain maintainable and fast.',
      descAr:
        'نتجنب التعقيدات غير المبررة. البرمجيات يجب أن تكون واضحة ومباشرة لتبقى سهلة الصيانة وسريعة الاستجابة.',
    },
    {
      titleEn: 'Design with Purpose',
      titleAr: 'تصميم هادف يخدم الأعمال',
      descEn:
        'Aesthetic elegance without functional utility is mere art. Every layout and typographic choice drives a user outcome.',
      descAr:
        'الجمال البصري دون فائدة وظيفية هو مجرد زخرفة. كل تنسيق بصري نضعه صُمم ليقود المستخدم لاتخاذ إجراء محدد.',
    },
    {
      titleEn: 'Engineering with Discipline',
      titleAr: 'انضباط هندسي صارم',
      descEn:
        'We adhere to mathematical grid systems, strict TypeScript contracts, and automated quality testing.',
      descAr:
        'نلتزم بالأنظمة الشبكية المنضبطة، والأكواد المعيارية المحمية، واختبارات الجودة الآلية قبل كل إطلاق.',
    },
    {
      titleEn: 'Performance as a Feature',
      titleAr: 'السرعة الفائقة ميزة أساسية',
      descEn:
        'Speed directly impacts conversion, search rank, and customer perception. Sub-second response is non-negotiable.',
      descAr:
        'سرعة التحميل تؤثر مباشرة على المبيعات وثقة الزوار وتصنيف Google. تحقيق سرعة قياسية هو معيار ثابت لا تهاون فيه.',
    },
    {
      titleEn: 'Accessibility by Default',
      titleAr: 'سهولة الاستخدام للجميع كمعيار افتراضي',
      descEn:
        'Websites must be usable by everyone. We enforce WCAG 2.2 AA standards across typography, contrast, and navigation.',
      descAr:
        'المواقع يجب أن تكون سهلة التصفح لجميع المستخدمين وفق أعلى معايير سهولة الوصول وتباين الألوان العالمي.',
    },
    {
      titleEn: 'Continuous Improvement',
      titleAr: 'التطوير والشراكة المستمرة',
      descEn:
        'Digital products must evolve alongside business growth. We maintain long-term partnerships with our clients.',
      descAr:
        'المنتجات الرقمية تحتاج للتطور الدائم مع نمو الأعمال، لذا نبني شراكات طويلة الأمد تضمن استمرار تفوقك.',
    },
  ];

  return (
    <div className="bg-transparent min-h-screen text-start selection:bg-[#0066FF] selection:text-white">
      {/* Intro Hero Text */}
      <section className="pt-28 sm:pt-36 lg:pt-40 pb-6 sm:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0B1324] leading-[1.08] text-balance mb-6">
              {t('WE CARE ABOUT HOW THE WEB IS BUILT.', 'نهتم بالأسلوب الذي يُبنى به الويب.')}
            </h1>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed text-balance">
              {t(
                'Codex was founded on the belief that modern businesses deserve better digital engineering than disposable templates and bloated plugins. We treat software development as an exact craft.',
                'تأسست Codex انطلاقاً من إيمان راسخ بأن الشركات الطموحة تستحق بنية هندسية راقية تتجاوز القوالب الجاهزة والحلول المؤقتة. نتعامل مع تطوير البرمجيات كفن هندسي دقيق.'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Scroll-Driven Expanding Studio Photo -> Fullscreen Sticky Background + Overlaid Mission/Vision */}
      {prefersReducedMotion ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden mb-16 border border-[#CFE0FA] shadow-[0_24px_60px_rgba(0,102,255,0.14)] bg-[#EFF6FF]">
            <Image
              src="/assets/images/agency_studio_space_1793388647334.jpg"
              alt="Codex Digital Studio Workstation Environment"
              fill
              priority
              className="object-cover object-center"
              referrerPolicy="no-referrer"
              sizes="100vw"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="p-8 sm:p-12 rounded-2xl border border-[#D8E6FA] bg-white/95 shadow-[0_10px_28px_rgba(0,102,255,0.06)] space-y-4">
              <div className="text-xs font-mono font-bold uppercase text-[#0066FF]">
                {t('Our Mission', 'رسالتنا')}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1324]">
                {t(
                  'Transforming complex business ideas into high-performance digital reality.',
                  'تحويل الرؤى والأفكار التجارية الطموحة إلى منصات رقمية عالية الأداء.'
                )}
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {t(
                  'We empower forward-thinking brands with software architecture that does not fail under load, scales effortlessly, and presents their product with unmatched visual authority.',
                  'نمكن الشركات الرائدة من امتلاك بنية برمجية متطورة تصمد أمام أعداد الزوار المتزايدة، وتتوسع بمرونة، وتبرز قيمة منتجاتها بأعلى درجات الفخامة والمصداقية.'
                )}
              </p>
            </div>

            <div className="p-8 sm:p-12 rounded-2xl border border-[#D8E6FA] bg-white/95 shadow-[0_10px_28px_rgba(0,102,255,0.06)] space-y-4">
              <div className="text-xs font-mono font-bold uppercase text-[#0EA5E9]">
                {t('Our Vision', 'رؤيتنا')}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1324]">
                {t(
                  'Setting the global benchmark for web craftsmanship and integrity.',
                  'إرساء معايير عالمية رائدة في الحرفية البرمجية والنزاهة الهندسية.'
                )}
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {t(
                  'A web free of sluggish bloat, disposable code, and opaque contracts. We build products designed to last years, generating compounding business value.',
                  'نتطلع إلى فضاء رقمي خالٍ من الأكواد المهملة والمواقع البطيئة والعقود غير الواضحة. نبني منتجات صُممت لتعيش طويلاً وتدر عوائد متراكمة لأصحابها.'
                )}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div ref={stageRef} className="relative w-full min-h-[220vh] sm:min-h-[245vh]">
          <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex items-center justify-center">
            {/* Full-viewport studio image clipped cleanly until expanded to 100% */}
            <motion.div
              style={{ clipPath: frameClipPath }}
              className="absolute inset-0 w-full h-full will-change-[clip-path]"
            >
              <motion.div style={{ scale: bgScale }} className="relative w-full h-full will-change-transform">
                <Image
                  src="/assets/images/agency_studio_space_1793388647334.jpg"
                  alt="Codex Digital Studio Workstation Environment"
                  fill
                  priority
                  className="object-cover object-center"
                  referrerPolicy="no-referrer"
                  sizes="100vw"
                />
              </motion.div>

              {/* Atmospheric contrast overlay when pinned full-width */}
              <motion.div
                style={{ opacity: scrimOpacity }}
                aria-hidden="true"
                className="absolute inset-0 bg-[#08090D]"
              />
            </motion.div>

            {/* Sequential Bottom-Up Mission & Vision Reveal Over Pinned Background */}
            <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 items-stretch">
                <motion.div
                  style={missionMotionStyle}
                  className="will-change-transform flex"
                >
                  <div className="w-full max-lg:translate-y-[var(--ms-y,0%)] lg:translate-x-[var(--ms,0%)] relative overflow-hidden p-7 sm:p-10 rounded-3xl border border-white/40 bg-white/95 backdrop-blur-md text-[#08090D] shadow-[0_28px_72px_rgba(8,9,13,0.42)] flex flex-col justify-between">
                    <div className="space-y-3.5 relative z-10">
                      <div className="w-10 h-1 rounded-full bg-[#3563FF]" aria-hidden="true" />
                      <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#3563FF]">
                        {t('Our Mission', 'رسالتنا')}
                      </div>
                      <h2 className="text-xl sm:text-3xl font-black text-[#08090D] leading-snug tracking-tight">
                        {t(
                          'Transforming complex business ideas into high-performance digital reality.',
                          'تحويل الرؤى والأفكار التجارية الطموحة إلى منصات رقمية عالية الأداء.'
                        )}
                      </h2>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {t(
                          'We empower forward-thinking brands with software architecture that does not fail under load, scales effortlessly, and presents their product with unmatched visual authority.',
                          'نمكن الشركات الرائدة من امتلاك بنية برمجية متطورة تصمد أمام أعداد الزوار المتزايدة، وتتوسع بمرونة، وتبرز قيمة منتجاتها بأعلى درجات الفخامة والمصداقية.'
                        )}
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  style={{ opacity: visionOpacity, y: visionY, scale: visionScale }}
                  className="relative overflow-hidden p-7 sm:p-10 rounded-3xl border border-white/40 bg-white/95 backdrop-blur-md text-[#08090D] shadow-[0_28px_72px_rgba(8,9,13,0.42)] will-change-transform flex flex-col justify-between"
                >
                  <div className="space-y-3.5 relative z-10">
                    <div className="w-10 h-1 rounded-full bg-[#0EA5E9]" aria-hidden="true" />
                    <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0EA5E9]">
                      {t('Our Vision', 'رؤيتنا')}
                    </div>
                    <h2 className="text-xl sm:text-3xl font-black text-[#08090D] leading-snug tracking-tight">
                      {t(
                        'Setting the global benchmark for web craftsmanship and integrity.',
                        'إرساء معايير عالمية رائدة في الحرفية البرمجية والنزاهة الهندسية.'
                      )}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {t(
                        'A web free of sluggish bloat, disposable code, and opaque contracts. We build products designed to last years, generating compounding business value.',
                        'نتطلع إلى فضاء رقمي خالٍ من الأكواد المهملة والمواقع البطيئة والعقود غير الواضحة. نبني منتجات صُممت لتعيش طويلاً وتدر عوائد متراكمة لأصحابها.'
                      )}
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Clean White Surface Resuming Directly at Principles Heading & Cards */}
      <div className="relative z-10 w-full bg-white text-[#08090D] pt-20 sm:pt-28 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24">
          <SectionHeading
            title={t(
              'The principles guiding every line of code and visual decision.',
              'المبادئ الأساسية التي توجه كل سطر برمجي وقرار تصميمي نتخذه.'
            )}
            description={t(
              'These six tenets form our operational constitution across every project engagement.',
              'هذه الركائز الست تمثل دستور العمل الصارم الذي نلتزم به في كل مشروع.'
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {principles.map((principle, index) => (
              <div
                key={index}
                className="group relative overflow-hidden p-8 sm:p-10 rounded-3xl border border-[#D8E6FA] bg-[#F9FBFF] shadow-[0_8px_24px_rgba(0,102,255,0.04)] hover:border-[#3563FF] hover:bg-white hover:shadow-[0_20px_48px_rgba(0,102,255,0.10)] transition-all duration-300 min-h-[240px] sm:min-h-[260px] flex flex-col justify-between"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -bottom-5 sm:-bottom-6 end-4 sm:end-5 font-mono font-black text-[7.5rem] sm:text-[8.5rem] lg:text-[9.5rem] leading-none tracking-tighter text-[#3563FF]/[0.08] group-hover:text-[#3563FF]/[0.14] group-hover:scale-105 transition-all duration-300 z-0"
                >
                  0{index + 1}
                </span>

                <div className="relative z-10 space-y-3.5">
                  <div
                    className="w-8 h-1 rounded-full bg-[#3563FF]/80 group-hover:w-14 group-hover:bg-[#3563FF] transition-all duration-300 mb-5"
                    aria-hidden="true"
                  />
                  <h3 className="text-xl sm:text-[22px] font-black text-[#08090D] leading-snug tracking-tight">
                    {t(principle.titleEn, principle.titleAr)}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-[34ch]">
                    {t(principle.descEn, principle.descAr)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Continuous Horizontal Company Logos Strip */}
        <div className="cv-section">
          <TrustedLogosMarquee />
        </div>

        {/* Client Video Testimonials Carousel */}
        <div className="cv-section">
          <VideoTestimonialsCarousel />
        </div>

        {/* Company Founders Carousel with Interactive Portfolio & Social Links */}
        <div className="cv-section">
          <FoundersCarousel />
        </div>

        {/* Final Collaboration Banner */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white border border-white/20 text-center shadow-[0_24px_60px_rgba(0,102,255,0.25)]">
            <h2 className="text-2xl sm:text-4xl font-bold mb-4">
              {t('Interested in collaborating with us?', 'هل تود بناء شراكة رقمية ناجحة معنا؟')}
            </h2>
            <p className="text-sm sm:text-base text-[#E0F2FE] max-w-xl mx-auto mb-8">
              {t(
                'We partner with a limited number of clients each quarter to guarantee uncompromising quality and senior engineering focus.',
                'نتعاون مع عدد محدود من العملاء كل ربع سنة لضمان التركيز الهندسي الكامل والجودة الفائقة لكل مشروع.'
              )}
            </p>
            <Link
              href="/get-started"
              className="btn-codex-outline group inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white bg-white text-[#0066FF] font-bold text-sm shadow-lg"
            >
              <span>{t('Start a Conversation', 'ابدأ المحادثة الآن')}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
