'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useConfirmBooking } from '@/hooks/useConfirmBooking';

export default function ConfirmBookingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('token');

  const { status, message } = useConfirmBooking(token);

  useEffect(() => {
    if (status === 'success') {
      const timer = setTimeout(() => router.push('/rooms'), 3000);
      return () => clearTimeout(timer);
    }
  }, [status, router]);

  if (!token) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <div className="card max-w-md w-full text-center p-12">
          <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-5xl">Warning</span>
          </div>
          <h1 className="text-3xl font-black text-primary mb-4">Lien invalide</h1>
          <p className="text-muted-foreground mb-8">Aucun token de confirmation trouvé.</p>
          <button onClick={() => router.push('/rooms')} className="btn-black">
            Retour aux salles
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="card max-w-md w-full text-center p-12">

        {status === 'loading' && (
          <>
            <Loader2 className="w-16 h-16 animate-spin mx-auto text-primary" />
            <p className="text-xl mt-6">Confirmation de votre réservation...</p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-5xl">Check</span>
            </div>
            <h1 className="text-3xl font-black text-primary mb-4">Réservation confirmée !</h1>
            <p className="text-muted-foreground mb-2">{message || 'Tout est prêt.'}</p>
            <p className="text-sm text-muted-foreground">Redirection dans 3 secondes...</p>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-5xl">X</span>
            </div>
            <h1 className="text-3xl font-black text-danger mb-4">Échec de la confirmation</h1>
            <p className="text-muted-foreground mb-8">{message || 'Le lien a expiré.'}</p>
            <button onClick={() => router.push('/rooms')} className="btn-black">
              Retour aux salles
            </button>
          </>
        )}
      </div>
    </div>
  );
}