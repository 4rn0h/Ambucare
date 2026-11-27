'use client';
// src/app/(public)/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState, type KeyboardEvent } from 'react';
import {
  ArrowRight, Shield, Clock, MessageCircle, Star,
  CheckCircle2, ChevronLeft, ChevronRight, Users, Calendar, Navigation,
  FileCheck, HeartHandshake, Globe, Smartphone, Zap
} from 'lucide-react';

// ── Static data ───────────────────────────────────────────────
const heroSlides = [
  {
    image: '/about/about_team.jpg',
    label: 'A care professional supporting an older adult',
  },
  {
    image: '/services/services2.jpg',
    label: 'A caregiver helping a patient in a wheelchair',
  },
  {
    image: '/home/home2.jpg',
    label: 'A family member holding an older adult’s hand',
  },
];

const stats = [
  { value: '500+', label: 'Families Served' },
  { value: '24/7', label: 'Dispatch Desk' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '6+', label: 'Kenyan Cities' },
];

const diasporaCountries = [
  { flag: '🇺🇸', name: 'United States' },
  { flag: '🇬🇧', name: 'United Kingdom' },
  { flag: '🇦🇪', name: 'UAE' },
  { flag: '🇩🇪', name: 'Germany' },
  { flag: '🇨🇦', name: 'Canada' },
  { flag: '🇦🇺', name: 'Australia' },
  { flag: '🇸🇪', name: 'Sweden' },
  { flag: '🇳🇱', name: 'Netherlands' },
];

const features = [
  {
    icon: Shield,
    title: 'Verified Health Guardians',
    desc: 'Every companion is background-checked, BLS-certified, and trained in clinical navigation — from check-ins to pharmacy queues.',
    color: 'teal',
  },
  {
    icon: Smartphone,
    title: 'Live Trip Dashboard',
    desc: 'Real-time checkpoints sent to your phone via WhatsApp and your sponsor dashboard — from pickup to safe return home.',
    color: 'blue',
  },
  {
    icon: Globe,
    title: 'Diaspora-First Payments',
    desc: 'Pay from anywhere: M-Pesa for local family, Visa/Mastercard or PayPal for diaspora sponsors — zero hidden fees.',
    color: 'amber',
  },
];

const steps = [
  {
    num: '01',
    icon: Calendar,
    title: 'Book & Pay Online',
    desc: 'Log in, enter appointment details, and pay securely in under 2 minutes.',
    color: 'teal',
  },
  {
    num: '02',
    icon: Users,
    title: 'Companion Dispatched',
    desc: 'A verified, background-checked medical companion is matched and dispatched.',
    color: 'blue',
  },
  {
    num: '03',
    icon: Navigation,
    title: 'Live Updates Sent',
    desc: 'Real-time WhatsApp and dashboard notifications at every checkpoint.',
    color: 'amber',
  },
  {
    num: '04',
    icon: FileCheck,
    title: 'Safe Return & Report',
    desc: 'Patient home safely. Clinical summary uploaded to your secure portal.',
    color: 'emerald',
  },
];

const testimonials = [
  {
    name: 'James Mwangi',
    location: 'London, UK',
    flag: '🇬🇧',
    quote: 'My mother\'s dialysis sessions used to terrify me from thousands of miles away. Ambucare gave me peace of mind I didn\'t think was possible. The WhatsApp updates are incredibly detailed.',
    rating: 5,
    service: 'Chronic Care Plan',
  },
  {
    name: 'Dr. Aisha Hassan',
    location: 'Dubai, UAE',
    flag: '🇦🇪',
    quote: 'Booked care for my elderly father in Nairobi within minutes from my phone. The companion was professional, warm, and even helped negotiate at the pharmacy. Worth every shilling.',
    rating: 5,
    service: 'Single Medical Escort',
  },
  {
    name: 'Peter & Grace Kamau',
    location: 'Toronto, Canada',
    flag: '🇨🇦',
    quote: 'We subscribed to the Diaspora Family Care plan for my in-laws. The monthly wellness reports and video call summaries make us feel like we\'re right there. Exceptional service.',
    rating: 5,
    service: 'Diaspora Family Plan',
  },
];

const colorMap = {
  teal: {
    icon: 'text-[#0F766E]',
    bg: 'bg-teal-50',
    num: 'text-[#0F766E] bg-teal-50',
    border: 'border-teal-100',
    dot: 'bg-[#0F766E]',
  },
  blue: {
    icon: 'text-[#0D5C75]',
    bg: 'bg-blue-50',
    num: 'text-[#0D5C75] bg-blue-50',
    border: 'border-blue-100',
    dot: 'bg-[#0D5C75]',
  },
  amber: {
    icon: 'text-[#B45309]',
    bg: 'bg-amber-50',
    num: 'text-[#B45309] bg-amber-50',
    border: 'border-amber-100',
    dot: 'bg-[#F59E0B]',
  },
  emerald: {
    icon: 'text-emerald-700',
    bg: 'bg-emerald-50',
    num: 'text-emerald-700 bg-emerald-50',
    border: 'border-emerald-100',
    dot: 'bg-emerald-600',
  },
};

