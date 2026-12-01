import { getDemoSession } from '@/lib/mock-auth';

export async function GET() {
  return Response.json({ session: await getDemoSession() });
}
