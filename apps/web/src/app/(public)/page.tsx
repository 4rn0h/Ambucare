// apps/web/src/app/(public)/page.tsx

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Hero Section */}
      <section className="bg-[#0D5C75] text-white py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="bg-[#0F766E] text-xs uppercase tracking-widest px-3 py-1 rounded-full font-semibold">
            East Africa's Premier Medical Escort & Care
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mt-4 mb-6 leading-tight">
            Never Let Your Loved Ones Walk Into a Hospital Alone.
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl mx-auto">
            Professional guardian care, clinical appointment facilitation, and live tracking for aging parents in Kenya—bridging the distance for international diaspora families.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/dashboard/bookings/new"
              className="bg-[#F59E0B] text-slate-950 font-bold px-8 py-4 rounded-lg shadow-lg hover:bg-amber-500 transition"
            >
              Book a Companion Now
            </Link>
            <Link 
              href="/services"
              className="bg-transparent border border-white text-white font-semibold px-8 py-4 rounded-lg hover:bg-white/10 transition"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Trust & Features Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Why Families Trust Ambucare</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-teal-50 text-[#0F766E] rounded-lg flex items-center justify-center font-bold text-xl mb-4">01</div>
            <h3 className="text-xl font-semibold mb-2">Trained Health Guardians</h3>
            <p className="text-slate-600">Certified companions who guide patients through check-ins, doctors' notes, and pharmacy clearances.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-teal-50 text-[#0F766E] rounded-lg flex items-center justify-center font-bold text-xl mb-4">02</div>
            <h3 className="text-xl font-semibold mb-2">Live Trip Timeline</h3>
            <p className="text-slate-600">Real-time status checkpoints sent straight to your phone via WhatsApp and the sponsor dashboard.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-teal-50 text-[#0F766E] rounded-lg flex items-center justify-center font-bold text-xl mb-4">03</div>
            <h3 className="text-xl font-semibold mb-2">Diaspora & Local Pay</h3>
            <p className="text-slate-600">Seamless payment integration supporting M-Pesa for local family and international cards for diaspora sponsors.</p>
          </div>
        </div>
      </section>
    </div>
  );
}