import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./site.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE_URL } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const lato = localFont({
  src: [
    { path: "../fonts/Lato-Light.ttf", weight: "300", style: "normal" },
    { path: "../fonts/Lato-Regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/Lato-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../fonts/Lato-Bold.ttf", weight: "700", style: "normal" },
    { path: "../fonts/Lato-Black.ttf", weight: "900", style: "normal" },
  ],
  variable: "--font-lato",
});

// Each page sets its own title and description. Pages write the full title, so no template suffix is added here.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Athenium Consulting", template: "%s" },
  description: "Connected technologies meet industry expertise.",
  openGraph: {
    type: "website",
    siteName: "Athenium Consulting",
    locale: "en_ZA",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" className={`${lato.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col"><SiteHeader />
        {children}
        <SiteFooter />
        <Analytics />
        <SpeedInsights /></body>
    </html>
  );
}
