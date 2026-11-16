// apps/web/src/app/(public)/how-it-works/page.tsx
import Link from 'next/link';
import { Calendar, UserCheck, Navigation, FileCheck, CheckCircle2 } from 'lucide-react';

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Navigation Header */}
      {/* <header className="flex justify-between items-center px-8 py-4 bg-white border-b border-slate-200">
        <Link href="/" className="text-2xl font-bold text-[#0D5C75]">Ambucare Kenya</Link>
        <nav className="hidden md:flex gap-6 font-medium text-slate-600">
          <Link href="/about" className="hover:text-[#0D5C75]">About</Link>
          <Link href="/services" className="hover:text-[#0D5C75]">Services</Link>
          <Link href="/how-it-works" className="text-[#0D5C75] font-semibold">How It Works</Link>
          <Link href="/contact" className="hover:text-[#0D5C75]">Contact</Link>
        </nav>
        <Link href="/login" className="bg-[#F59E0B] text-white px-5 py-2.5 rounded-lg font-semibold shadow hover:bg-amber-600 transition">
          Book Companion
        </Link>
      </header> */}

      {/* Hero Section */}
      <section className="px-8 py-16 max-w-4xl mx-auto text-center">
        <span className="bg-amber-100 text-[#B45309] text-sm font-semibold px-3 py-1 rounded-full">
          Simple 4-Step Workflow
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#0D5C75] mt-4 leading-tight">
          How Ambucare Works for You and Your Family
        </h1>
        <p className="mt-4 text-slate-600 text-lg">
          Whether you are coordinating from London, Nairobi, or New York, booking dependable medical escort care takes less than 3 minutes.
        </p>
      </section>

      {/* Step-by-Step Timeline Grid */}
      <section className="px-8 py-12 max-w-5xl mx-auto space-y-8">
        
        {/* Step 1 */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-6 items-start">
          <div className="w-14 h-14 bg-teal-50 text-[#0F766E] rounded-2xl flex items-center justify-center text-2xl font-bold shrink-0">
            01
          </div>
          <div>
            <div className="flex items-center gap-2 text-[#0F766E] font-semibold text-sm mb-1">
              <Calendar className="w-4 h-4" /> Step 1: Secure Online Booking & Payment
            </div>
            <h3 className="text-2xl font-bold text-[#0D5C75] mb-2">Book and Pay in Advance Online</h3>
            <p className="text-slate-600">
              Log into our secure portal, enter your patient's appointment details, hospital location, and specific care requirements[cite: 3]. Pay securely via M-Pesa (for local family) or Credit Card / Stripe / PayPal (for Diaspora sponsors).
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-6 items-start">
          <div className="w-14 h-14 bg-blue-50 text-[#0D5C75] rounded-2xl flex items-center justify-center text-2xl font-bold shrink-0">
            02
          </div>
          <div>
            <div className="flex items-center gap-2 text-[#0D5C75] font-semibold text-sm mb-1">
              <UserCheck className="w-4 h-4" /> Step 2: Professional Dispatch & Assignment
            </div>
            <h3 className="text-2xl font-bold text-[#0D5C75] mb-2">Matched Certified Caregiver Assigned</h3>
            <p className="text-slate-600">
              Our operations dispatch desk matches your patient with a certified, background-checked medical companion or nurse based on location, language preferences, and medical needs.
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-6 items-start">
          <div className="w-14 h-14 bg-amber-50 text-[#F59E0B] rounded-2xl flex items-center justify-center text-2xl font-bold shrink-0">
            03
          </div>
          <div>
            <div className="flex items-center gap-2 text-[#B45309] font-semibold text-sm mb-1">
              <Navigation className="w-4 h-4" /> Step 3: Live Tracking & Checkpoints
            </div>
            <h3 className="text-2xl font-bold text-[#0D5C75] mb-2">Real-Time Updates via Dashboard or WhatsApp</h3>
            <p className="text-slate-600">
              Follow checkpoints in real time (*Picked Up*, *Arrived at Hospital*, *In Consultation*, *Pharmacy Cleared*). If you don't use the app, automated WhatsApp updates are sent directly to your phone.
            </p>
          </div>
        </div>

        {/* Step 4 */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-6 items-start">
          <div className="w-14 h-14 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center text-2xl font-bold shrink-0">
            04
          </div>
          <div>
            <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm mb-1">
              <FileCheck className="w-4 h-4" /> Step 4: Safe Return & Clinical Summary Feed
            </div>
            <h3 className="text-2xl font-bold text-[#0D5C75] mb-2">Post-Appointment Summary & Safe Return Home</h3>
            <p className="text-slate-600">
              The companion drops the patient safely home[cite: 2], uploads doctor notes, prescription receipts, and follow-up schedules to your secure client portal feed.
            </p>
          </div>
        </div>

      </section>

      {/* Call to Action Banner */}
      <section className="px-8 py-16 bg-[#0D5C75] text-white text-center mt-12">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready to Schedule Care for Your Loved One?</h2>
          <p className="text-cyan-100 text-lg mb-8">
            Experience complete peace of mind with professional medical accompaniment.
          </p>
          <Link href="/login" className="bg-[#F59E0B] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-amber-600 transition inline-block">
            Book Your First Appointment Now
          </Link>
        </div>
      </section>
    </div>
  );
}