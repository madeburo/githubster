"use client";

import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Locale } from "@/lib/i18n";
import { LocaleProvider } from "@/lib/locale-context";

export function SitePageChrome({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <LocaleProvider initialLocale={locale}>
      <SiteHeader />
      {children}
      <SiteFooter />
    </LocaleProvider>
  );
}
