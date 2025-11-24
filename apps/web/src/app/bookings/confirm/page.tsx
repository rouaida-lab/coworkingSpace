'use client';

import { useRouter,useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useConfirmBooking } from '@/hooks/useConfirmBooking';

export default function ConfirmBookingPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('token');

  const { status, message } = useConfirmBooking(token);

  if (status === 'success') {
    setTimeout(() => router.push('/bookings'), 3000);
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="card max-w-md w-full text-center">
        <div className="card-body space-y-8">

          {/* Loading */}
          {status === 'loading' && (
            <>
              <Loader2 className="w-16 h-16 animate-spin mx-auto text-primary" />
              <p className="text-xl">Confirming your booking...</p>
            </>
          )}

          {/* Success */}
          {status === 'success' && (
            <>
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-4xl text-green-600">Check</span>
              </div>
              <h1 className="text-3xl font-black text-primary">Booking Confirmed!</h1>
              <p className="text-muted-foreground">{message}</p>
              <p className="text-sm text-muted-foreground">
                Redirecting to your bookings...
              </p>
            </>
          )}

          {/* Error */}
          {status === 'error' && (
            <>
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-4xl text-red-600">X</span>
              </div>
              <h1 className="text-3xl font-black text-danger">Confirmation Failed</h1>
              <p className="text-muted-foreground">{message}</p>
              <button
                onClick={() => router.push('/rooms')}
                className="btn-black mt-6"
              >
                Back to Rooms
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}