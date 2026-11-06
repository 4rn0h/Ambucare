/**
 * Ambucare Kenya - Public Pages Code Implementation
 * 
 * Stack: Next.js (App Router) + Tailwind CSS + Lucide Icons
 * Color Palette:
 *   - Primary (Teal Blue): #0D5C75
 *   - Secondary (Forest Teal): #0F766E
 *   - Accent (Warm Amber): #F59E0B
 *   - Background (Slate Tint): #F8FAFC
 *   - Text Primary (Charcoal): #0F172A
 */

// ==============================================================================
// 1. HOME PAGE: apps/web/src/app/(public)/page.tsx
// ==============================================================================

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  HeartHandshake, 
  MapPin, 
  Clock, 
  PhoneCall, 
  CheckCircle2, 
  ArrowRight, 
  Users, 
  Globe2, 
  MessageSquare,
  Sparkles,
  Award
} from 'lucide-react';

export default function HomePage() {
  const [bookingType, setBookingType] = useState<'diaspora' | 'local'>('diaspora');

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-[#0D5C75] flex items-center justify-center text-white font-bold text-xl shadow-md">
              A
            </div>
            <span className="text-2xl font-bold tracking-tight text-[#0D5C75]">
              Ambucare<span className="text-[#F59E0B]">.</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 font-medium text-slate-600">
            <Link href="/" className="text-[#0D5C75] font-semibold">Home</Link>
            <Link href="/about" className="hover:text-[#0D5C75] transition-colors">About Us</Link>
            <Link href="/services" className="hover:text-[#0D5C75] transition-colors">Services & Pricing</Link>
            <Link href="/contact" className="hover:text-[#0D5C75] transition-colors">Contact</Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link 
              href="/login" 
              className="text-[#0D5C75] font-semibold px-4 py-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              Sign In
            </Link>
            <Link 
              href="/bookings/new" 
              className="bg-[#F59E0B] hover:bg-[#d98a08] text-slate-950 font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-all hover:shadow-md flex items-center gap-2"
            >
              Book Companion <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden bg-gradient-to-b from-slate-50 to-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F766E]/10 text-[#0F766E] font-medium text-sm border border-[#0F766E]/20">
                <Globe2 className="w-4 h-4" />
                <span>Dedicated Care for Diaspora & Local Families</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] tracking-tight leading-[1.15]">
                Never Let Your Loved Ones Walk Into a Hospital <span className="text-[#0D5C75]">Alone.</span>
              </h1>

              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
                Professional, vetted medical companions to pick up your aging parents, guide them through hospital clinic appointments, collect prescriptions, and deliver live WhatsApp updates directly to you.
              </p>

              {/* Dual Selector & CTA */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-lg max-w-xl space-y-4">
                <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                  <button
                    onClick={() => setBookingType('diaspora')}
                    className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                      bookingType === 'diaspora' 
                        ? 'bg-[#0D5C75] text-white shadow-sm' 
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    🌍 Booking from Diaspora
                  </button>
                  <button
                    onClick={() => setBookingType('local')}
                    className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                      bookingType === 'local' 
                        ? 'bg-[#0D5C75] text-white shadow-sm' 
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    🇰🇪 Booking Locally in Kenya
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/bookings/new"
                    className="flex-1 bg-[#F59E0B] hover:bg-[#d98a08] text-slate-950 text-center font-bold py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-base"
                  >
                    {bookingType === 'diaspora' ? 'Book Parent Companion' : 'Schedule Medical Escort'}
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <a
                    href="https://wa.me/254700000000"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#0F766E]/10 hover:bg-[#0F766E]/20 text-[#0F766E] font-semibold py-3.5 px-5 rounded-xl border border-[#0F766E]/20 transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-5 h-5 text-[#0F766E]" />
                    WhatsApp Us
                  </a>
                </div>
              </div>

              {/* Diaspora Trust Badge */}
              <div className="pt-4 flex items-center gap-4 text-sm text-slate-500 border-t border-slate-200/80">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-[#0D5C75] text-white flex items-center justify-center text-xs font-bold border-2 border-white">UK</div>
                  <div className="w-8 h-8 rounded-full bg-[#0F766E] text-white flex items-center justify-center text-xs font-bold border-2 border-white">US</div>
                  <div className="w-8 h-8 rounded-full bg-[#F59E0B] text-slate-950 flex items-center justify-center text-xs font-bold border-2 border-white">AU</div>
                </div>
                <p>Trusted by <span className="font-bold text-slate-800">500+ Kenyan families</span> across UK, USA, EU, and Gulf.</p>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="aspect-[4/5] rounded-3xl bg-slate-200 overflow-hidden shadow-2xl border-4 border-white relative">
                  {/* Placeholder imagery overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent z-10" />
                  <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-[#0D5C75] flex items-center gap-1.5 shadow-sm">
                    <ShieldCheck className="w-4 h-4 text-[#0F766E]" /> Vetted Caregivers
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 z-20 text-white space-y-2">
                    <div className="inline-block px-2.5 py-1 rounded-md bg-[#F59E0B] text-slate-950 text-xs font-extrabold uppercase tracking-wide">
                      Live Updates
                    </div>
                    <p className="text-sm font-medium opacity-90">
                      &ldquo;Ambucare picked up mom from Kilimani, accompanied her through Nairobi Hospital dialysis, and dropped her home safely.&rdquo;
                    </p>
                    <p className="text-xs text-slate-300 font-bold">— Jane M., London</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3-Step How It Works */}
      <section className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <h2 className="text-xs font-extrabold text-[#0F766E] uppercase tracking-widest">Peace of Mind in 3 Steps</h2>
            <p className="text-3xl font-extrabold text-[#0F172A] sm:text-4xl">How Ambucare Protects Your Family</p>
            <p className="text-slate-600">We bridge the geographic gap with empathetic care and real-time visibility.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            
            {/* Step 1 */}
            <div className="bg-[#F8FAFC] p-8 rounded-2xl border border-slate-200 relative hover:border-[#0D5C75]/40 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#0D5C75]/10 text-[#0D5C75] font-extrabold text-xl flex items-center justify-center mb-6 group-hover:bg-[#0D5C75] group-hover:text-white transition-colors">
                1
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-2">Schedule & Pay Online</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Book appointment escort services from anywhere worldwide. Pay seamlessly in USD/GBP via card or in KSh via M-Pesa.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-[#F8FAFC] p-8 rounded-2xl border border-slate-200 relative hover:border-[#0F766E]/40 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#0F766E]/10 text-[#0F766E] font-extrabold text-xl flex items-center justify-center mb-6 group-hover:bg-[#0F766E] group-hover:text-white transition-colors">
                2
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-2">Escort & Live Updates</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Our certified nurse or caregiver picks up your parent, navigates hospital queues, collects prescriptions, and sends WhatsApp check-ins.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-[#F8FAFC] p-8 rounded-2xl border border-slate-200 relative hover:border-[#F59E0B]/40 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/10 text-[#F59E0B] font-extrabold text-xl flex items-center justify-center mb-6 group-hover:bg-[#F59E0B] group-hover:text-slate-950 transition-colors">
                3
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-2">Safe Return & Summary</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We return your loved one safely home and upload doctor instructions, medication details, and vitals to your portal.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0F172A] text-slate-300 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <span className="text-2xl font-bold text-white tracking-tight">Ambucare<span className="text-[#F59E0B]">.</span></span>
            <p className="text-sm text-slate-400">Dignified medical escort, guardian care, and palliative logistics across Kenya.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">Services</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/services" className="hover:text-white">Guardian Escort</Link></li>
              <li><Link href="/services" className="hover:text-white">Chronic Care Escort</Link></li>
              <li><Link href="/services" className="hover:text-white">Home Palliative Care</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">Company</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact & Support</Link></li>
              <li><Link href="/legal/privacy" className="hover:text-white">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">Emergency Hotlines</h4>
            <p className="text-xs text-slate-400 mb-2">Available 24/7 for active dispatch support:</p>
            <p className="text-lg font-bold text-[#F59E0B]">+254 (0) 700 000 000</p>
          </div>
        </div>
      </footer>
    </div>
  );
}


// ==============================================================================
// 2. ABOUT PAGE: apps/web/src/app/(public)/about/page.tsx
// ==============================================================================

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans">
      {/* Header Banner */}
      <section className="bg-[#0D5C75] text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
            Our Mission & Reality
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Bridging Distance to Restore Family Dignity
          </h1>
          <p className="text-slate-200 max-w-2xl mx-auto text-base md:text-lg">
            We exist so no patient in Kenya ever faces a daunting medical appointment alone, abandoned, or unsupported.
          </p>
        </div>
      </section>

      {/* Story & Problem Context */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-[#0F172A]">The Modern Family Challenge</h2>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                Economic shifts and global migration mean adult children are often miles away from home—whether living in the diaspora or busy working long hours in Kenya’s urban centers.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                When chronic illness or age strikes, parents are forced to navigate crowded hospital halls, long queues, and complex pharmacy instructions alone. Abandoned patients during clinical visits is a heartbreaking reality we refuse to accept.
              </p>
            </div>
            <div className="bg-[#F8FAFC] p-8 rounded-2xl border-l-4 border-[#0D5C75] shadow-sm space-y-3">
              <p className="text-[#0D5C75] font-bold text-lg">&ldquo;The shrewd economy forces everyone out to earn a living. Ambucare bridges this gap to keep families healthy and productive.&rdquo;</p>
              <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">— Founding Vision, Ambucare Kenya</p>
            </div>
          </div>

          {/* Safety & Rigor Standards */}
          <div className="pt-12 border-t border-slate-200">
            <h2 className="text-2xl font-bold text-[#0F172A] text-center mb-10">Our Safety & Quality Standards</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              
              <div className="p-6 rounded-xl bg-[#F8FAFC] border border-slate-200 text-center space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#0D5C75]/10 text-[#0D5C75] mx-auto flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#0F172A]">Vetted Caregivers</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Rigorous background checks, Nursing Council registration checks, and mandatory police clearance for all field staff.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#F8FAFC] border border-slate-200 text-center space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#0F766E]/10 text-[#0F766E] mx-auto flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#0F172A]">Clinical Standard</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Trained in Basic Life Support (BLS), elderly empathy protocols, and patient handling for chronic conditions.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#F8FAFC] border border-slate-200 text-center space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/10 text-[#F59E0B] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#0F172A]">Data Compliance</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Fully compliant with Kenya’s Data Protection Act (2019). Medical summaries are consent-gated and end-to-end protected.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
}


// ==============================================================================
// 3. SERVICES PAGE: apps/web/src/app/(public)/services/page.tsx
// ==============================================================================

export function ServicesPage() {
  const [hours, setHours] = useState<number>(4);
  const [tier, setTier] = useState<'standard' | 'chronic'>('standard');

  const estimatedCost = tier === 'standard' ? hours * 1200 : hours * 1800;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-extrabold text-[#0D5C75] uppercase tracking-widest">Our Offerings</span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Professional Medical Escort & Care Services</h1>
          <p className="text-slate-600">Tailored support packages designed for one-off visits or long-term chronic treatment schedules.</p>
        </div>

        {/* Service Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Service 1 */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-[#0D5C75]/10 text-[#0D5C75] flex items-center justify-center font-bold">
              01
            </div>
            <h3 className="text-xl font-bold text-[#0F172A]">Guardian Medical Escort</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Complete appointment accompaniment. Caregiver picks patient from home, manages hospital queue, records doctor notes, and returns patient home.
            </p>
            <ul className="text-xs text-slate-600 space-y-2 pt-2">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#0F766E]" /> Door-to-door transport coordination</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#0F766E]" /> Pharmacy receipt verification</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#0F766E]" /> Real-time WhatsApp checkpoints</li>
            </ul>
          </div>

          {/* Service 2 */}
          <div className="bg-white p-8 rounded-2xl border-2 border-[#0D5C75] shadow-md space-y-4 relative">
            <div className="absolute -top-3 right-6 bg-[#F59E0B] text-slate-950 font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider">
              Most Popular for Diaspora
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center font-bold">
              02
            </div>
            <h3 className="text-xl font-bold text-[#0F172A]">Chronic Treatment Package</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Subscription packages for regular, recurring visits such as Dialysis, Chemotherapy, Radiotherapy, or routine Physiotherapy sessions.
            </p>
            <ul className="text-xs text-slate-600 space-y-2 pt-2">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#0F766E]" /> Assigned dedicated primary caregiver</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#0F766E]" /> Scheduled monthly recurring bookings</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#0F766E]" /> Consolidated clinical monthly PDF logs</li>
            </ul>
          </div>

          {/* Service 3 */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/10 text-[#F59E0B] flex items-center justify-center font-bold">
              03
            </div>
            <h3 className="text-xl font-bold text-[#0F172A]">Home Care & Palliative Support</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              In-home caregiver support, post-hospital discharge assistance, medication administration management, and routine vital sign tracking.
            </p>
            <ul className="text-xs text-slate-600 space-y-2 pt-2">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#0F766E]" /> In-home vital checks</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#0F766E]" /> Post-discharge rehabilitation care</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#0F766E]" /> Direct hotline to medical dispatch</li>
            </ul>
          </div>

        </div>

        {/* Pricing Calculator */}
        <div className="bg-[#0D5C75] text-white rounded-3xl p-8 md:p-12 shadow-xl">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            
            <div className="md:col-span-7 space-y-4">
              <span className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider">Transparent Estimator</span>
              <h2 className="text-2xl md:text-3xl font-bold">Estimate Service Cost</h2>
              <p className="text-slate-200 text-sm">Select service type and estimated hospital duration to view transparent pricing.</p>

              <div className="space-y-4 pt-4">
                <div>
                  <label className="block text-xs font-semibold mb-2">Service Package</label>
                  <div className="grid grid-cols-2 gap-2 max-w-md">
                    <button
                      onClick={() => setTier('standard')}
                      className={`py-2 px-3 text-xs font-bold rounded-lg border transition-all ${
                        tier === 'standard' ? 'bg-white text-[#0D5C75] border-white' : 'border-white/20 hover:bg-white/10'
                      }`}
                    >
                      Standard Escort
                    </button>
                    <button
                      onClick={() => setTier('chronic')}
                      className={`py-2 px-3 text-xs font-bold rounded-lg border transition-all ${
                        tier === 'chronic' ? 'bg-white text-[#0D5C75] border-white' : 'border-white/20 hover:bg-white/10'
                      }`}
                    >
                      Chronic Treatment Escort
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-2">Estimated Duration: {hours} Hours</label>
                  <input
                    type="range"
                    min={2}
                    max={8}
                    value={hours}
                    onChange={(e) => setHours(Number(e.target.value))}
                    className="w-full max-w-md accent-[#F59E0B]"
                  />
                </div>
              </div>
            </div>

            <div className="md:col-span-5 bg-white text-[#0F172A] p-6 rounded-2xl shadow-lg text-center space-y-4">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Estimated Total</span>
              <div className="text-4xl font-extrabold text-[#0D5C75]">
                KES {estimatedCost.toLocaleString()}
              </div>
              <p className="text-xs text-slate-500">Includes caregiver escort, pickup, and live WhatsApp updates.</p>
              <Link
                href="/bookings/new"
                className="block w-full bg-[#F59E0B] hover:bg-[#d98a08] text-slate-950 font-bold py-3 rounded-xl transition-colors text-sm"
              >
                Proceed to Book
              </Link>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}


// ==============================================================================
// 4. CONTACT PAGE: apps/web/src/app/(public)/contact/page.tsx
// ==============================================================================

export function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#0F172A]">Get in Touch with Ambucare</h1>
          <p className="text-slate-600 text-sm md:text-base">
            Whether you have questions about custom care plans or need immediate dispatch assistance, our team is available 24/7.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          
          {/* WhatsApp Card */}
          <a
            href="https://wa.me/254700000000"
            target="_blank"
            rel="noreferrer"
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-[#0F766E] transition-all text-center space-y-3 group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#0F766E]/10 text-[#0F766E] mx-auto flex items-center justify-center group-hover:bg-[#0F766E] group-hover:text-white transition-colors">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-[#0F172A]">WhatsApp Support</h3>
            <p className="text-xs text-slate-500">Fastest response for Diaspora sponsors asking booking questions.</p>
            <span className="inline-block text-xs font-bold text-[#0F766E]">Chat on WhatsApp &rarr;</span>
          </a>

          {/* 24/7 Dispatch Phone */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0D5C75]/10 text-[#0D5C75] mx-auto flex items-center justify-center">
              <PhoneCall className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-[#0F172A]">Dispatch Desk</h3>
            <p className="text-xs text-slate-500">Direct hotline for live trip updates and emergency escalations.</p>
            <p className="text-sm font-extrabold text-[#0D5C75]">+254 (0) 700 000 000</p>
          </div>

          {/* Office Location */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/10 text-[#F59E0B] mx-auto flex items-center justify-center">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-[#0F172A]">Nairobi Office</h3>
            <p className="text-xs text-slate-500">Main operations desk for partner hospital coordination.</p>
            <p className="text-xs font-semibold text-slate-700">Upper Hill Medical Centre, Nairobi, Kenya</p>
          </div>

        </div>

      </div>
    </div>
  );
}
```

***

### Summary of What Was Generated
1. **`HomePage` (`/`)**: Features the hero banner, dual target selector (*Diaspora* vs. *Local*), trust badges, 3-step timeline, and footer.
2. **`AboutPage` (`/about`)**: Covers the business problem, mission context, and safety verification standards.
3. **`ServicesPage` (`/services`)**: Provides an interactive service card grid and an estimate calculator (`estimatedCost`).
4. **`ContactPage` (`/contact`)**: Displays multi-channel contact links (WhatsApp support, dispatch phone, office address).