import type { Metadata } from "next";
import { SurfaceShell } from "@/components/common/SurfaceShell";

export const metadata: Metadata = { title: "Settings" };

export default function Page() {
  return (
    <SurfaceShell
      title="Settings"
      notice="Settings"
      description="Account and privacy settings shell."
      cards={[
        { title: "Account", description: "Account settings require sign-in." },
        { title: "Privacy", description: "Privacy controls require sign-in." },
        { title: "Security", description: "Security settings require sign-in." },
        { title: "Notifications", description: "Notification settings require sign-in." }
      ]}
    />
  );
}
