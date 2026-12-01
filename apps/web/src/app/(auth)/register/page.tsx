import { Suspense } from 'react';
import RegisterForm from '@/components/auth/RegisterForm';

export default function RegisterPage() {
  return <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-white" />}><RegisterForm /></Suspense>;
}
