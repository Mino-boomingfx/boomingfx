import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/faq" },
  openGraph: { url: "https://boomingfx.org/faq" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
