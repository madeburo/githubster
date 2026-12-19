import { Onest } from "next/font/google";
import { ErrorBoundary } from "@/components/error-boundary";
import { JsonLd } from "@/components/json-ld";
import { KofiWidget } from "@/components/kofi-widget";
import { PwaRegistration } from "@/components/pwa-registration";
import type { Locale } from "@/lib/i18n";
import "./globals.css";

const onest = Onest({
  subsets: ["latin", "cyrillic"],
  variable: "--font-onest",
  display: "swap",
  adjustFontFallback: false,
});

/** The `<html>` document shared by the English and localized root layouts. */
export function RootDocument({
  lang,
  dir,
  children,
}: {
  lang: Locale;
  dir: "ltr" | "rtl";
  children: React.ReactNode;
}) {
  return (
    <html
      lang={lang}
      dir={dir}
      data-scroll-behavior="smooth"
      className={onest.variable}
      suppressHydrationWarning
    >
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1b222c" />
        {process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID && (
          <script
            defer
            src={
              process.env.NEXT_PUBLIC_UMAMI_URL ||
              "https://umami.withnohype.com/mb.js"
            }
            data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
          />
        )}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark')}})();`,
          }}
        />
        <JsonLd locale={lang} />
      </head>
      <body className="min-h-screen antialiased">
        <ErrorBoundary>{children}</ErrorBoundary>
        <KofiWidget />
        <PwaRegistration />
      </body>
    </html>
  );
}
