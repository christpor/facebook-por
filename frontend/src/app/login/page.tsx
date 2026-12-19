import type { Metadata } from "next";
import { AuthShell } from "@/components/common/AuthShell";
import { LoginBrand, LoginForm } from "@/features/auth/LoginForm";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <AuthShell>
      <LoginBrand />
      <LoginForm />
      <p className="mt-4 text-center text-[0.8125rem] text-fb-text2">
        Educational reconstruction. No real Meta services are connected.
      </p>
    </AuthShell>
  );
}
