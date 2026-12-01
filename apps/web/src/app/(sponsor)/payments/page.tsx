import { ArrowDownToLine, CreditCard } from 'lucide-react';

const payments = [
  { reference: 'AMB-2026-1148', service: 'Hospital appointment escort', date: 'Nov 24, 2026', amount: 'KES 4,500', status: 'Paid' },
  { reference: 'AMB-2026-1092', service: 'Home health visit', date: 'Nov 11, 2026', amount: 'KES 2,800', status: 'Paid' },
];

export default function PaymentsPage() {
  return (
    <div className="space-y-6"><div><p className="text-sm font-semibold text-teal-700">Account</p><h1 className="mt-1 text-3xl font-extrabold text-slate-900">Payments</h1><p className="mt-2 text-sm text-slate-500">Sample transactions for your demo care activity.</p></div>
      <div className="grid gap-4 sm:grid-cols-2"><article className="rounded-2xl bg-[#0A3D52] p-6 text-white"><p className="text-sm text-teal-100">Demo balance</p><p className="mt-2 text-3xl font-extrabold">KES 0</p><p className="mt-2 text-xs text-teal-200">No real charges are made in Demo Mode.</p></article><article className="rounded-2xl border border-slate-100 bg-white p-6"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700"><CreditCard className="h-5 w-5" /></span><p className="mt-4 text-sm text-slate-500">Payment method</p><p className="mt-1 font-bold text-slate-800">M-Pesa · •••• 5505</p><p className="mt-1 text-xs text-slate-400">Demo payment profile</p></article></div>
      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"><div className="border-b border-slate-100 p-5"><h2 className="font-bold text-slate-900">Recent transactions</h2></div><div className="divide-y divide-slate-100">{payments.map((payment) => <div key={payment.reference} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center"><div className="min-w-0 flex-1"><p className="font-semibold text-slate-800">{payment.service}</p><p className="mt-1 text-xs text-slate-400">{payment.reference} · {payment.date}</p></div><strong className="text-sm text-slate-800">{payment.amount}</strong><span className="badge-completed self-start sm:self-auto">{payment.status}</span><button aria-label={`Download receipt for ${payment.reference}`} className="rounded-lg p-2 text-slate-400 hover:bg-slate-50 hover:text-teal-700"><ArrowDownToLine className="h-4 w-4" /></button></div>)}</div></section>
    </div>
  );
}
