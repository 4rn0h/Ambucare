'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent } from 'react';
import { ArrowRight, LoaderCircle } from 'lucide-react';
import { DEMO_OTP } from '@/lib/demo-auth-constants';
import { getSafeNextPath } from '@/lib/auth-navigation';

export default function VerifyOtpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const contact = searchParams.get('contact') ?? '';
  const nextPath = getSafeNextPath(searchParams.get('next'));
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(30);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  function updateCode(value: string) {
    setCode(value.replace(/\D/g, '').slice(0, 6));
    setError('');
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    updateCode(event.clipboardData.getData('text'));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? 'Unable to verify your code.');
      router.replace(nextPath);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to verify your code. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-lg rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-10">
      <div className="mb-6 inline-flex rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-800">Demo Mode · Verification</div>
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Verify your contact</h1>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        Enter the six-digit demo code{contact ? <> sent to <strong className="text-slate-700">{contact}</strong></> : ''}.
      </p>
      <form onSubmit={submit} className="mt-8 space-y-5">
        <label htmlFor="otp-code" className="block text-sm font-semibold text-slate-700">One-time code</label>
        <input
          ref={inputRef}
          id="otp-code"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]{6}"
          maxLength={6}
          required
          value={code}
          onChange={(event) => updateCode(event.target.value)}
          onPaste={handlePaste}
          className="form-input text-center text-2xl font-bold tracking-[0.6em]"
          placeholder="••••••"
        />
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>Didn’t receive a code?</span>
          <button type="button" disabled={cooldown > 0} onClick={() => setCooldown(30)} className="font-bold text-[#0D5C75] disabled:cursor-not-allowed disabled:text-slate-400">
            {cooldown > 0 ? `Resend available in ${cooldown}s` : 'Resend code'}
          </button>
        </div>
        <div className="flex items-center justify-between rounded-xl bg-teal-50 px-4 py-3 text-sm">
          <span className="text-teal-900">Demo code: <strong>{DEMO_OTP}</strong></span>
          <button type="button" onClick={() => { updateCode(DEMO_OTP); inputRef.current?.focus(); }} className="font-bold text-[#0D5C75] hover:underline">Use demo code</button>
        </div>
        {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        <button type="submit" disabled={loading || code.length !== 6} className="btn-teal w-full disabled:cursor-not-allowed disabled:opacity-60">
          {loading && <LoaderCircle className="h-4 w-4 animate-spin" />}
          {loading ? 'Verifying…' : 'Verify and continue'}
          {!loading && <ArrowRight className="h-4 w-4" />}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500"><Link href="/register" className="font-bold text-[#0D5C75] hover:underline">Back to registration</Link></p>
    </section>
  );
}
