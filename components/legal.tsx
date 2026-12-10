import type { ReactNode } from "react";
import Link from "next/link";
import { PageHero } from "@/components/marketing";
import { LEGAL } from "@/lib/legal";

const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of use" },
  { href: "/cookies", label: "Cookie policy" },
  { href: "/data-request", label: "Data requests" },
];

/** Shared layout for the privacy, terms and cookie pages. */
export function LegalPage({
  eyebrow,
  title,
  description,
  current,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  current: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={description} />
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-[220px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Legal</p>
          <ul className="mt-3 space-y-1.5">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={
                    l.href === current ? "text-sm font-medium text-white" : "text-sm text-slate-400 transition hover:text-white"
                  }
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
        <article className="min-w-0 max-w-3xl">
          <p className="text-sm text-slate-500">Last updated: {LEGAL.lastUpdated}</p>
          <div className="mt-8 space-y-10">{children}</div>
        </article>
      </div>
    </>
  );
}

export function LegalSection({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-4 text-[15px] leading-relaxed text-slate-300">
      <h2 className="text-xl font-semibold tracking-tight text-white">{title}</h2>
      {children}
    </section>
  );
}

export function LegalList({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5 marker:text-brand-cyan">{children}</ul>;
}

export function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-indigo-300 underline-offset-2 hover:text-white hover:underline">
      {children}
    </Link>
  );
}

export function LegalTable({ headers, rows }: { headers: string[]; rows: ReactNode[][] }) {
  return (
    <div className="glass overflow-x-auto rounded-2xl">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-400">
          <tr>
            {headers.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5 align-top text-slate-300">
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
