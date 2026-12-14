import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/testimonial" },
  openGraph: { url: "https://boomingfx.org/testimonial" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
