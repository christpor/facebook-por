import type { Metadata } from "next";
import { AuthShell } from "@/components/common/AuthShell";
import { LoginBrand } from "@/features/auth/LoginForm";
import { RegisterForm } from "@/features/auth/RegisterForm";

export const metadata: Metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <AuthShell>
      <div className="w-full max-w-[396px]">
        <LoginBrand />
        <RegisterForm />
      </div>
    </AuthShell>
  );
}
