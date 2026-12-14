import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource-variable/alexandria";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "./globals.css";
import { SITE } from "@/lib/site";
import { LeadProvider } from "@/components/lead";
import CookieConsent from "@/components/cookie-consent";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: "مشروعات معمار المرشدي | أسعار وأنظمة سداد",
  description: "مشروعات معمار المرشدي: قطامية جيت، ريحانة أفينيو، ويست كورتس، ليك فرونت، لاند مارك، وزهرة الساحل الشمالي — أسعار استرشادية وأنظمة سداد حتى 10 سنوات.",
};

export const viewport: Viewport = { themeColor: "#0e2430" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">
        {SITE.gtagId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gtagId}`} strategy="afterInteractive" />
            <Script id="gtag" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${SITE.gtagId}');`}</Script>
          </>
        )}
        <LeadProvider>
          {children}
          <CookieConsent />
        </LeadProvider>
      </body>
    </html>
  );
}
