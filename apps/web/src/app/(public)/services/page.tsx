import Image from 'next/image';

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-16 px-6 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-4 text-[#0D5C75]">Our Core Services</h1>
      <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
        Designed to ensure family productivity and senior health safety across Kenya.
      </p>

      <figure className="relative mb-12 h-64 overflow-hidden rounded-3xl shadow-lg md:h-[26rem]">
        <Image
          src="/services/services2.jpg"
          alt="A caregiver helping a patient in a wheelchair"
          fill
          sizes="(max-width: 768px) 100vw, 1152px"
          className="object-cover"
        />
      </figure>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-2xl font-bold text-[#0D5C75] mb-3">Guardian Care (Escort)</h3>
          <p className="text-slate-600 mb-4">
            We pick up your parent from home, accompany them through their hospital appointment, assist with pharmacy prescriptions, and drop them back safely.
          </p>
          <ul className="space-y-2 text-sm text-slate-700">
            <li className="flex items-center gap-2">✓ Door-to-door transit logistics</li>
            <li className="flex items-center gap-2">✓ Live appointment check-in tracking</li>
            <li className="flex items-center gap-2">✓ Post-appointment clinical summaries</li>
          </ul>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-2xl font-bold text-[#0D5C75] mb-3">Home Care & Palliative</h3>
          <p className="text-slate-600 mb-4">
            Addressing abandoned patient realities with trained nursing support and companionship for elderly family members right at home.
          </p>
          <ul className="space-y-2 text-sm text-slate-700">
            <li className="flex items-center gap-2">✓ Regular vitals and health monitoring</li>
            <li className="flex items-center gap-2">✓ Medication schedule adherence</li>
            <li className="flex items-center gap-2">✓ Companion care for daily wellness</li>
          </ul>
        </div>
      </div>
    </div>
  );
}