// src/hooks/useConfirmBooking.ts
import { useState, useEffect } from 'react';
import { bookingService } from '@/services/booking/booking.service';
import toast from 'react-hot-toast';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function useConfirmBooking(token: string | null) {
  const [status, setStatus] = useState<Status>(() => (token ? 'idle' : 'error'));
  const [message, setMessage] = useState<string>(() => (token ? '' : 'No confirmation token found'));

  useEffect(() => {
    if (!token) {
      return;
    }

    const confirm = async () => {
      setStatus('loading');
      try {
        const data = await bookingService.confirm(token);
        setStatus('success');
        setMessage(data.message || 'Your booking has been confirmed!');
        toast.success('Booking confirmed successfully!');
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        const errorMsg = err.response?.data?.message || 'Invalid or expired link';
        setStatus('error');
        setMessage(errorMsg);
        toast.error(errorMsg);
      }
    };

    confirm();
  }, [token]);

  return { status, message };
}