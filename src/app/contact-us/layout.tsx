import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/contact-us" },
  openGraph: { url: "https://boomingfx.org/contact-us" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
