import Link from "next/link";
import { ReactNode } from "react";

// Small shared UI primitives kept in one file to avoid file sprawl.

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 ${className}`}
    >
      {children}
    </div>
  );
}

export function ScoreRing({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="42" className="fill-none stroke-slate-100" strokeWidth="10" />
          <circle
            cx="50"
            cy="50"
            r="42"
            className="fill-none stroke-brand"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={`${(value / 100) * 264} 264`}
          />
        </svg>
        <span className="absolute text-xl font-bold text-slate-800">{value}%</span>
      </div>
      <span className="mt-2 text-xs font-medium text-slate-500">{label}</span>
    </div>
  );
}

export function Pill({
  children,
  tone = "brand",
}: {
  children: ReactNode;
  tone?: "brand" | "green" | "red" | "slate";
}) {
  const tones: Record<string, string> = {
    brand: "bg-brand-light text-brand-dark",
    green: "bg-emerald-50 text-emerald-700",
    red: "bg-rose-50 text-rose-700",
    slate: "bg-slate-100 text-slate-600",
  };
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function CTA({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
}) {
  const styles =
    variant === "primary"
      ? "bg-brand text-white hover:bg-brand-dark"
      : "border border-brand text-brand hover:bg-brand-light";
  return (
    <Link
      href={href}
      className={`block rounded-xl px-4 py-3 text-center text-sm font-semibold transition ${styles}`}
    >
      {children}
    </Link>
  );
}

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="mb-4">
      <h1 className="text-xl font-bold text-slate-900">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
    </header>
  );
}
