import Link from 'next/link';
import { ArrowRight, CalendarCheck, Clock3, HeartPulse, Plus } from 'lucide-react';

const stats = [
  { label: 'Active care plans', value: '2', detail: 'Across your family', icon: HeartPulse, tone: 'bg-teal-50 text-teal-700' },
  { label: 'Upcoming visits', value: '3', detail: 'Next: tomorrow, 10:30 AM', icon: CalendarCheck, tone: 'bg-amber-50 text-amber-700' },
  { label: 'Care hours this month', value: '18.5', detail: '4.5 hours remaining', icon: Clock3, tone: 'bg-blue-50 text-blue-700' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="text-sm font-semibold text-teal-700">Monday, 30 November 2026</p><h1 className="mt-1 text-3xl font-extrabold text-slate-900">Your care overview</h1><p className="mt-2 text-sm text-slate-500">A reassuring view of the care arranged for your family.</p></div>
        <Link href="/bookings/new" className="btn-primary self-start sm:self-auto"><Plus className="h-4 w-4" />Arrange care</Link>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map(({ label, value, detail, icon: Icon, tone }) => <article key={label} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"><div className="flex items-start justify-between"><div><p className="text-sm font-medium text-slate-500">{label}</p><p className="mt-3 text-3xl font-extrabold text-slate-900">{value}</p></div><span className={`rounded-xl p-3 ${tone}`}><Icon className="h-5 w-5" /></span></div><p className="mt-3 text-xs text-slate-400">{detail}</p></article>)}
      </div>
      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex items-center justify-between"><div><h2 className="text-lg font-bold text-slate-900">Upcoming care</h2><p className="mt-1 text-sm text-slate-500">Your next scheduled support</p></div><Link href="/bookings/new" className="text-sm font-bold text-teal-700 hover:underline">View bookings</Link></div>
        <div className="mt-6 flex flex-col gap-4 rounded-xl bg-slate-50 p-4 sm:flex-row sm:items-center"><div className="rounded-xl bg-white p-3 text-center shadow-sm"><span className="block text-xs font-bold uppercase text-slate-400">Dec</span><span className="text-xl font-extrabold text-slate-800">01</span></div><div className="flex-1"><p className="font-bold text-slate-800">Hospital appointment escort</p><p className="mt-1 text-sm text-slate-500">For Margaret W. · Aga Khan University Hospital</p></div><span className="badge-pending self-start sm:self-center">Tomorrow · 10:30 AM</span></div>
      </section>
      <Link href="/patients" className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#0D5C75] to-[#0F766E] p-6 text-white shadow-lg shadow-teal-900/10"><div><p className="text-sm font-semibold text-teal-100">Family care profile</p><h2 className="mt-1 text-xl font-bold">Keep care details up to date</h2></div><ArrowRight className="h-5 w-5" /></Link>
    </div>
  );
}
