/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState } from 'react';
import { authService } from '@/services/auth/auth.service';
import { loginSchema, type LoginInput } from '@/schemas/auth.schema';
import toast from 'react-hot-toast';
import { Loader2 } from 'lucide-react';
import { z } from 'zod';

export default function LoginForm() {
  const [fieldErrors, setFieldErrors] = useState<Partial<LoginInput>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const parsed = loginSchema.safeParse(data);

    if (!parsed.success) {
      const errors: Partial<LoginInput> = {};
      parsed.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof LoginInput;
        errors[field] = issue.message;
      });
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const res = await authService.login(parsed.data);
      toast.success(res.success || 'Logged in successfully!');
            window.location.href = '/rooms'; 

    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-8" noValidate>
      {/* Title */}
      <div className="text-center">
        <h1 className="text-5xl font-black text-primary tracking-tight">COWORKING</h1>
        <p className="text-gray-500 mt-2 text-lg font-medium">Log in to your workspace</p>
      </div>

      {/* Email */}
      <div className="space-y-1">
        <label className="text-sm font-bold uppercase">Email</label>
        <input
          name="email"
          type="email"
          autoComplete="email"
          className={`input shadow-natural hover:shadow-deep ${fieldErrors.email ? 'border-red-500' : ''}`}
          placeholder="jane@company.com"
        />
        {fieldErrors.email && <p className="text-red-500 text-sm">{fieldErrors.email}</p>}
      </div>

      {/* Password */}
      <div className="space-y-1">
        <label className="text-sm font-bold uppercase">Password</label>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          className={`input shadow-natural hover:shadow-deep ${fieldErrors.password ? 'border-red-500' : ''}`}
          placeholder="••••••••"
        />
        {fieldErrors.password && <p className="text-red-500 text-sm">{fieldErrors.password}</p>}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-black relative overflow-hidden w-full flex items-center justify-center group mt-6"
      >
        <span className="relative z-10 flex items-center gap-3">
          {isSubmitting && <Loader2 className="w-6 h-6 animate-spin" />}
          <span>{isSubmitting ? 'Logging in...' : 'Log in'}</span>
        </span>
      </button>

      {/* Forgot Password */}
      <div className="text-center pt-6">
        <a className="text-primary font-bold hover:underline underline-offset-4">
          Forgot your password?
        </a>
      </div>
    </form>
  );
}
