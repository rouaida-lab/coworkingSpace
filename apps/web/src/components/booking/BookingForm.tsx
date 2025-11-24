/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState, useRef } from 'react';
import { bookingService } from '@/services/booking/booking.service';
import { createBookingSchema, type CreateBookingInput } from '@/schemas/booking.schema';
import toast from 'react-hot-toast';
import { Loader2 } from 'lucide-react';
import { format } from 'date-fns';

interface BookingFormProps {
  readonly roomNumber: number;
  readonly roomTitle: string;
}

export default function BookingForm({ roomNumber, roomTitle }: Readonly<BookingFormProps>) {
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof CreateBookingInput, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null); // ← This fixes everything

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFieldErrors({});
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const raw = Object.fromEntries(formData);

    const parsed = createBookingSchema.safeParse({
      startTime: raw.startTime as string,
      endTime: raw.endTime as string,
      guests: raw.guests as string | undefined,
    });

    if (!parsed.success) {
      const errors: Partial<Record<keyof CreateBookingInput, string>> = {};
      parsed.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof CreateBookingInput;
        errors[field] = issue.message;
      });
      setFieldErrors(errors);
      setIsSubmitting(false);
      return;
    }

    try {
      const result = await bookingService.create(roomNumber, parsed.data);

      // Reset the form using ref → NEVER null
      formRef.current?.reset();

      toast.success(result.message || 'Booking created! Check your email to confirm.');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Unable to book this room');
    } finally {
      setIsSubmitting(false);
    }
  }

const now = format(new Date(), "yyyy-MM-dd'T'HH:mm");

  return (
    <div className="card">
      <div className="card-body space-y-8">
          <div className="text-center -mt-6">
          <p className="text-3xl font-medium tracking-tight">Book a Space</p>
          <p className="text-muted-foreground text-lg">
            Book Room number {roomNumber}{roomTitle ? ` — ${roomTitle}` : ''}
          </p>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="space-y-8" noValidate>
          <div className="grid md:grid-cols-1 3xl:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider">
                Start date & time
              </label>
              <input
                name="startTime"
                type="datetime-local"
                min={now}
                required
                className={`input shadow-natural hover:shadow-deep ${fieldErrors.startTime ? 'border-danger' : ''}`}
              />
              {fieldErrors.startTime && <p className="text-danger text-sm">{fieldErrors.startTime}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider">
                End date & time
              </label>
              <input
                name="endTime"
                type="datetime-local"
                min={now}
                required
                className={`input shadow-natural hover:shadow-deep ${fieldErrors.endTime ? 'border-danger' : ''}`}
              />
              {fieldErrors.endTime && <p className="text-danger text-sm">{fieldErrors.endTime}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold uppercase tracking-wider">
              Guests (optional)
            </label>
            <input
              name="guests"
              type="text"
              placeholder="john@company.com, jane@company.com"
              className="input shadow-natural hover:shadow-deep"
            />
            <p className="text-xs text-muted-foreground">
              Separate emails with commas • Max 10 people
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-black w-full tracking-wider relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center justify-center gap-4">
              {isSubmitting && <Loader2 className="w-7 h-7 animate-spin" />}
              <span>
                {isSubmitting ? 'Processing booking...' : 'Confirm booking'}
              </span>
            </span>
            <span className="absolute inset-0 bg-primary/90 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </form>
      </div>
    </div>
  );
}