import { ArrowUpRight, BarChart3 } from 'lucide-react';

const reportRows = [
  { label: 'Care visits completed', value: '12', change: '+3 this month', width: '76%' },
  { label: 'Family members supported', value: '2', change: 'Across 2 care plans', width: '48%' },
  { label: 'Care plan utilization', value: '78%', change: 'Within planned hours', width: '78%' },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6"><div><p className="text-sm font-semibold text-teal-700">Insights</p><h1 className="mt-1 text-3xl font-extrabold text-slate-900">Care reports</h1><p className="mt-2 text-sm text-slate-500">A snapshot of your demo care activity this month.</p></div>
      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8"><div className="flex items-start justify-between"><div><p className="text-sm font-semibold text-slate-500">November 2026</p><h2 className="mt-1 text-xl font-bold text-slate-900">Family care summary</h2></div><span className="rounded-xl bg-teal-50 p-3 text-teal-700"><BarChart3 className="h-5 w-5" /></span></div>
        <div className="mt-8 space-y-7">{reportRows.map((row) => <div key={row.label}><div className="mb-2 flex items-center justify-between gap-3"><span className="text-sm font-semibold text-slate-700">{row.label}</span><span className="text-xl font-extrabold text-slate-900">{row.value}</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-[#0D5C75] to-[#0F766E]" style={{ width: row.width }} /></div><p className="mt-2 flex items-center gap-1 text-xs text-slate-400"><ArrowUpRight className="h-3 w-3 text-teal-600" />{row.change}</p></div>)}</div>
        <p className="mt-8 rounded-xl bg-amber-50 p-4 text-xs leading-5 text-amber-900">Demo report data is illustrative and does not represent live patient records or service delivery.</p>
      </section>
    </div>
  );
}
