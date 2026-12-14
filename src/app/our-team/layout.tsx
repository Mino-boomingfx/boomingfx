import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/our-team" },
  openGraph: { url: "https://boomingfx.org/our-team" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
