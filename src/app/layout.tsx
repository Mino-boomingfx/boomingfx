import type { Metadata } from "next";
import { Lato, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { ContentProvider } from "@/context/ContentContext";
import ClientLayout from "@/components/ClientLayout";

const lato = Lato({ 
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  display: "swap"
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-serif",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://boomingfx.org"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://boomingfx.org",
    siteName: "BoomingFX",
    title: "BoomingFX - Market Trading Analytics",
    description: "BoomingFX is Edmonton's trading education community. Learn forex, commodities and crypto with live mentorship.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "BoomingFX Edmonton" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BoomingFX - Market Trading Analytics",
    images: ["/og-image.jpg"],
  },
  title: "BoomingFX - Market Trading Analytics",
  description: "BoomingFX brings 7+ years of trading industry expertise to the table, providing you with proven strategies and insights to accelerate your success and minimize losses.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" type="image/png" sizes="32x32" href="/icon.png?v=5" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png?v=5" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=5" />
        <link rel="shortcut icon" href="/favicon.ico?v=5" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                { "@type": "WebSite", name: "BoomingFX", url: "https://boomingfx.org" },
                {
                  "@type": "Organization",
                  name: "BoomingFX",
                  url: "https://boomingfx.org",
                  logo: "https://boomingfx.org/boomingfx_logo.png",
                  image: "https://boomingfx.org/edmonton-building.jpg",
                },
              ],
            }),
          }}
        />
      </head>
      <body className={`${lato.className} ${serif.variable} bg-gray-50 text-black antialiased`}>
        <ContentProvider>
          <ClientLayout>
            {children}
          </ClientLayout>
        </ContentProvider>
      </body>
    </html>
  );
}
