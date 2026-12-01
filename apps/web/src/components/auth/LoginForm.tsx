'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, LoaderCircle, LockKeyhole, Mail, Sparkles } from 'lucide-react';
import { DEMO_CREDENTIALS } from '@/lib/demo-auth-constants';
import { getSafeNextPath } from '@/lib/auth-navigation';

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = getSafeNextPath(searchParams.get('next'));
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/auth/session')
      .then((response) => response.json())
      .then(({ session }) => {
        if (active && session) router.replace(nextPath);
      })
      .catch(() => {
        if (active) setError('We could not check your demo session. Please try again.');
      });
    return () => {
      active = false;
    };
  }, [nextPath, router]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contact, password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? 'Unable to sign in.');
      router.replace(nextPath);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Unable to sign in. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  }

  function fillDemoAccount() {
    setContact(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
    setError('');
  }

  return (
    <div className="grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl shadow-slate-900/5 md:grid-cols-[1fr_0.85fr]">
      <section className="p-6 sm:p-10 lg:p-12">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-800">
          <Sparkles className="h-3.5 w-3.5" /> Demo Mode
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-500">Sign in to your Ambucare Sponsor workspace.</p>

        <form onSubmit={submit} className="mt-8 space-y-5">
          <label className="block text-sm font-semibold text-slate-700">
            Email or phone
            <span className="relative mt-2 block">
              <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                autoComplete="username"
                required
                value={contact}
                onChange={(event) => setContact(event.target.value)}
                className="form-input pl-11"
                placeholder="you@example.com"
              />
            </span>
          </label>
          <label className="block text-sm font-semibold text-slate-700">
            Password
            <span className="relative mt-2 block">
              <LockKeyhole className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="form-input pl-11"
                placeholder="Enter your password"
              />
            </span>
          </label>
          {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={loading} className="btn-teal w-full disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
            {loading ? 'Signing in…' : 'Sign in'}
            {!loading && <ArrowRight className="h-4 w-4" />}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          New to Ambucare?{' '}
          <Link href="/register" className="font-bold text-[#0D5C75] hover:underline">Create an account</Link>
        </p>
      </section>

      <aside className="flex flex-col justify-center bg-[#0A3D52] p-6 text-white sm:p-10">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-amber-300">
          <Sparkles className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-bold">Explore the Sponsor demo</h2>
        <p className="mt-2 text-sm leading-6 text-teal-100">Quick-fill these demo credentials and visit the dashboard, bookings, patients, payments, and reports.</p>
        <div className="mt-6 space-y-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
          <p><span className="text-teal-200">Email</span><br /><strong>{DEMO_CREDENTIALS.email}</strong></p>
          <p className="pt-2"><span className="text-teal-200">Password</span><br /><strong>{DEMO_CREDENTIALS.password}</strong></p>
        </div>
        <button type="button" onClick={fillDemoAccount} className="mt-5 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-amber-300">
          Fill demo account
        </button>
      </aside>
    </div>
  );
}
