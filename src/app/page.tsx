import Link from "next/link";
import { Database, Rocket, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";

const stacks = [
  {
    title: "Prisma ORM",
    description: "Typed DB access with a ready PostgreSQL schema and singleton client.",
    icon: Database,
  },
  {
    title: "Supabase",
    description: "Server and browser clients preconfigured for App Router.",
    icon: ShieldCheck,
  },
  {
    title: "TanStack Query",
    description: "Global QueryClient provider with sensible defaults and devtools.",
    icon: Rocket,
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-10 px-6 py-16">
      <header className="space-y-4">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-700">Template Ready</p>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">Elyfinn Next.js Standard Template</h1>
        <p className="max-w-2xl text-zinc-600">
          Includes Prisma, Supabase, shadcn/ui, TanStack Query, Playwright e2e, and GitHub Actions CI.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        {stacks.map((item) => (
          <article key={item.title} className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
            <item.icon className="mb-4 h-5 w-5 text-emerald-600" />
            <h2 className="text-lg font-semibold text-zinc-900">{item.title}</h2>
            <p className="mt-2 text-sm text-zinc-600">{item.description}</p>
          </article>
        ))}
      </section>

      <section className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href="https://ui.shadcn.com/docs" target="_blank" rel="noreferrer">
            shadcn/ui Docs
          </Link>
        </Button>
        <Button variant="secondary" asChild>
          <Link href="https://tanstack.com/query/latest" target="_blank" rel="noreferrer">
            TanStack Query
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="https://supabase.com/docs" target="_blank" rel="noreferrer">
            Supabase Docs
          </Link>
        </Button>
      </section>
    </main>
  );
}
