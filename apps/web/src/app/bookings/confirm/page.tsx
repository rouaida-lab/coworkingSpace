// apps/web/app/bookings/confirm/page.tsx
import ConfirmBookingContent from '@/components/booking/ConfirmBookingContent';
import { Suspense } from 'react';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function ConfirmBookingPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <ConfirmBookingContent />
    </Suspense>
  );
}

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="card max-w-md w-full text-center p-12">
        <div className="w-16 h-16 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
        <p className="text-xl mt-6 text-muted-foreground">Chargement...</p>
      </div>
    </div>
  );
}