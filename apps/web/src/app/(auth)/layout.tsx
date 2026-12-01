import Link from 'next/link';
import { Heart } from 'lucide-react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#F0F9FA] via-white to-[#FEF7E7] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="mb-8 inline-flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0D5C75] to-[#0F766E] text-white shadow-lg">
            <Heart className="h-5 w-5 fill-white" />
          </span>
          <span>
            <span className="block text-lg font-extrabold leading-tight text-[#0D5C75]">Ambucare</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Kenya</span>
          </span>
        </Link>
        {children}
        <p className="mt-8 text-center text-xs text-slate-400">
          Demo Mode · No live backend or database is connected
        </p>
      </div>
    </main>
  );
}