// ── Component ─────────────────────────────────────────────────
export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (isHovered || isFocused || prefersReducedMotion) return;

    const interval = window.setInterval(() => {
      setCurrentSlide((slide) => (slide + 1) % heroSlides.length);
    }, 6500);

    return () => window.clearInterval(interval);
  }, [isHovered, isFocused, prefersReducedMotion]);

  const showPreviousSlide = () => {
    setCurrentSlide((slide) => (slide - 1 + heroSlides.length) % heroSlides.length);
  };

  const showNextSlide = () => {
    setCurrentSlide((slide) => (slide + 1) % heroSlides.length);
  };

  const handleSliderKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPreviousSlide();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showNextSlide();
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">

      {/* ═══════════════════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0A3D52]"
        role="region"
        aria-label="Featured care stories"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={handleSliderKeyDown}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setIsFocused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsFocused(false);
          }
        }}
      >
        {/* Cross-fading image layers keep slide changes calm and lightweight. */}
        {heroSlides.map((slide, index) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              currentSlide === index ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden="true"
          >
            <Image
              src={slide.image}
              alt=""
              fill
              priority={index === 0}
              loading={index === 0 ? undefined : 'lazy'}
              quality={75}
              sizes="100vw"
              className="object-cover object-[68%_center] sm:object-[65%_center]"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 pt-28 pb-20 md:pt-36 md:pb-28">
          {/* Top badge */}
          <div className="flex justify-start mb-8">
            <div className="glass w-fit max-w-full rounded-full px-4 py-2 flex items-center gap-2 text-xs sm:text-sm text-white border border-white/20">
              <Zap className="w-3.5 h-3.5 text-[#F59E0B]" />
              East Africa&apos;s Premier Medical Escort &amp; Care Service
              <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse" />
            </div>
          </div>

          {/* Headline */}
          <div className="text-left mb-8">
            <h1 className="max-w-4xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-6 drop-shadow-lg">
              Never Let Your
              <span className="block" style={{ color: '#F59E0B' }}>Loved Ones</span>
              Walk Into a Hospital Alone.
            </h1>
            <p className="text-lg md:text-xl text-white max-w-2xl leading-relaxed drop-shadow-md">
              Professional guardian care, clinical appointment facilitation, and live tracking
              for aging parents in Kenya — bridging the distance for Diaspora families worldwide.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row justify-start gap-4 mb-14">
            <Link
              href="/dashboard/bookings/new"
              id="hero-book-cta"
              className="btn-primary text-base py-4 px-8 justify-center"
            >
              Book a Companion in 2 Minutes
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/how-it-works"
              id="hero-how-cta"
              className="btn-secondary text-base py-4 px-8 justify-center"
            >
              See How It Works
            </Link>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl p-4 text-center border border-white/20 bg-black/30 backdrop-blur-md">
                <div className="text-2xl md:text-3xl font-extrabold text-white mb-1">{s.value}</div>
                <div className="text-xs text-white font-medium">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-start gap-3" aria-label="Slide controls">
            <button
              type="button"
              onClick={showPreviousSlide}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-1" role="group" aria-label="Choose a slide">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => setCurrentSlide(index)}
                  className="flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  aria-label={`Show slide ${index + 1}: ${slide.label}`}
                  aria-current={currentSlide === index ? 'true' : undefined}
                >
                  <span
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      currentSlide === index ? 'w-7 bg-white' : 'w-2.5 bg-white/60'
                    }`}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={showNextSlide}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="sr-only" aria-live="polite" aria-atomic="true">
              Slide {currentSlide + 1} of {heroSlides.length}: {heroSlides[currentSlide].label}
            </span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          DIASPORA TRUST STRIP
      ═══════════════════════════════════════════════════════ */}
      <section className="py-8 border-y border-slate-100 bg-white overflow-hidden">
        <div className="text-center mb-4">
          <p className="text-xs uppercase tracking-widest font-bold text-slate-400">
            Trusted by Kenyan families living in
          </p>
        </div>
        <div className="relative">
          <div
            className="flex gap-8 items-center"
            style={{
              animation: 'ticker 20s linear infinite',
              width: 'max-content',
            }}
          >
            {[...diasporaCountries, ...diasporaCountries].map((c, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-slate-50 border border-slate-100 shrink-0"
              >
                <span className="text-2xl">{c.flag}</span>
                <span className="text-sm font-semibold text-slate-600 whitespace-nowrap">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          WHO IS THIS FOR — DUAL SELECTOR
      ═══════════════════════════════════════════════════════ */}
      <section className="section-padding bg-[#F8FAFC]">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="tag-teal mb-4">Who We Serve</span>
            <h2 className="section-headline mt-4">Who Are You Booking For?</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Card 1 */}
            <Link
              href="/dashboard/bookings/new?type=diaspora"
              id="selector-diaspora"
              className="card-premium p-8 group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0D5C75] to-[#0F766E] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Globe className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0D5C75] mb-2">
                I&apos;m Abroad, Booking for a Parent in Kenya
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-5">
                Pay internationally via card or PayPal. Get live WhatsApp and dashboard updates while your parent is cared for locally.
              </p>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] group-hover:gap-3 transition-all">
                Start Diaspora Booking <ChevronRight className="w-4 h-4" />
              </div>
            </Link>

            {/* Card 2 */}
            <Link
              href="/dashboard/bookings/new?type=local"
              id="selector-local"
              className="card-premium p-8 group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <HeartHandshake className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0D5C75] mb-2">
                I&apos;m in Kenya, Booking for Myself or Family
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-5">
                Pay via M-Pesa or card. Book a trusted medical companion for today, tomorrow, or a recurring schedule.
              </p>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-[#B45309] group-hover:gap-3 transition-all">
                Start Local Booking <ChevronRight className="w-4 h-4" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          HOW IT WORKS — 4-STEP PREVIEW
      ═══════════════════════════════════════════════════════ */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center mb-14">
            <span className="tag-amber mb-4">Simple Process</span>
            <h2 className="section-headline mt-4">Care Arranged in 4 Simple Steps</h2>
            <p className="section-subtext mt-3 max-w-xl mx-auto">
              Whether coordinating from London or Nairobi, booking takes under 3 minutes.
            </p>
          </div>

          {/* Desktop: horizontal stepper */}
          <div className="hidden md:grid grid-cols-4 gap-4 relative mb-10">
            {/* Connecting line */}
            <div className="absolute top-7 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#0F766E] via-[#0D5C75] via-[#F59E0B] to-emerald-600" />

            {steps.map((step) => {
              const c = colorMap[step.color as keyof typeof colorMap];
              const Icon = step.icon;
              return (
                <div key={step.num} className="flex flex-col items-center text-center px-3">
                  <div className={`relative z-10 w-14 h-14 rounded-2xl ${c.bg} border-2 ${c.border} flex items-center justify-center mb-5 shadow-sm`}>
                    <Icon className={`w-6 h-6 ${c.icon}`} />
                    <span className={`absolute -top-2 -right-2 text-[10px] font-black ${c.num} px-1.5 py-0.5 rounded-full`}>
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-bold text-[#0D5C75] mb-1.5">{step.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Mobile: vertical list */}
          <div className="md:hidden space-y-4">
            {steps.map((step) => {
              const c = colorMap[step.color as keyof typeof colorMap];
              const Icon = step.icon;
              return (
                <div key={step.num} className="flex gap-4 items-start card-premium p-5">
                  <div className={`w-12 h-12 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center shrink-0`}>
                    <Icon className={`w-5 h-5 ${c.icon}`} />
                  </div>
                  <div>
                    <div className={`text-xs font-bold ${c.icon} mb-0.5`}>Step {step.num}</div>
                    <h3 className="font-bold text-[#0D5C75] mb-1">{step.title}</h3>
                    <p className="text-slate-500 text-sm">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link href="/how-it-works" className="btn-teal inline-flex">
              See Full Walkthrough <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          WHY AMBUCARE — 3 FEATURE CARDS
      ═══════════════════════════════════════════════════════ */}
      <section className="section-padding bg-[#F8FAFC]">
        <div className="section-container">
          <div className="text-center mb-14">
            <span className="tag-teal mb-4">Why Ambucare</span>
            <h2 className="section-headline mt-4">What Makes Us Different</h2>
            <p className="section-subtext mt-3 max-w-xl mx-auto">
              We combine clinical rigor with deep human empathy — so you can trust us completely.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f) => {
              const c = colorMap[f.color as keyof typeof colorMap];
              const Icon = f.icon;
              return (
                <div key={f.title} className="card-premium p-8 group">
                  <div className={`w-14 h-14 rounded-2xl ${c.bg} border ${c.border} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-7 h-7 ${c.icon}`} />
                  </div>
                  <h3 className="text-xl font-bold text-[#0D5C75] mb-3">{f.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{f.desc}</p>
                  <div className={`mt-5 h-0.5 w-0 group-hover:w-full transition-all duration-500 ${c.dot}`} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════════════════════ */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center mb-14">
            <span className="tag-teal mb-4">Family Stories</span>
            <h2 className="section-headline mt-4">What Diaspora Families Say</h2>
            <p className="section-subtext mt-3">Real experiences from families we&apos;ve served across the world.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card-premium p-7 flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                  ))}
                </div>
                {/* Quote */}
                <blockquote className="text-slate-600 leading-relaxed text-sm flex-1 mb-6">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                {/* Footer */}
                <div className="flex items-center gap-3 pt-5 border-t border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0D5C75] to-[#0F766E] flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-[#0D5C75] text-sm truncate">{t.name}</div>
                    <div className="text-xs text-slate-400 flex items-center gap-1">
                      {t.flag} {t.location}
                    </div>
                  </div>
                  <span className="text-xs bg-teal-50 text-[#0F766E] font-semibold px-2 py-1 rounded-lg shrink-0">
                    {t.service}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          PRICING TEASER
      ═══════════════════════════════════════════════════════ */}
      <section className="section-padding bg-[#F8FAFC]">
        <div className="section-container">
          <div className="text-center mb-14">
            <span className="tag-teal mb-4">Transparent Pricing</span>
            <h2 className="section-headline mt-4">Simple Plans, No Hidden Fees</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="card-premium p-8">
              <h3 className="text-lg font-bold text-[#0D5C75] mb-1">Single Escort</h3>
              <p className="text-slate-400 text-sm mb-6">One-off checkups & clinic visits</p>
              <div className="text-4xl font-extrabold text-[#0D5C75] mb-6">
                KES 3,500 <span className="text-sm font-normal text-slate-400">/ trip</span>
              </div>
              <ul className="space-y-2.5 mb-8">
                {['Door-to-door escort', 'WhatsApp live updates', 'Clinical summary report'].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="btn-teal w-full justify-center text-sm py-3">
                Book Single Trip
              </Link>
            </div>

            <div className="card-premium p-8 border-2 border-[#0D5C75] relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-[#F59E0B] text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                Most Popular
              </div>
              <h3 className="text-lg font-bold text-[#0D5C75] mb-1">Diaspora Family Plan</h3>
              <p className="text-slate-400 text-sm mb-6">Full oversight from abroad</p>
              <div className="text-4xl font-extrabold text-[#0D5C75] mb-6">
                $150 <span className="text-sm font-normal text-slate-400">/ month</span>
              </div>
              <ul className="space-y-2.5 mb-8">
                {['Unlimited coordination', 'Monthly wellness checkups', '24/7 dedicated support', 'Multi-currency billing'].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="btn-primary w-full justify-center text-sm py-3">
                Start Diaspora Plan
              </Link>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link href="/pricing" className="text-sm font-semibold text-[#0D5C75] hover:text-[#0F766E] underline-offset-4 hover:underline transition-colors">
              View all plans including Chronic Care →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          WHATSAPP CTA BANNER
      ═══════════════════════════════════════════════════════ */}
      <section
        className="relative py-20 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0D5C75 0%, #0F766E 100%)' }}
      >
        <div className="absolute inset-0 hero-grid-pattern opacity-50" />
        <div className="absolute -top-12 -left-12 w-56 h-56 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #22D3EE, transparent)' }} />
        <div className="absolute -bottom-12 -right-12 w-72 h-72 rounded-full opacity-15 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F59E0B, transparent)' }} />

        <div className="relative z-10 section-container text-center">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-teal-200 text-sm mb-6 border border-white/20">
            <Clock className="w-4 h-4" />
            24/7 Dispatch Available
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
            Ready to Arrange Care<br />for Your Loved One?
          </h2>
          <p className="text-teal-100 text-lg mb-10 max-w-xl mx-auto">
            Chat with our team on WhatsApp for instant answers, or book directly online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/254700000000?text=Hello%20Ambucare%2C%20I%20would%20like%20to%20arrange%20medical%20escort%20care."
              target="_blank"
              rel="noopener noreferrer"
              id="cta-whatsapp"
              className="flex items-center justify-center gap-2.5 bg-[#25D366] text-white font-bold px-8 py-4 rounded-xl hover:bg-[#1DB954] transition-colors text-base shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp Now
            </a>
            <Link
              href="/dashboard/bookings/new"
              id="cta-book-banner"
              className="btn-primary text-base py-4 px-8 justify-center"
            >
              Book Online in 2 Minutes
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}