import { Suspense } from 'react';
import VerifyOtpForm from '@/components/auth/VerifyOtpForm';

export default function VerifyOtpPage() {
  return <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-white" />}><VerifyOtpForm /></Suspense>;
}
