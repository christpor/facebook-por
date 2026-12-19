"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { FacebookLogo } from "@/components/ui/Logo";

const LoginSchema = z.object({
  email: z.string().trim().min(1, "Email or phone is required"),
  password: z.string().min(1, "Password is required")
});

type LoginValues = { email: string; password: string };
type LoginErrors = Partial<Record<keyof LoginValues, string>>;

const EMPTY: LoginValues = { email: "", password: "" };

export function LoginForm() {
  const router = useRouter();
  const [values, setValues] = useState<LoginValues>(EMPTY);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting">("idle");

  function update(key: keyof LoginValues, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (status !== "idle") setStatus("idle");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = LoginSchema.safeParse(values);
    if (!parsed.success) {
      const next: LoginErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof LoginValues;
        next[field] = issue.message;
      }
      setErrors(next);
      return;
    }
    setStatus("submitting");
    window.setTimeout(() => {
      router.push("/feed");
    }, 450);
  }

  return (
    <div className="fb-card p-4 shadow-fb sm:p-5">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3">
        <label className="sr-only" htmlFor="login-email">Email or phone</label>
        <input
          id="login-email"
          className="fb-input"
          placeholder="Email address or phone number"
          autoComplete="username"
          value={values.email}
          onChange={(e) => update("email", e.target.value)}
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email && <p className="text-[0.75rem] text-red-600">{errors.email}</p>}
        <label className="sr-only" htmlFor="login-password">Password</label>
        <input
          id="login-password"
          className="fb-input"
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          value={values.password}
          onChange={(e) => update("password", e.target.value)}
          aria-invalid={Boolean(errors.password)}
        />
        {errors.password && <p className="text-[0.75rem] text-red-600">{errors.password}</p>}
        <Button type="submit" full disabled={status === "submitting"}>
          {status === "submitting" ? "Opening demo..." : "Log in"}
        </Button>
      </form>
      <p className="mt-3 rounded-md bg-fb-hover px-3 py-2 text-[0.8125rem] text-fb-text2">
        Demo sign-in opens the local feed shell; no Facebook account is used.
      </p>
      <div className="mt-3 text-center text-[0.8125rem]">
        <Link href="/recover" className="hover:underline">Forgotten password?</Link>
      </div>
      <div className="my-4 border-t border-fb-border" />
      <div className="flex justify-center">
        <Link href="/reg">
          <Button variant="green" type="button">Create new account</Button>
        </Link>
      </div>
    </div>
  );
}

export function LoginBrand() {
  return (
    <div className="mb-4 flex items-center gap-2">
      <FacebookLogo size={28} />
      <span className="text-xl font-bold text-fb-blue">facebook</span>
    </div>
  );
}
