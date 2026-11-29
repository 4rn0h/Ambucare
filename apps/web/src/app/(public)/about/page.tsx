// apps/web/src/app/(public)/about/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, HeartHandshake, Users, Award, Lock, FileText } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Navigation Header */}
      {/*<header className="flex justify-between items-center px-8 py-4 bg-white border-b border-slate-200">
        <Link href="/" className="text-2xl font-bold text-[#0D5C75]">Ambucare Kenya</Link>
        <nav className="hidden md:flex gap-6 font-medium text-slate-600">
          <Link href="/about" className="text-[#0D5C75] font-semibold">About</Link>
          <Link href="/services" className="hover:text-[#0D5C75]">Services</Link>
          <Link href="/how-it-works" className="hover:text-[#0D5C75]">How It Works</Link>
          <Link href="/contact" className="hover:text-[#0D5C75]">Contact</Link>
        </nav>
        <Link href="/login" className="bg-[#F59E0B] text-white px-5 py-2.5 rounded-lg font-semibold shadow hover:bg-amber-600 transition">
          Client Portal
        </Link>
      </header>

      {/* Hero Section */}
      <section className="px-8 py-16 max-w-5xl mx-auto text-center">
        <span className="bg-teal-100 text-[#0F766E] text-sm font-semibold px-3 py-1 rounded-full">
          Our Mission & Story
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#0D5C75] mt-4 leading-tight">
          Bridging Distance and Preserving Dignity in Healthcare
        </h1>
        <p className="mt-4 text-slate-600 text-lg max-w-3xl mx-auto">
          The shrewd modern economy compels families to step out and earn, often leaving aging parents or sick relatives without a consistent escort for critical medical appointments[cite: 2]. Ambucare was built to bridge this gap.
        </p>
      </section>

      <figure className="relative mx-auto h-64 w-[calc(100%-3rem)] max-w-5xl overflow-hidden rounded-3xl shadow-lg md:h-[26rem]">
        <Image
          src="/about/about_team.jpg"
          alt="A care professional supporting an older adult"
          fill
          sizes="(max-width: 768px) 100vw, 1024px"
          className="object-cover"
        />
      </figure>

      {/* Core Values & Pillars */}
      <section className="px-8 py-12 max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <div className="w-12 h-12 bg-teal-50 text-[#0F766E] rounded-xl flex items-center justify-center mb-6">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-[#0D5C75] mb-2">Guardian Care</h3>
          <p className="text-slate-600">
            We pick up patients from their doorstep, guide them step-by-step through clinical appointments, manage pharmacy queues, and drop them safely back home[cite: 1, 2].
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <div className="w-12 h-12 bg-blue-50 text-[#0D5C75] rounded-xl flex items-center justify-center mb-6">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-[#0D5C75] mb-2">Rigorous Verification</h3>
          <p className="text-slate-600">
            Every companion and caregiver undergoes thorough background checks, professional vetting, and First Aid/BLS training to ensure absolute safety.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <div className="w-12 h-12 bg-amber-50 text-[#F59E0B] rounded-xl flex items-center justify-center mb-6">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-[#0D5C75] mb-2">Data Privacy & Consent</h3>
          <p className="text-slate-600">
            Fully compliant with the Kenya Data Protection Act. Patient health logs and notes are encrypted, and access is strictly governed by verified family consent.
          </p>
        </div>
      </section>

      {/* Team / Leadership Note */}
      <section className="px-8 py-16 bg-white border-t border-slate-200 mt-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#0D5C75] mb-4">Backed by Logistics & Healthcare Expertise</h2>
          <p className="text-slate-600 text-lg mb-8">
            Founded by seasoned logistics leaders and healthcare advocates in East Africa, Ambucare blends corporate supply chain reliability with deep human empathy.
          </p>
          <Link href="/contact" className="bg-[#0D5C75] text-white px-8 py-3.5 rounded-xl font-semibold shadow hover:bg-cyan-900 transition inline-block">
            Get in Touch With Our Team
          </Link>
        </div>
      </section>
    </div>
  );
}