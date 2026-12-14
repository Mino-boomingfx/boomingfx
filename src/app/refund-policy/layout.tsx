import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/refund-policy" },
  openGraph: { url: "https://boomingfx.org/refund-policy" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
