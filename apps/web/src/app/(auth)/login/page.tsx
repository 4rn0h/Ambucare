import { Suspense } from 'react';
import LoginForm from '@/components/auth/LoginForm';

export default function LoginPage() {
  return <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-white" />}><LoginForm /></Suspense>;
}
