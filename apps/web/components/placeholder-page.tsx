import { Card } from "@booking-saas/ui";
import type { ReactNode } from "react";

type PlaceholderPageProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

export function PlaceholderPage({ title, description, children }: PlaceholderPageProps) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 px-6 py-10">
      <Card className="bg-slate-950 text-white">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Booking SaaS</p>
        <h1 className="mt-3 text-3xl font-semibold">{title}</h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-300">{description}</p>
      </Card>
      {children}
    </main>
  );
}
