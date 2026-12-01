'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { Activity, CalendarPlus, ClipboardList, CreditCard, FileBarChart, Heart, LogOut, Menu, X } from 'lucide-react';
import type { DemoUser } from '@/lib/mock-auth';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Activity },
  { href: '/bookings/new', label: 'New booking', icon: CalendarPlus },
  { href: '/patients', label: 'Patients', icon: ClipboardList },
  { href: '/payments', label: 'Payments', icon: CreditCard },
  { href: '/reports', label: 'Reports', icon: FileBarChart },
];

export default function SponsorShell({
  user,
  children,
}: {
  user: DemoUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState('');

  async function signOut() {
    setSigningOut(true);
    setSignOutError('');
    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' });
      if (!response.ok) throw new Error('Unable to sign out.');
      router.replace('/login');
    } catch (error) {
      setSignOutError(
        error instanceof Error ? error.message : 'Unable to sign out. Please try again.',
      );
      setSigningOut(false);
    }
  }

  const navigation = (
    <nav className="space-y-1">
      {navItems.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
        return (
          <Link key={href} href={href} onClick={() => setMenuOpen(false)} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${active ? 'bg-teal-50 text-[#0D5C75]' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
            <Icon className="h-4 w-4" />{label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-100 bg-white px-5 py-6 lg:flex">
        <Link href="/dashboard" className="mb-10 flex items-center gap-3 px-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0D5C75] to-[#0F766E] text-white"><Heart className="h-5 w-5 fill-white" /></span>
          <span><strong className="block text-base leading-tight text-[#0D5C75]">Ambucare</strong><small className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">Sponsor portal</small></span>
        </Link>
        {navigation}
        <div className="mt-auto rounded-2xl bg-[#0A3D52] p-4 text-white">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-200">Demo workspace</p>
          <p className="mt-2 text-xs leading-5 text-teal-50">Your activity is for demonstration only. No live services are triggered.</p>
        </div>
      </aside>
      {menuOpen && <button aria-label="Close navigation" onClick={() => setMenuOpen(false)} className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 bg-white px-5 py-6 shadow-xl transition-transform lg:hidden ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-8 flex items-center justify-between"><strong className="text-[#0D5C75]">Ambucare Sponsor</strong><button onClick={() => setMenuOpen(false)} aria-label="Close navigation"><X className="h-5 w-5" /></button></div>
        {navigation}
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-100 bg-white/95 px-4 backdrop-blur sm:px-8">
          <button onClick={() => setMenuOpen(true)} aria-label="Open navigation" className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"><Menu className="h-5 w-5" /></button>
          <div className="hidden text-sm font-semibold text-slate-500 sm:block">Sponsor workspace <span className="mx-2 text-slate-300">/</span><span className="text-teal-700">Demo Mode</span></div>
          <div className="ml-auto flex items-center gap-3">
            {signOutError && <p role="alert" className="hidden text-xs text-red-600 md:block">{signOutError}</p>}
            <div className="hidden text-right sm:block"><p className="text-sm font-bold text-slate-800">{user.name}</p><p className="text-xs capitalize text-slate-400">{user.role}</p></div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-100 text-sm font-bold text-[#0D5C75]">{user.name.charAt(0).toUpperCase()}</div>
            <button type="button" onClick={signOut} disabled={signingOut} className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-50">
              <LogOut className="h-4 w-4" /><span className="hidden sm:inline">{signingOut ? 'Signing out…' : 'Sign out'}</span>
            </button>
          </div>
        </header>
        <main className="mx-auto max-w-7xl p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
