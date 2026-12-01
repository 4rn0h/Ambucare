import { DemoAuthError, registerDemo } from '@/lib/mock-auth';

export async function POST(request: Request) {
  try {
    const registration = await registerDemo(await request.json());
    return Response.json(registration);
  } catch (error) {
    if (error instanceof DemoAuthError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    throw error;
  }
}
