// apps/web/src/app/(public)/pricing/page.tsx
import Link from 'next/link';
import { Check, Shield, Globe } from 'lucide-react';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <header className="flex justify-between items-center px-8 py-4 bg-white border-b border-slate-200">
        <Link href="/" className="text-2xl font-bold text-[#0D5C75]">Ambucare Kenya</Link>
        <nav className="hidden md:flex gap-6 font-medium text-slate-600">
          <Link href="/about" className="hover:text-[#0D5C75]">About</Link>
          <Link href="/services" className="hover:text-[#0D5C75]">Services</Link>
          <Link href="/pricing" className="text-[#0D5C75] font-semibold">Pricing</Link>
          <Link href="/contact" className="hover:text-[#0D5C75]">Contact</Link>
        </nav>
        <Link href="/login" className="bg-[#F59E0B] text-white px-5 py-2.5 rounded-lg font-semibold shadow hover:bg-amber-600 transition">
          Book Now
        </Link>
      </header>

      <section className="px-8 py-16 max-w-4xl mx-auto text-center">
        <span className="bg-teal-100 text-[#0F766E] text-sm font-semibold px-3 py-1 rounded-full">
          Transparent Care Plans
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#0D5C75] mt-4 leading-tight">
          Simple, Predictable Pricing for Local & Diaspora Families
        </h1>
        <p className="mt-4 text-slate-600 text-lg">
          No hidden fees. Pay per trip or subscribe for routine chronic care management.
        </p>
      </section>

      <section className="px-8 py-12 max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        
        {/* Tier 1 */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-[#0D5C75] mb-2">Single Escort</h3>
            <p className="text-slate-500 text-sm mb-6">Ideal for one-off checkups, diagnostics, or clinic visits.</p>
            <div className="text-3xl font-extrabold text-[#0D5C75] mb-6">KES 3,500 <span className="text-sm font-normal text-slate-500">/ trip</span></div>
            <ul className="space-y-3 text-slate-600 text-sm">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0F766E]" /> Door-to-door escort</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0F766E]" /> Hospital queue guidance</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0F766E]" /> Real-time WhatsApp updates</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0F766E]" /> Post-trip summary log</li>
            </ul>
          </div>
          <Link href="/login" className="mt-8 block text-center bg-slate-100 text-[#0D5C75] font-semibold py-3 rounded-xl hover:bg-slate-200 transition">
            Book Single Trip
          </Link>
        </div>

        {/* Tier 2 (Featured) */}
        <div className="bg-white p-8 rounded-2xl shadow-md border-2 border-[#0D5C75] flex flex-col justify-between relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#F59E0B] text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
            Most Popular
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#0D5C75] mb-2">Chronic Care Pass</h3>
            <p className="text-slate-500 text-sm mb-6">For recurring dialysis, chemo, or physiotherapy visits.</p>
            <div className="text-3xl font-extrabold text-[#0D5C75] mb-6">KES 12,000 <span className="text-sm font-normal text-slate-500">/ month</span></div>
            <ul className="space-y-3 text-slate-600 text-sm">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0F766E]" /> Up to 4 escorted trips / month</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0F766E]" /> Dedicated primary companion</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0F766E]" /> Pharmacy prescription pickups</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0F766E]" /> Priority dispatch pairing</li>
            </ul>
          </div>
          <Link href="/login" className="mt-8 block text-center bg-[#0D5C75] text-white font-semibold py-3 rounded-xl hover:bg-cyan-900 transition">
            Subscribe Now
          </Link>
        </div>

        {/* Tier 3 */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-[#0D5C75] mb-2">Diaspora Family Care</h3>
            <p className="text-slate-500 text-sm mb-6">Comprehensive oversight for aging parents from abroad.</p>
            <div className="text-3xl font-extrabold text-[#0D5C75] mb-6">$150 <span className="text-sm font-normal text-slate-500">/ month</span></div>
            <ul className="space-y-3 text-slate-600 text-sm">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0F766E]" /> Unlimited monthly coordination</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0F766E]" /> Monthly wellness home checkups</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0F766E]" /> Multi-currency card billing</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0F766E]" /> 24/7 dedicated support desk</li>
            </ul>
          </div>
          <Link href="/login" className="mt-8 block text-center bg-slate-100 text-[#0D5C75] font-semibold py-3 rounded-xl hover:bg-slate-200 transition">
            Choose Diaspora Plan
          </Link>
        </div>

      </section>
    </div>
  );
}