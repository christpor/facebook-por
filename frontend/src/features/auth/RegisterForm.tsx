"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { z } from "zod";
import { Button } from "@/components/ui/Button";

const RegisterSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(8, "Use at least 8 characters"),
  birthday: z.string().min(1, "Birthday is required"),
  gender: z.enum(["female", "male", "custom"])
});

type Values = z.infer<typeof RegisterSchema>;
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  birthday: "",
  gender: "custom"
};

export function RegisterForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  function set<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setDone(false);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const parsed = RegisterSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        next[issue.path[0] as keyof Values] = issue.message;
      }
      setErrors(next);
      return;
    }
    setDone(true);
  }

  return (
    <div className="fb-card p-4 shadow-fb sm:p-6">
      <h2 className="mb-1 text-2xl font-bold">Create a new account</h2>
      <p className="mb-5 text-sm text-fb-text2">It&apos;s quick and easy.</p>
      <form onSubmit={submit} noValidate className="flex flex-col gap-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <input className="fb-input" placeholder="First name" value={values.firstName} onChange={(e) => set("firstName", e.target.value)} aria-label="First name" />
            {errors.firstName && <p className="mt-1 text-xs text-red-600">{errors.firstName}</p>}
          </div>
          <div>
            <input className="fb-input" placeholder="Last name" value={values.lastName} onChange={(e) => set("lastName", e.target.value)} aria-label="Last name" />
            {errors.lastName && <p className="mt-1 text-xs text-red-600">{errors.lastName}</p>}
          </div>
        </div>
        <div>
          <input className="fb-input" type="email" placeholder="Mobile number or email address" value={values.email} onChange={(e) => set("email", e.target.value)} aria-label="Email address" />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>
        <div>
          <input className="fb-input" type="password" placeholder="New password" value={values.password} onChange={(e) => set("password", e.target.value)} aria-label="New password" />
          {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-fb-text2" htmlFor="birthday">Birthday</label>
          <input id="birthday" className="fb-input mt-1" type="date" value={values.birthday} onChange={(e) => set("birthday", e.target.value)} />
          {errors.birthday && <p className="mt-1 text-xs text-red-600">{errors.birthday}</p>}
        </div>
        <fieldset className="mt-1">
          <legend className="text-xs font-semibold text-fb-text2">Gender</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {(["female", "male", "custom"] as const).map((option) => (
              <label key={option} className="flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-md border border-fb-border px-3 text-sm capitalize has-[:checked]:border-fb-blue has-[:checked]:bg-blue-50">
                <input className="sr-only" type="radio" name="gender" value={option} checked={values.gender === option} onChange={() => set("gender", option)} />
                {option}
              </label>
            ))}
          </div>
        </fieldset>
        <p className="mt-2 text-xs leading-relaxed text-fb-text2">
          By clicking Sign Up, you agree to our Terms, Privacy Policy and Cookies Policy. This form is a local UI demonstration only.
        </p>
        <Button type="submit" full variant="green">Sign Up</Button>
      </form>
      {done && <p role="status" className="mt-3 rounded-md bg-green-50 px-3 py-2 text-sm text-green-800">Demo validation passed. No account was created.</p>}
      <div className="mt-4 text-center text-sm">
        <Link href="/login" className="text-fb-blue hover:underline">Already have an account?</Link>
      </div>
    </div>
  );
}
