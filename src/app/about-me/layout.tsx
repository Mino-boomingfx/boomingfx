import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/about-me" },
  openGraph: { url: "https://boomingfx.org/about-me" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
