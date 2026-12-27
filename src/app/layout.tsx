import type { Metadata } from "next";
import Script from "next/script";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { getSiteUrl } from "@/config/tools";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "QuickDoc Tools — Instant Photo Resizer, ID Card Print & PDF Utilities",
    template: "%s",
  },
  description:
    "100% browser-side, zero-upload tools for document & form preparation: PAN & exam photo resizer (300/600 DPI), CR80 ID card & passport sheet A4 PDF maker, WhatsApp scan cleaner, JPG to PDF, and age calculator.",
  keywords: [
    "csc tools",
    "smart csc tools",
    "pan photo resizer nsdl",
    "aadhaar cr80 print pdf",
    "passport photo sheet a4",
    "whatsapp document cleaner",
    "sarkari exam age calculator",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const adsensePubId = process.env.NEXT_PUBLIC_ADSENSE_PUB_ID;

  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-slate-50 font-sans text-slate-900">
        {adsensePubId && (
          <Script
            id="google-adsense"
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsensePubId}`}
            crossOrigin="anonymous"
          />
        )}
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
