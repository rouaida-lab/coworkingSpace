"use client";

import { useActionState } from "react";
import { loginAction } from "@/actions/auth/auth.actions";
import { loginSchema, type LoginInput } from "@/schemas/auth.schema";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";

export default function LoginForm() {
  const [state, formAction] = useActionState(loginAction, { error: null });
  const [fieldErrors, setFieldErrors] = useState<Partial<LoginInput>>({});

  // Show server-side errors safely
  useEffect(() => {
    if (state?.error) {
      toast.error(state.error);
    }
  }, [state?.error]);

  function handleClientValidation(e: React.FormEvent<HTMLFormElement>) {
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const parsed = loginSchema.safeParse(data);

    if (!parsed.success) {
      e.preventDefault(); // stop submission
      const errors: Partial<LoginInput> = {};
      parsed.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof LoginInput;
        errors[field] = issue.message;
      });
      setFieldErrors(errors);
      return;
    }

    // Clear previous errors before actual submit
    setFieldErrors({});
  }

  return (
    <form
      action={formAction}
      onSubmit={handleClientValidation}
      className="w-full max-w-md mx-auto space-y-8"
      noValidate
    >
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
          className={`input shadow-natural hover:shadow-deep ${fieldErrors.email ? "border-red-500" : ""}`}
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
          className={`input shadow-natural hover:shadow-deep ${fieldErrors.password ? "border-red-500" : ""}`}
          placeholder="••••••••"
        />
        {fieldErrors.password && <p className="text-red-500 text-sm">{fieldErrors.password}</p>}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={state.submitting}
        className="btn-black relative overflow-hidden w-full flex items-center justify-center group mt-6"
      >
        <span className="relative z-10 flex items-center gap-3">
          {state.submitting && <Loader2 className="w-6 h-6 animate-spin" />}
          <span>{state.submitting ? "Logging in..." : "Log in"}</span>
        </span>
        <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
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
