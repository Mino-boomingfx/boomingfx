"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import Header from "@/components/Header";
import { useSiteContent } from "@/context/ContentContext";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { content } = useSiteContent();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return <>{children}</>;
  }

  const linkClass = "text-blue-100/80 transition-colors hover:text-white";

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-brand focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Header />

      <main id="main-content" className="flex-grow">
        {children}
      </main>

      <footer className="bg-brand-deep text-white">
        <div className="mx-auto w-full max-w-7xl px-5 pb-8 pt-16 sm:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <div className="inline-flex rounded-xl bg-white p-2.5">
                <Image src="/boomingfx_logo.png" alt="BoomingFX logo" width={550} height={550} className="h-14 w-14 object-contain" />
              </div>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-blue-100/80">
                BoomingFX brings 7+ years of elite trading expertise to the table. We provide you with proven strategies and actionable insights to accelerate your success and minimize losses in the global markets.
              </p>
            </div>

            <div className="lg:col-span-2">
              <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-blue-200">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                <li><Link href="/" className={linkClass}>Home</Link></li>
                <li><Link href="/about-me" className={linkClass}>About Me</Link></li>
                <li><Link href="/why-boomingfx" className={linkClass}>Why BoomingFX</Link></li>
                <li><Link href="/packages" className={linkClass}>Packages</Link></li>
                <li><Link href="/our-team" className={linkClass}>Our Team</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-blue-200">Explore</h4>
              <ul className="space-y-3 text-sm">
                <li><Link href="/media" className={linkClass}>Media</Link></li>
                <li><Link href="/testimonial" className={linkClass}>Testimonials</Link></li>
                <li><Link href="/faq" className={linkClass}>FAQ</Link></li>
                <li><Link href="/contact-us" className={linkClass}>Contact Us</Link></li>
                <li><Link href="/refund-policy" className={linkClass}>Refund Policy</Link></li>
                <li><Link href="/disclaimer" className={linkClass}>Disclaimer</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-blue-200">Contact Office</h4>
              <p className="text-sm leading-relaxed text-blue-100/80">
                {content.general.officeAddress}
                <br />
                Support:{" "}
                <a href={`mailto:${content.general.supportEmail}`} className="font-semibold text-white underline-offset-4 hover:underline">
                  {content.general.supportEmail}
                </a>
              </p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs">
                <Link href="/refund-policy" className={linkClass}>Refund &amp; Cancellation Policy</Link>
                <Link href="/disclaimer" className={linkClass}>Legal Disclaimer</Link>
              </div>
            </div>
          </div>

          <p className="mt-14 rounded-lg border border-white/10 bg-white/5 px-5 py-4 text-xs leading-relaxed text-blue-100/80">
            <strong className="font-bold text-white">Risk notice:</strong> Trading involves risk, and you can lose money. BoomingFX provides education only. Nothing on this website is financial advice or a promise of results.
          </p>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-blue-100/60 md:flex-row">
            <p>
              &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> BoomingFX. All Rights Reserved.
            </p>
            <p>Edmonton, Alberta, Canada</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
