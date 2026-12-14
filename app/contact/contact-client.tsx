'use client';

import React, { useState, useCallback } from 'react';
import { useApp } from '@/lib/app-context';
import { CodexMark } from '@/components/ui/codex-mark';
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  AlertCircle,
  Send,
  Loader2,
  Copy,
  Check,
  ArrowUpRight,
  ShieldCheck,
  Globe,
  Smartphone,
  ShoppingBag,
  Layers,
  Sparkles,
  Gauge,
  Plus,
} from 'lucide-react';

interface DisciplineOption {
  value: string;
  labelEn: string;
  labelAr: string;
  hintEn: string;
  hintAr: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const DISCIPLINES: DisciplineOption[] = [
  {
    value: 'Custom Website',
    labelEn: 'Custom Website',
    labelAr: 'موقع مخصص',
    hintEn: 'Flagship Next.js platform',
    hintAr: 'منصة Next.js احترافية',
    Icon: Globe,
  },
  {
    value: 'E-commerce',
    labelEn: 'Headless Commerce',
    labelAr: 'متجر متطور',
    hintEn: 'High-conversion storefront',
    hintAr: 'تجارة إلكترونية فائقة السرعة',
    Icon: ShoppingBag,
  },
  {
    value: 'Web Application',
    labelEn: 'SaaS / Web App',
    labelAr: 'تطبيق ويب / SaaS',
    hintEn: 'Interactive product engine',
    hintAr: 'نظام متكامل ولوحة تحكم',
    Icon: Layers,
  },
  {
    value: 'Mobile Application',
    labelEn: 'Mobile iOS & Android',
    labelAr: 'تطبيقات الجوال',
    hintEn: 'Native & cross-platform',
    hintAr: 'تطبيقات أصلية سريعة',
    Icon: Smartphone,
  },
  {
    value: 'UI/UX Redesign',
    labelEn: 'UI/UX Overhaul',
    labelAr: 'إعادة تصميم UX/UI',
    hintEn: 'Swiss design system refresh',
    hintAr: 'تحديث بصري شامل للواجهات',
    Icon: Sparkles,
  },
  {
    value: 'Performance & SEO',
    labelEn: 'Speed & Technical SEO',
    labelAr: 'الأداء والأرشفة',
    hintEn: '99+ Core Web Vitals tune',
    hintAr: 'رفع سرعة الموقع وتصدر البحث',
    Icon: Gauge,
  },
];

const BUDGET_TIERS = [
  { value: 'Under $10k', labelEn: '< $10k', labelAr: 'أقل من $10k' },
  { value: '$10k - $25k', labelEn: '$10k – $25k', labelAr: '$10k – $25k' },
  { value: '$25k - $50k', labelEn: '$25k – $50k', labelAr: '$25k – $50k' },
  { value: '$50k+', labelEn: '$50k+', labelAr: '$50k+' },
];

const TIMELINES = [
  { value: 'Immediate (Under 1 mo)', labelEn: '< 1 Month', labelAr: 'أقل من شهر' },
  { value: '1 - 2 Months', labelEn: '1 – 2 Months', labelAr: '1 – 2 شهر' },
  { value: '3+ Months', labelEn: '3+ Months', labelAr: '3+ أشهر' },
  { value: 'Flexible', labelEn: 'Flexible', labelAr: 'مرن' },
];

const PROTOCOL_STEPS = [
  {
    num: '01',
    titleEn: 'Senior Architect Review (< 24h)',
    titleAr: 'مراجعة معماري تقني خلال 24 ساعة',
    descEn: 'Your brief goes straight to a principal engineer at our Cairo HQ — never a scripted sales desk.',
    descAr: 'يُراجع طلبك مباشرة من مهندس برمجيات رئيسي في مقرنا بمصر لتقييم المتطلبات الفنية بدقة.',
  },
  {
    num: '02',
    titleEn: 'Mutual NDA & Scope Alignment',
    titleAr: 'اتفاقية سرية ومواءمة النطاق',
    descEn: 'We protect IP immediately with a signed NDA before deep technical workshops.',
    descAr: 'نحمي فكرتك وملكية مشروعك قانونياً فور البدء عبر اتفاقية عدم إفصاح ملزمة.',
  },
  {
    num: '03',
    titleEn: 'Fixed Milestone Roadmap',
    titleAr: 'خارطة طريق بمراحل وتسليمات واضحة',
    descEn: 'Receive an itemized architecture blueprint, sprint schedule, and firm investment.',
    descAr: 'تحصل على مخطط هندسي متكامل، وجدول تسليم أسبوعي، وتكلفة واضحة بدون مفاجآت.',
  },
];

const ENGAGEMENT_FAQS = [
  {
    id: 'nda',
    qEn: 'Will you sign an NDA before we share proprietary specs or datasets?',
    qAr: 'هل يتم توقيع اتفاقية سرية (NDA) قبل مشاركة تفاصيل المشروع الحساسة؟',
    aEn: 'Yes. Every Codex engagement begins with a standard mutual NDA executed prior to reviewing sensitive product briefs, source repositories, or commercial models.',
    aAr: 'نعم بالتأكيد. تبدأ كل شراكة مع Codex بتوقيع اتفاقية سرية متبادلة تحفظ حقوقك الفكرية وبياناتك التجارية قبل الاطلاع على أي مستندات حساسة.',
  },
  {
    id: 'sla',
    qEn: 'How quickly do your engineering partners respond after submission?',
    qAr: 'ما هي مدة الاستجابة المتوقعة بعد إرسال تفاصيل المشروع؟',
    aEn: 'Every inquiry triggers an architectural triage within 24 business hours from our Cairo, Egypt headquarters, including proposed discovery call windows.',
    aAr: 'يتم فرز ومراجعة كل طلب خلال 24 ساعة عمل كحد أقصى من مقرنا الهندسي في القاهرة، مصر مع اقتراح مواعيد فورية لاجتماع التحليل الأولي.',
  },
  {
    id: 'ip',
    qEn: 'Do we retain 100% source code and intellectual property ownership?',
    qAr: 'هل نحتفظ بملكية الكود المصدري وحقوق الملكية الفكرية بالكامل؟',
    aEn: 'Unconditionally. All custom repositories, Figma design tokens, cloud IaC scripts, and documentation transfer 100% to your organization GitHub/Cloud accounts.',
    aAr: 'بشكل كامل وغير مشروط. تنتقل ملكية المستودعات البرمجية وملفات التصميم والبنية السحابية بنسبة 100% إلى حسابات شركتكم الخاصة.',
  },
  {
    id: 'kickoff',
    qEn: 'How soon after scoping can a dedicated Codex pod start shipping?',
    qAr: 'متى يبدأ فريق Codex الهندسي في التنفيذ الفعلي بعد اعتماد النطاق؟',
    aEn: 'Once milestones are approved, we provision CI/CD staging environments and begin Sprint 01 architectural setup within 3 to 5 business days.',
    aAr: 'فور اعتماد خارطة الطريق، نقوم بتجهيز بيئة التطوير والاختبار السحابية والبدء الفعلي في السبرينت الأول خلال 3 إلى 5 أيام عمل.',
  },
];

export function ContactClient() {
  const { t, isRtl } = useApp();

  const [openFaqId, setOpenFaqId] = useState<string | null>('nda');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: 'Custom Website',
    budget: '$10k - $25k',
    timeline: '1 - 2 Months',
    description: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [inquiryId, setInquiryId] = useState('');

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText('hello@codex.digital');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored gracefully if clipboard API is unavailable
    }
  }, []);

  const handleCopyRef = useCallback(async () => {
    if (!inquiryId) return;
    try {
      await navigator.clipboard.writeText(inquiryId);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      // Ignore gracefully
    }
  }, [inquiryId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    setErrorMessage('');

    if (formData.name.trim().length < 2) {
      setStatus('error');
      setErrorMessage(t('Name must be at least 2 characters.', 'يرجى إدخال اسم صحيح مكون من حرفين على الأقل.'));
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
      setStatus('error');
      setErrorMessage(t('Please enter a valid email address.', 'يرجى إدخال بريد إلكتروني صحيح.'));
      return;
    }

    if (formData.description.trim().length < 10) {
      setStatus('error');
      setErrorMessage(
        t('Please provide at least a brief description (10+ characters).', 'يرجى كتابة نبذة تفصيلية لا تقل عن 10 أحرف.')
      );
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit form');
      }

      setStatus('success');
      setInquiryId(data.inquiryId);
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  const descLen = formData.description.trim().length;
  const descReady = descLen >= 10;

  const fieldClass =
    'w-full px-4 py-3.5 rounded-xl border border-[#CFE0FA] bg-[#F5F9FF]/90 text-[#08090D] placeholder:text-slate-400 text-sm focus:outline-none focus:border-[#3563FF] focus:bg-white focus:ring-2 focus:ring-[#3563FF]/15 transition-colors duration-150';

  return (
    <div className="pt-28 sm:pt-36 lg:pt-40 pb-20 sm:pb-28 bg-transparent min-h-screen text-start selection:bg-[#3563FF] selection:text-white">
      <div className="w-full max-w-none mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 space-y-14 lg:space-y-20">
        {/* SECTION 1: Instant-LCP Architectural Hero Header */}
        <section className="border-b border-[#CFE0FA] pb-10 lg:pb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-[4.15rem] font-black tracking-tight text-[#08090D] leading-[1.06] text-balance mb-5">
                {t('Start Something ', 'ابدأ بناء مشروعك ')}{' '}
                <span className="text-[#3563FF] underline decoration-[#38BDF8]/55 decoration-4 underline-offset-8">
                  {t('Extraordinary', 'الرقمي الفائق')}
                </span>
                {t('.', '.')}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl text-balance">
                {t(
                  'Share your architectural brief or product vision. Within 24 business hours, a senior Codex partner in Cairo responds with technical analysis and an actionable roadmap.',
                  'شاركنا فكرة مشروعك أو مواصفات النظام المطلوب، وخلال 24 ساعة عمل يتواصل معك شريك هندسي من مقر Codex في مصر بخطة عمل واضحة.'
                )}
              </p>
            </div>

            {/* Single Headquarters Summary Plaque */}
            <div className="shrink-0 rounded-2xl bg-white/95 border border-[#CFE0FA] px-5 py-4 shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#08090D] text-[#38BDF8] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#08090D]">
                  {t('New Cairo, Egypt (GMT+2)', 'القاهرة الجديدة، مصر (GMT+2)')}
                </div>
                <div className="text-xs text-slate-500">
                  {t('Egypt Headquarters', 'المقر الرئيسي')}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Asymmetric 12-Column Interactive Studio Stage */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-stretch">
          {/* LEFT COLUMN (5 cols): Lightweight Dark Studio Dossier */}
          <div
            className="lg:col-span-5 relative rounded-[28px] bg-[#08090D] text-white border border-white/10 p-7 sm:p-9 lg:p-10 shadow-lg overflow-hidden flex flex-col justify-between gap-8"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(148,163,184,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.05) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          >
            <div className="space-y-6">
              {/* Top Dossier Identity Header */}
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 p-1.5 flex items-center justify-center shrink-0">
                    <CodexMark className="w-full h-full" />
                  </div>
                  <div>
                    <div className="font-heading text-base font-black tracking-tight text-white">
                      Codex <span className="text-[#38BDF8] font-mono text-xs font-bold uppercase ms-1">Egypt HQ</span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-400">
                      {t('Direct Partner Engineering Desk', 'مكتب الشركاء الهندسي المباشر')}
                    </div>
                  </div>
                </div>

                <span className="font-mono text-[11px] font-bold text-[#38BDF8] bg-[#3563FF]/15 border border-[#3563FF]/35 px-2.5 py-1 rounded-lg shrink-0">
                  GMT+2
                </span>
              </div>

              {/* Single Cairo HQ Location Card */}
              <div className="rounded-2xl bg-[#0D1119] border border-white/10 p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h2 className="font-heading text-xl font-black text-white">
                      {t('Cairo, Egypt', 'القاهرة، جمهورية مصر العربية')}
                    </h2>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {t(
                        'District 5 Business Campus, New Cairo, Cairo 11835',
                        'مجمع ديستريكت 5 للأعمال، القاهرة الجديدة، القاهرة'
                      )}
                    </p>
                  </div>

                  <span className="font-mono text-[10px] text-slate-400 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-lg shrink-0">
                    30.01° N, 31.49° E
                  </span>
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="text-slate-400">{t('Core Focus:', 'التخصص الرئيسي:')}</span>
                  <span className="text-[#BAE6FD] font-semibold">
                    {t('Full-Stack Platforms, AI & Mobile Apps', 'تطوير المنصات والتطبيقات والذكاء الاصطناعي')}
                  </span>
                </div>
              </div>

              {/* Tactile Direct Contact Channels */}
              <div className="space-y-3">
                {/* Direct Email Row with Copy Action */}
                <div className="group rounded-2xl border border-white/10 bg-[#0D1119]/90 hover:bg-white/[0.06] hover:border-[#3563FF]/60 transition-[background-color,border-color] duration-150 ease-out p-4 flex items-center justify-between gap-3">
                  <a
                    href="mailto:hello@codex.digital"
                    className="flex items-center gap-3.5 min-w-0 flex-1"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#3563FF]/15 border border-[#3563FF]/35 text-[#38BDF8] flex items-center justify-center shrink-0 transition-transform duration-150 ease-out group-hover:-translate-y-0.5">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        {t('Direct Architecture Desk', 'البريد الهندسي المباشر')}
                      </div>
                      <div className="text-sm font-bold text-white group-hover:text-[#38BDF8] transition-colors duration-150 truncate">
                        hello@codex.digital
                      </div>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={t('Copy email address', 'نسخ البريد الإلكتروني')}
                    className="btn-codex-icon px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.05] text-[11px] font-mono font-bold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                        <span>{t('Copied', 'تم النسخ')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t('Copy', 'نسخ')}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Direct Egypt Phone & SLA Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href="tel:+20226184920"
                    className="group rounded-2xl border border-white/10 bg-[#0D1119]/90 hover:bg-white/[0.06] hover:border-[#3563FF]/60 transition-[background-color,border-color,transform] duration-150 ease-out hover:-translate-y-0.5 p-4 flex items-center gap-3"
                  >
                    <div className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 text-[#38BDF8] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        {t('Cairo HQ Line', 'هاتف المقر الرئيسي')}
                      </div>
                      <div className="text-xs font-mono font-bold text-white group-hover:text-[#38BDF8] transition-colors duration-150 truncate" dir="ltr">
                        +20 2 2618 4920
                      </div>
                    </div>
                  </a>

                  <div className="rounded-2xl border border-white/10 bg-[#0D1119]/90 p-4 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 text-[#38BDF8] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        {t('Response SLA', 'ضمان سرعة الرد')}
                      </div>
                      <div className="text-xs font-bold text-white truncate">
                        {t('< 24 Business Hours', 'أقل من 24 ساعة عمل')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3-Step Onboarding Protocol (Zero-JS CSS Sibling Dimming) */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
                  {t('What Happens Next', 'ما الذي يحدث بعد إرسال طلبك')}
                </div>

                <div className="space-y-2.5 group/steps">
                  {PROTOCOL_STEPS.map((step) => (
                    <div
                      key={step.num}
                      className="group/item rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 transition-[transform,border-color,background-color,opacity] duration-150 ease-out group-hover/steps:opacity-50 hover:!opacity-100 hover:translate-x-1 rtl:hover:-translate-x-1 hover:bg-white/[0.07] hover:border-[#3563FF]/70 cursor-default"
                    >
                      <div className="flex items-start gap-3">
                        <span className="font-mono text-xs font-bold mt-0.5 text-[#3563FF] group-hover/item:text-[#38BDF8] transition-colors duration-150">
                          {step.num}
                        </span>
                        <div className="space-y-0.5 flex-1">
                          <div className="text-xs font-bold text-white flex items-center justify-between gap-2">
                            <span>{t(step.titleEn, step.titleAr)}</span>
                            <ArrowUpRight
                              className={`w-3.5 h-3.5 text-[#38BDF8] opacity-0 -translate-x-1 translate-y-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 group-hover/item:translate-y-0 transition-[transform,opacity] duration-150 ease-out ${
                                isRtl ? '-scale-x-100' : ''
                              }`}
                            />
                          </div>
                          <p className="text-[11px] text-slate-400 leading-relaxed">
                            {t(step.descEn, step.descAr)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Confidentiality Footer */}
            <div className="pt-5 border-t border-white/10 flex items-center gap-3 text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0" />
              <span>
                {t(
                  'Strict mutual NDA protection applied automatically on every project submission.',
                  'تُطبق حماية اتفاقية عدم الإفصاح (NDA) تلقائياً على كافة تفاصيل مشروعك.'
                )}
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN (7 cols): High-Speed Interactive Project Brief Form */}
          <div className="lg:col-span-7 relative rounded-[28px] border border-[#CFE0FA] bg-white/95 p-7 sm:p-10 lg:p-12 shadow-md overflow-hidden flex flex-col justify-between">
            {/* Top Architectural Hairline Accent */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0EA5E9] via-[#3563FF] to-[#1E40AF]"
            />

            <div>
              {status === 'success' ? (
                <div className="py-10 sm:py-14 text-center space-y-7">
                  <div className="relative w-20 h-20 mx-auto rounded-2xl bg-[#08090D] border border-[#3563FF]/30 shadow-md flex items-center justify-center p-4">
                    <CodexMark className="w-full h-full" />
                    <span className="absolute -bottom-2 -end-2 w-7 h-7 rounded-lg bg-[#3563FF] text-white flex items-center justify-center shadow-sm">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#3563FF]">
                      {t('ARCHITECTURAL DISPATCH CONFIRMED', 'تم تسجيل الطلب بنجاح')}
                    </div>
                    <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#08090D]">
                      {t('Your Brief Is With Our Senior Architects', 'ملف مشروعك الآن لدى مهندسينا الرئيسيين')}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto leading-relaxed">
                      {t(
                        'Thank you for choosing Codex. A principal architect in Cairo is analyzing your scope and will contact you within 24 business hours.',
                        'شكراً لاختيارك Codex. يقوم مهندس معماري بمراجعة المتطلبات وسيتواصل معك خلال 24 ساعة عمل.'
                      )}
                    </p>
                  </div>

                  {/* Reference Ticket Summary */}
                  <div className="max-w-md mx-auto rounded-2xl border border-[#CFE0FA] bg-[#F5F9FF] p-5 text-start space-y-3">
                    <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#CFE0FA]">
                      <div>
                        <div className="text-[10px] font-mono uppercase text-slate-500">
                          {t('Reference ID', 'رقم المرجع')}
                        </div>
                        <div className="font-mono text-sm font-bold text-[#3563FF]">{inquiryId}</div>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyRef}
                        className="px-3 py-1.5 rounded-lg border border-[#CFE0FA] bg-white hover:border-[#3563FF] text-[11px] font-mono font-bold text-[#08090D] transition-colors duration-150 inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedRef ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{t('Copied', 'تم النسخ')}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#3563FF]" />
                            <span>{t('Copy ID', 'نسخ الرقم')}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-[11px]">
                      <div>
                        <div className="font-mono text-slate-500">{t('Scope', 'المسار')}</div>
                        <div className="font-bold text-[#08090D] truncate">{formData.projectType}</div>
                      </div>
                      <div>
                        <div className="font-mono text-slate-500">{t('Budget', 'الميزانية')}</div>
                        <div className="font-bold text-[#08090D] truncate">{formData.budget}</div>
                      </div>
                      <div>
                        <div className="font-mono text-slate-500">{t('Timeline', 'الجدول')}</div>
                        <div className="font-bold text-[#08090D] truncate">{formData.timeline}</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setInquiryId('');
                        setFormData({
                          name: '',
                          email: '',
                          company: '',
                          projectType: 'Custom Website',
                          budget: '$10k - $25k',
                          timeline: '1 - 2 Months',
                          description: '',
                        });
                      }}
                      className="btn-codex-dark inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#08090D] text-white text-xs font-mono font-bold cursor-pointer"
                    >
                      {t('Submit Another Project Brief', 'إرسال طلب مشروع جديد')}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Form Header */}
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#E6F0FD] pb-5">
                    <div>
                      <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#08090D]">
                        {t('Configure Your Engagement', 'حدد نطاق مشروعك الهندسي')}
                      </h2>
                    </div>
                    <span className="text-xs font-mono text-slate-500">
                      {t('* Required fields', '* الحقول المطلوبة')}
                    </span>
                  </div>

                  {/* Interactive Discipline Selector (GPU-only crisp hover) */}
                  <div className="space-y-3">
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#334155]">
                      {t('1. Select Primary Engineering Discipline', '1. اختر المسار الهندسي المطلوب')}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {DISCIPLINES.map((item) => {
                        const selected = formData.projectType === item.value;
                        const Icon = item.Icon;
                        return (
                          <button
                            key={item.value}
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, projectType: item.value }))}
                            className={`group relative text-start p-3.5 rounded-2xl border transition-[transform,border-color,background-color] duration-150 ease-out cursor-pointer hover:-translate-y-0.5 active:translate-y-0 ${
                              selected
                                ? 'border-[#3563FF] bg-[#EFF6FF] shadow-xs'
                                : 'border-[#D8E6FA] bg-[#F8FBFF] hover:border-[#93C5FD] hover:bg-white'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <span
                                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-150 ${
                                  selected
                                    ? 'bg-[#3563FF] text-white'
                                    : 'bg-white border border-[#CFE0FA] text-[#3563FF] group-hover:border-[#3563FF]/50'
                                }`}
                              >
                                <Icon className="w-4 h-4" />
                              </span>

                              <span
                                aria-hidden="true"
                                className={`w-5 h-5 rounded-md flex items-center justify-center transition-[opacity,transform] duration-150 ${
                                  selected
                                    ? 'bg-[#08090D] text-[#38BDF8] opacity-100 scale-100'
                                    : 'opacity-0 scale-75'
                                }`}
                              >
                                <Check className="w-3 h-3" />
                              </span>
                            </div>

                            <div className="text-xs font-bold text-[#08090D] leading-snug">
                              {t(item.labelEn, item.labelAr)}
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                              {t(item.hintEn, item.hintAr)}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Budget & Timeline Segmented Selectors (Zero-FLIP instant active states) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2.5">
                      <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#334155]">
                        {t('2. Investment Range (USD)', '2. الميزانية التقديرية')}
                      </label>
                      <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[#F5F9FF] border border-[#CFE0FA]">
                        {BUDGET_TIERS.map((tier) => {
                          const selected = formData.budget === tier.value;
                          return (
                            <button
                              key={tier.value}
                              type="button"
                              onClick={() => setFormData((prev) => ({ ...prev, budget: tier.value }))}
                              className={`py-2.5 px-3 rounded-xl text-xs font-mono font-bold transition-colors duration-150 cursor-pointer ${
                                selected
                                  ? 'bg-[#08090D] text-white shadow-xs'
                                  : 'text-slate-600 hover:text-[#08090D] hover:bg-white/70'
                              }`}
                            >
                              {t(tier.labelEn, tier.labelAr)}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#334155]">
                        {t('3. Target Delivery Window', '3. الإطار الزمني المستهدف')}
                      </label>
                      <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[#F5F9FF] border border-[#CFE0FA]">
                        {TIMELINES.map((item) => {
                          const selected = formData.timeline === item.value;
                          return (
                            <button
                              key={item.value}
                              type="button"
                              onClick={() => setFormData((prev) => ({ ...prev, timeline: item.value }))}
                              className={`py-2.5 px-3 rounded-xl text-xs font-mono font-bold transition-colors duration-150 cursor-pointer ${
                                selected
                                  ? 'bg-[#3563FF] text-white shadow-xs'
                                  : 'text-slate-600 hover:text-[#08090D] hover:bg-white/70'
                              }`}
                            >
                              {t(item.labelEn, item.labelAr)}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Contact Identity Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono font-semibold text-[#334155] uppercase mb-2"
                      >
                        {t('Full Name *', 'الاسم الكامل *')}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={t('Alexander Vance', 'أحمد عبد الله')}
                        className={fieldClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono font-semibold text-[#334155] uppercase mb-2"
                      >
                        {t('Work Email *', 'البريد الإلكتروني *')}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className={fieldClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-mono font-semibold text-[#334155] uppercase mb-2"
                      >
                        {t('Organization', 'الشركة (اختياري)')}
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder={t('Acme Ventures', 'شركة الحلول المتقدمة')}
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  {/* Project Overview Textarea with Explicit Readiness Feedback */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <label
                        htmlFor="contact-description"
                        className="block text-xs font-mono font-semibold text-[#334155] uppercase"
                      >
                        {t('Project Architecture & Goals *', 'تفاصيل المشروع والأهداف *')}
                      </label>
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold ${
                          descReady ? 'text-emerald-700' : 'text-slate-500'
                        }`}
                      >
                        {descReady ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{t(`${descLen} chars ready`, `${descLen} حرف جاهز`)}</span>
                          </>
                        ) : (
                          <span>
                            {t(`${descLen}/10 min chars`, `${descLen}/10 الحد الأدنى`)}
                          </span>
                        )}
                      </span>
                    </div>

                    <textarea
                      id="contact-description"
                      name="description"
                      rows={4}
                      required
                      value={formData.description}
                      onChange={handleChange}
                      placeholder={t(
                        'Outline your core product goals, expected user scale, integrations, or technical benchmarks...',
                        'اشرح أهداف المنصة، حجم المستخدمين المتوقع، وأي تكاملات تقنية أو متطلبات خاصة...'
                      )}
                      className={fieldClass}
                    />
                  </div>

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="flex items-center gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-mono"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Signature Codex Submit CTA */}
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-codex-dark group w-full py-4 px-6 rounded-2xl bg-[#08090D] disabled:opacity-60 text-white font-heading font-bold text-base shadow-md cursor-pointer flex items-center justify-center gap-3"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>
                          {t('Transmitting Architectural Brief...', 'جارٍ إرسال ملف المشروع...')}
                        </span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" />
                        <span>
                          {t('Transmit Project Brief to Codex', 'إرسال ملف المشروع إلى Codex')}
                        </span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 3: Zero-CLS Engagement Clarity Accordion */}
        <section className="rounded-[28px] border border-[#CFE0FA] bg-white/95 p-7 sm:p-10 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#08090D] leading-tight">
                {t('Before We Jump On A Discovery Call', 'قبل اجتماع التحليل الأولي')}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t(
                  'Transparent engineering commitments regarding IP ownership, confidentiality, and kickoff readiness.',
                  'التزاماتنا الهندسية الصريحة حول سرية الأفكار، ملكية الكود، وجدول الإطلاق الفعلي.'
                )}
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E2ECFC]">
              {ENGAGEMENT_FAQS.map((faq, idx) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-4 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full py-2 flex items-center justify-between gap-4 text-start group cursor-pointer"
                    >
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-mono text-xs font-bold text-[#3563FF]">
                          0{idx + 1}
                        </span>
                        <span
                          className={`font-heading text-base sm:text-lg font-bold transition-colors duration-150 ${
                            isOpen ? 'text-[#3563FF]' : 'text-[#08090D] group-hover:text-[#3563FF]'
                          }`}
                        >
                          {t(faq.qEn, faq.qAr)}
                        </span>
                      </div>

                      <span
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-[transform,background-color,border-color,color] duration-150 ease-out ${
                          isOpen
                            ? 'bg-[#08090D] border-[#08090D] text-[#38BDF8] rotate-45'
                            : 'bg-[#F5F9FF] border-[#CFE0FA] text-[#08090D] group-hover:border-[#3563FF]'
                        }`}
                      >
                        <Plus className="w-4 h-4" />
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="ps-8 pe-10 pt-2 pb-2 text-sm text-slate-600 leading-relaxed">
                          {t(faq.aEn, faq.aAr)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
