import { z } from 'zod';

export const createBookingSchema = z
  .object({
    startTime: z
      .string()
      .min(16, 'Veuillez sélectionner une date et heure de début')
      .refine((val) => new Date(val) > new Date(), 'La date de début doit être dans le futur'),

    endTime: z
      .string()
      .min(16, 'Veuillez sélectionner une date et heure de fin'),

    guests: z
      .string()
      .optional()
      .transform((val) => (val ? val.split(',').map(e => e.trim()).filter(Boolean) : []))
      .pipe(z.array(z.string().email('Email invalide')).max(10)),
  })
  .refine(
    (data) => new Date(data.endTime) > new Date(data.startTime),
    {
      message: 'La date de fin doit être après la date de début',
      path: ['endTime'],
    }
  );

// Optional: default to empty array if no guests
export const createBookingSchemaWithDefaults = createBookingSchema
  .transform((data) => ({
    ...data,
    guests: data.guests ?? [],
  }));

export type CreateBookingInput = z.infer<typeof createBookingSchema>;