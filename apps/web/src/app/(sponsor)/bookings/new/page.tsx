'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function NewBookingPage() {
  const [submitted, setSubmitted] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }
  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-sm font-semibold text-teal-700">Care services</p><h1 className="mt-1 text-3xl font-extrabold text-slate-900">Arrange a booking</h1><p className="mt-2 text-sm text-slate-500">Tell us what support your family needs. Demo bookings are not sent to a live care team.</p>
      {submitted ? (
        <div role="status" className="mt-8 rounded-2xl border border-teal-100 bg-teal-50 p-6"><CheckCircle2 className="h-8 w-8 text-teal-700" /><h2 className="mt-3 text-xl font-bold text-teal-950">Demo request recorded</h2><p className="mt-1 text-sm text-teal-800">Your sample booking is ready for the stakeholder walkthrough. No service was dispatched.</p></div>
      ) : (
        <form onSubmit={submit} className="mt-8 space-y-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
          <label className="block text-sm font-semibold text-slate-700">Patient<select className="form-input mt-2"><option>Margaret Wanjiku</option><option>John Kamau</option></select></label>
          <label className="block text-sm font-semibold text-slate-700">Type of support<select className="form-input mt-2"><option>Hospital appointment escort</option><option>Post-discharge support</option><option>Home health visit</option></select></label>
          <div className="grid gap-5 sm:grid-cols-2"><label className="block text-sm font-semibold text-slate-700">Preferred date<input type="date" required className="form-input mt-2" /></label><label className="block text-sm font-semibold text-slate-700">Preferred time<input type="time" required className="form-input mt-2" /></label></div>
          <label className="block text-sm font-semibold text-slate-700">Additional notes<textarea rows={4} className="form-input mt-2" placeholder="Share anything the care team should know" /></label>
          <button className="btn-teal w-full sm:w-auto" type="submit">Review demo request</button>
        </form>
      )}
    </div>
  );
}
