import { DemoAuthError, loginDemo } from '@/lib/mock-auth';

export async function POST(request: Request) {
  try {
    const session = await loginDemo(await request.json());
    return Response.json({ session });
  } catch (error) {
    if (error instanceof DemoAuthError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    throw error;
  }
}
