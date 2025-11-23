// src/actions/auth.actions.ts
'use server';

import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { loginSchema } from '@/schemas/auth.schema';
import { authService } from '@/services/auth/auth.service';

export async function loginAction(prevState: any, formData: FormData) {
  const data = Object.fromEntries(formData);
  
  const parsed = loginSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  try {
    await authService.login(parsed.data);
    redirect('/bookings');
  } catch (err: any) {
    return { error: err.response?.data?.message || 'Invalid credentials' };
  }
}