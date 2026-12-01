import { DemoAuthError, verifyDemoOtp } from '@/lib/mock-auth';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const session = await verifyDemoOtp(body?.code);
    return Response.json({ session });
  } catch (error) {
    if (error instanceof DemoAuthError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    throw error;
  }
}
