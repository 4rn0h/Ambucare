import { logoutDemo } from '@/lib/mock-auth';

export async function POST() {
  await logoutDemo();
  return Response.json({ success: true });
}
