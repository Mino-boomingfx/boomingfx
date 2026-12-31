import React from "react";

/** A numbered clause card used on the legal pages. */
export default function LegalSection({
  label,
  title,
  icon,
  children,
  note,
}: {
  label: string;
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  note?: React.ReactNode;
}) {
  return (
    <section className="reveal rounded-2xl border border-brand-line bg-white p-7 shadow-sm md:p-10">
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand">{icon}</span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{label}</p>
          <h2 className="mt-1 font-serif text-2xl font-bold leading-snug text-brand-deep">{title}</h2>
        </div>
      </div>
      <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700">{children}</div>
      {note && <div className="mt-6 rounded-xl border border-brand-line bg-brand-tint p-4 text-sm leading-relaxed text-slate-700">{note}</div>}
    </section>
  );
}
