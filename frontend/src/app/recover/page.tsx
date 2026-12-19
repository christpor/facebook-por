import type { Metadata } from "next";
import { RecoverForm } from "@/features/auth/RecoverForm";

export const metadata: Metadata = { title: "Forgot password" };

export default function RecoverPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-fb-bg px-4 py-10">
      <div className="w-full max-w-[500px]"><RecoverForm /></div>
    </main>
  );
}
