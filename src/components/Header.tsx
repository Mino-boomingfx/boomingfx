"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Me", href: "/about-me" },
  { name: "Why BoomingFX", href: "/why-boomingfx" },
  { name: "Packages", href: "/packages" },
  { name: "Our Team", href: "/our-team" },
  { name: "Media", href: "/media" },
  { name: "Testimonials", href: "/testimonial" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact Us", href: "/contact-us" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu when the page changes and lock page scroll while it is open.
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-brand-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center" aria-label="BoomingFX home">
          <Image
            src="/boomingfx_logo.png"
            alt="BoomingFX logo"
            width={550}
            height={550}
            priority
            className="h-12 w-12 object-contain"
          />
          <span className="ml-3 hidden font-serif text-xl font-bold tracking-tight text-brand-deep sm:inline">
            BoomingFX
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`relative rounded-md px-3 py-2 text-[14px] font-semibold transition-colors ${
                isActive(link.href) ? "text-brand" : "text-slate-600 hover:text-brand"
              }`}
            >
              {link.name}
              {isActive(link.href) && (
                <span className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-brand" aria-hidden="true" />
              )}
            </Link>
          ))}
          <Link
            href="/packages"
            className="ml-4 rounded-lg bg-brand px-5 py-2.5 text-[14px] font-bold text-white shadow-sm transition-all hover:bg-brand-deep hover:shadow-md"
          >
            Join Mentorship
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          className="-mr-2 rounded-md p-2 text-brand-deep transition-colors hover:bg-brand-tint xl:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

    </header>

      {isOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto border-t border-brand-line bg-white xl:hidden"
        >
          <nav className="mx-auto flex max-w-xl flex-col px-5 py-6" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`border-b border-brand-line py-4 text-lg font-semibold transition-colors ${
                  isActive(link.href) ? "text-brand" : "text-slate-800 hover:text-brand"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/packages"
              className="mt-8 rounded-lg bg-brand px-6 py-4 text-center text-base font-bold text-white shadow-sm hover:bg-brand-deep"
            >
              Join Mentorship
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
