import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Shared building blocks for the BoomingFX public pages.
 * White background, deep blue accents, serif headlines, consistent spacing.
 */

export function Container({
  children,
  className = "",
  narrow = false,
}: {
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <div className={`mx-auto w-full px-5 sm:px-8 ${narrow ? "max-w-4xl" : "max-w-7xl"} ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] ${
        light ? "text-blue-200" : "text-brand"
      }`}
    >
      <span className={`h-px w-8 ${light ? "bg-blue-300" : "bg-brand"}`} aria-hidden="true" />
      {children}
    </p>
  );
}

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  external?: boolean;
  className?: string;
  arrow?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  arrow = true,
}: ButtonProps) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-[15px] font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
  const styles = {
    primary:
      "bg-brand text-white shadow-sm hover:bg-brand-deep hover:shadow-md focus-visible:ring-brand",
    secondary:
      "border border-brand/30 bg-white text-brand hover:border-brand hover:bg-brand-tint focus-visible:ring-brand",
    light:
      "bg-white text-brand hover:bg-brand-tint shadow-sm focus-visible:ring-white focus-visible:ring-offset-brand-deep",
  }[variant];
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
      )}
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${styles} ${className}`}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {content}
    </Link>
  );
}

/** Page header used by every inner page. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
  align = "left",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <section className="relative overflow-hidden border-b border-brand-line bg-gradient-to-b from-brand-tint to-white">
      <div className="bg-blueprint absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <Container className="relative py-16 md:py-24">
        <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
          {eyebrow && (
            <div className={center ? "flex justify-center" : ""}>
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
          )}
          <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.1] tracking-tight text-brand-deep text-balance sm:text-5xl md:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 text-lg leading-relaxed text-slate-600 md:text-xl">{subtitle}</p>
          )}
          {children && <div className={`mt-8 flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>{children}</div>}
        </div>
      </Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <div className={`reveal mb-12 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <div className={center ? "flex justify-center" : ""}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
      )}
      <h2 className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-brand-deep text-balance md:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">{subtitle}</p>}
    </div>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-brand-line bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-[0_12px_32px_-12px_rgba(0,65,133,0.25)] ${className}`}
    >
      {children}
    </div>
  );
}

/** Deep blue call to action band. */
export function CtaBand({
  title,
  subtitle,
  buttonText,
  href,
  external = false,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  buttonText: string;
  href: string;
  external?: boolean;
}) {
  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <div className="reveal relative overflow-hidden rounded-3xl bg-brand-deep px-6 py-12 sm:px-12 md:py-16">
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage: "linear-gradient(to left, black, transparent 80%)",
              WebkitMaskImage: "linear-gradient(to left, black, transparent 80%)",
            }}
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-bold leading-tight text-white text-balance md:text-4xl">
                {title}
              </h2>
              {subtitle && <p className="mt-4 text-base leading-relaxed text-blue-100 md:text-lg">{subtitle}</p>}
            </div>
            <ButtonLink href={href} variant="light" external={external} className="shrink-0">
              {buttonText}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
