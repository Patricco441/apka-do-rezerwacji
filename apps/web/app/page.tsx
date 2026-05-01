import Link from "next/link";

import { Card } from "@booking-saas/ui";

import { PlaceholderPage } from "../components/placeholder-page";

export default function HomePage() {
  return (
    <PlaceholderPage
      title="Monorepo gotowe do budowy MVP"
      description="To jest bootstrap projektu. Kolejne iteracje dołożą auth, tenant context, booking engine i pełny dashboard."
    >
      <Card>
        <div className="flex flex-col gap-4">
          <p className="text-sm text-slate-600">
            Startowe ścieżki aplikacji zostały już przygotowane zgodnie z architekturą produktu.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/demo-org/book"
              className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              Publiczny booking
            </Link>
            <Link
              href="/dashboard/demo-org/calendar"
              className="inline-flex items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-900 ring-1 ring-slate-200 transition hover:bg-slate-100"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </Card>
    </PlaceholderPage>
  );
}
