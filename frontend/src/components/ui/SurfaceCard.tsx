import type { ReactNode } from "react";

interface SurfaceCardProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export function SurfaceCard({ title, description, children }: SurfaceCardProps) {
  return (
    <section className="fb-card p-4 sm:p-5">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-fb-text2">{description}</p>
      {children && <div className="mt-4">{children}</div>}
    </section>
  );
}
