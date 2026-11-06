// apps/web/src/app/(public)/legal/privacy/page.tsx
import Link from 'next/link';
import { Shield, Lock } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] px-8 py-16">
      <div className="max-w-3xl mx-auto bg-white p-10 rounded-2xl shadow-sm border border-slate-200">
        <Link href="/" className="text-sm text-[#0D5C75] font-semibold hover:underline">← Back to Home</Link>
        <h1 className="text-3xl font-extrabold text-[#0D5C75] mt-4 mb-2">Privacy Policy & Data Protection</h1>
        <p className="text-slate-500 text-sm mb-8">Effective Date: November 2026</p>

        <div className="space-y-6 text-slate-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-[#0D5C75] mb-2 flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#0F766E]" /> 1. Kenya Data Protection Act (2019) Compliance
            </h2>
            <p>
              Ambucare Kenya is fully committed to safeguarding personal and sensitive health data. We collect, store, and process patient information strictly under the regulatory guidelines set forth by the Office of the Data Protection Commissioner (ODPC).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#0D5C75] mb-2 flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#0F766E]" /> 2. Consent and Authorized Access
            </h2>
            <p>
              Patient health summaries, visit logs, and doctor recommendations are encrypted at rest and in transit. Sponsors and family members only gain visibility over patient records through explicit, verifiable consent granted by the patient or their legal proxy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#0D5C75] mb-2">3. Data Retention & User Rights</h2>
            <p>
              You have the right to request a complete export or permanent deletion of your account data at any time via your sponsor settings dashboard.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}