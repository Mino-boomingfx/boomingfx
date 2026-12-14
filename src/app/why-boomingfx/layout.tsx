import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/why-boomingfx" },
  openGraph: { url: "https://boomingfx.org/why-boomingfx" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
