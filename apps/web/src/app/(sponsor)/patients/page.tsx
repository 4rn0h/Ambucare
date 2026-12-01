import { Phone, UserRound } from 'lucide-react';

const patients = [
  { name: 'Margaret Wanjiku', relation: 'Mother', age: 68, needs: 'Post-discharge support', phone: '+254 700 000 101' },
  { name: 'John Kamau', relation: 'Father', age: 72, needs: 'Appointment escort', phone: '+254 700 000 102' },
];

export default function PatientsPage() {
  return (
    <div className="space-y-6"><div><p className="text-sm font-semibold text-teal-700">Your family</p><h1 className="mt-1 text-3xl font-extrabold text-slate-900">Patient profiles</h1><p className="mt-2 text-sm text-slate-500">Demo profiles associated with the Sponsor account.</p></div>
      <div className="grid gap-4 md:grid-cols-2">{patients.map((patient) => <article key={patient.name} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"><div className="flex items-center gap-4"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-700"><UserRound className="h-5 w-5" /></span><div><h2 className="font-bold text-slate-900">{patient.name}</h2><p className="text-sm text-slate-500">{patient.relation} · {patient.age} years</p></div></div><div className="mt-6 space-y-3 border-t border-slate-100 pt-4 text-sm"><p><span className="text-slate-400">Care need</span><br /><strong className="text-slate-700">{patient.needs}</strong></p><p className="flex items-center gap-2 text-slate-600"><Phone className="h-4 w-4 text-teal-700" />{patient.phone}</p></div></article>)}</div>
    </div>
  );
}
