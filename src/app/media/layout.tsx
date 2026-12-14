import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/media" },
  openGraph: { url: "https://boomingfx.org/media" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
