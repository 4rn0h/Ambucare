'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { ArrowRight, LoaderCircle, Mail } from 'lucide-react';
import { getSafeNextPath } from '@/lib/auth-navigation';

export default function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = getSafeNextPath(searchParams.get('next'));
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [role, setRole] = useState('sponsor');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, contact, role, password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? 'Unable to create your account.');
      const query = new URLSearchParams({ contact: result.contact, next: nextPath });
      router.push(`/verify-otp?${query.toString()}`);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to register. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-xl rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-10">
      <div className="mb-6 inline-flex rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-800">Demo Mode · Create account</div>
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Join Ambucare</h1>
      <p className="mt-2 text-sm text-slate-500">Create a demo Sponsor account and verify your contact to continue.</p>
      <form onSubmit={submit} className="mt-8 space-y-5">
        <label className="block text-sm font-semibold text-slate-700">
          Full name
          <input required minLength={2} value={name} onChange={(event) => setName(event.target.value)} className="form-input mt-2" placeholder="Your full name" />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Email or phone
          <span className="relative mt-2 block">
            <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input required value={contact} onChange={(event) => setContact(event.target.value)} className="form-input pl-11" placeholder="you@example.com or +254…" />
          </span>
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Account type
          <select value={role} onChange={(event) => setRole(event.target.value)} className="form-input mt-2">
            <option value="sponsor">Sponsor / Family member</option>
          </select>
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Password
          <input type="password" autoComplete="new-password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} className="form-input mt-2" placeholder="At least 8 characters" />
        </label>
        {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        <button type="submit" disabled={loading} className="btn-teal w-full disabled:cursor-not-allowed disabled:opacity-60">
          {loading && <LoaderCircle className="h-4 w-4 animate-spin" />}
          {loading ? 'Creating account…' : 'Continue to verification'}
          {!loading && <ArrowRight className="h-4 w-4" />}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">Already have an account? <Link href="/login" className="font-bold text-[#0D5C75] hover:underline">Sign in</Link></p>
    </section>
  );
}
