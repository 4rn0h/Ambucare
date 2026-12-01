import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getDemoSession } from '@/lib/mock-auth';
import SponsorShell from '@/components/sponsor/SponsorShell';

export default async function SponsorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getDemoSession();
  if (!session) {
    const pathname = headers().get('x-demo-path') ?? '/dashboard';
    redirect(`/login?next=${encodeURIComponent(pathname)}`);
  }
  return <SponsorShell user={session.user}>{children}</SponsorShell>;
}
