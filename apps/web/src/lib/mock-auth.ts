import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { DEMO_CREDENTIALS, DEMO_OTP } from '@/lib/demo-auth-constants';

// TODO(api): replace mock auth with apps/api backend
export type DemoRole = 'sponsor';

export type DemoUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: DemoRole;
};

export type DemoSession = {
  user: DemoUser;
  expiresAt: number;
};

export type DemoRegistration = {
  name: string;
  contact: string;
  role: DemoRole;
  password: string;
};

export class DemoAuthError extends Error {
  constructor(message: string, public readonly status = 400) {
    super(message);
    this.name = 'DemoAuthError';
  }
}

const SESSION_COOKIE = 'ambucare_demo_session';
const REGISTRATION_COOKIE = 'ambucare_demo_registration';
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;
const REGISTRATION_MAX_AGE = 60 * 15;
const signingSecret =
  process.env.DEMO_AUTH_SECRET ?? 'ambucare-demo-only-cookie-signing-key';

function sign(value: string) {
  return createHmac('sha256', signingSecret).update(value).digest('base64url');
}

function encodeSigned(value: unknown) {
  const payload = Buffer.from(JSON.stringify(value)).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

function decodeSigned(value?: string): unknown {
  if (!value) return null;
  const [payload, signature, extra] = value.split('.');
  if (!payload || !signature || extra) return null;

  const expected = Buffer.from(sign(payload));
  const received = Buffer.from(signature);
  if (
    expected.length !== received.length ||
    !timingSafeEqual(expected, received)
  ) {
    return null;
  }

  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

function isValidContact(contact: string) {
  return (
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) ||
    /^\+?[0-9][0-9\s-]{7,14}$/.test(contact)
  );
}

function createSession(user: DemoUser): DemoSession {
  return {
    user,
    expiresAt: Date.now() + SESSION_MAX_AGE * 1000,
  };
}

function setSessionCookie(session: DemoSession) {
  cookies().set(SESSION_COOKIE, encodeSigned(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });
}

function readSession(value?: string): DemoSession | null {
  const valueFromCookie = decodeSigned(value);
  if (!valueFromCookie || typeof valueFromCookie !== 'object') {
    return null;
  }

  const session = valueFromCookie as DemoSession;
  if (
    !session.user ||
    session.user.role !== 'sponsor' ||
    typeof session.user.email !== 'string' ||
    typeof session.expiresAt !== 'number' ||
    session.expiresAt <= Date.now()
  ) {
    return null;
  }
  return session;
}

export async function getDemoSession(): Promise<DemoSession | null> {
  return readSession(cookies().get(SESSION_COOKIE)?.value);
}

export async function loginDemo(input: unknown): Promise<DemoSession> {
  if (!input || typeof input !== 'object') {
    throw new DemoAuthError('Enter your demo account details.');
  }
  const { contact, password } = input as Record<string, unknown>;
  if (typeof contact !== 'string' || typeof password !== 'string') {
    throw new DemoAuthError('Enter your email or phone and password.');
  }

  const normalizedContact = contact.trim().toLowerCase();
  const matchesContact =
    normalizedContact === DEMO_CREDENTIALS.email ||
    normalizedContact === DEMO_CREDENTIALS.phone;
  if (!matchesContact || password !== DEMO_CREDENTIALS.password) {
    throw new DemoAuthError(
      'Those details do not match the Sponsor demo account. Use the demo credentials shown below.',
      401,
    );
  }

  const session = createSession({
    id: 'demo-sponsor',
    name: 'Demo Sponsor',
    email: DEMO_CREDENTIALS.email,
    phone: DEMO_CREDENTIALS.phone,
    role: 'sponsor',
  });
  setSessionCookie(session);
  return session;
}

export async function registerDemo(input: unknown) {
  if (!input || typeof input !== 'object') {
    throw new DemoAuthError('Complete all the required fields.');
  }
  const { name, contact, role, password } = input as Record<string, unknown>;
  if (
    typeof name !== 'string' ||
    typeof contact !== 'string' ||
    typeof role !== 'string' ||
    typeof password !== 'string'
  ) {
    throw new DemoAuthError('Complete all the required fields.');
  }

  const cleanName = name.trim();
  const cleanContact = contact.trim();
  if (cleanName.length < 2) {
    throw new DemoAuthError('Enter your full name.');
  }
  if (!isValidContact(cleanContact)) {
    throw new DemoAuthError('Enter a valid email address or phone number.');
  }
  if (password.length < 8) {
    throw new DemoAuthError('Your password must be at least 8 characters.');
  }
  if (role !== 'sponsor') {
    throw new DemoAuthError('Choose the Sponsor role to continue.');
  }

  cookies().set(
    REGISTRATION_COOKIE,
    encodeSigned({
      name: cleanName,
      contact: cleanContact,
      role,
      expiresAt: Date.now() + REGISTRATION_MAX_AGE * 1000,
    }),
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: REGISTRATION_MAX_AGE,
    },
  );
  return { contact: cleanContact };
}

export async function verifyDemoOtp(code: unknown): Promise<DemoSession> {
  if (code !== DEMO_OTP) {
    throw new DemoAuthError('That code is not correct. Try 123456.');
  }

  const registrationCookie = cookies().get(REGISTRATION_COOKIE)?.value;
  if (!registrationCookie) {
    throw new DemoAuthError('Your registration has expired. Please register again.', 401);
  }

  const valueFromCookie = decodeSigned(registrationCookie);
  if (!valueFromCookie || typeof valueFromCookie !== 'object') {
    cookies().delete(REGISTRATION_COOKIE);
    throw new DemoAuthError('Your registration could not be verified. Please register again.', 401);
  }

  const registration = valueFromCookie as {
    name: string;
    contact: string;
    role: DemoRole;
    expiresAt: number;
  };
  if (
    typeof registration.name !== 'string' ||
    typeof registration.contact !== 'string' ||
    registration.role !== 'sponsor' ||
    typeof registration.expiresAt !== 'number' ||
    registration.expiresAt <= Date.now()
  ) {
    cookies().delete(REGISTRATION_COOKIE);
    throw new DemoAuthError('Your registration has expired or is invalid. Please register again.', 401);
  }

  const email = registration.contact.includes('@')
    ? registration.contact
    : `${registration.contact.replace(/\D/g, '')}@demo.ambucare.co.ke`;
  const phone = registration.contact.includes('@')
    ? DEMO_CREDENTIALS.phone
    : registration.contact;
  const session = createSession({
    id: `demo-${Date.now()}`,
    name: registration.name,
    email,
    phone,
    role: registration.role,
  });
  setSessionCookie(session);
  cookies().delete(REGISTRATION_COOKIE);
  return session;
}

export async function logoutDemo() {
  cookies().delete(SESSION_COOKIE);
  cookies().delete(REGISTRATION_COOKIE);
}
