import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/packages" },
  openGraph: { url: "https://boomingfx.org/packages" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
