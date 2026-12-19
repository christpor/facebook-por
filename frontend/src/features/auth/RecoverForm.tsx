"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { z } from "zod";
import { Button } from "@/components/ui/Button";

const Schema = z.object({ account: z.string().trim().min(1, "Enter your email or phone number") });

export function RecoverForm() {
  const [account, setAccount] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    const parsed = Schema.safeParse({ account });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    setError(null);
    setSent(true);
  }

  return (
    <div className="fb-card p-4 shadow-fb sm:p-6">
      <h1 className="text-center text-xl font-bold">Find Your Account</h1>
      <p className="mt-3 text-center text-sm text-fb-text2">
        Enter your email address or phone number to search for your account.
      </p>
      <form onSubmit={submit} noValidate className="mt-5 flex flex-col gap-3">
        <label className="sr-only" htmlFor="recover-account">Email or phone</label>
        <input
          id="recover-account"
          className="fb-input"
          placeholder="Email address or phone number"
          value={account}
          onChange={(e) => { setAccount(e.target.value); setSent(false); }}
          aria-invalid={Boolean(error)}
        />
        {error && <p className="text-xs text-red-600">{error}</p>}
        <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Link href="/login" className="contents"><Button type="button" variant="secondary">Cancel</Button></Link>
          <Button type="submit">Search</Button>
        </div>
      </form>
      {sent && <p role="status" className="mt-4 rounded-md bg-fb-hover px-3 py-2 text-center text-sm">Demo only — no recovery message was sent.</p>}
    </div>
  );
}
