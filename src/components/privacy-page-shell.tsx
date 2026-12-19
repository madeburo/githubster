"use client";

import { PrivacyPageContent } from "@/components/privacy-page";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Locale } from "@/lib/i18n";
import { LocaleProvider } from "@/lib/locale-context";

export function PrivacyPageShell({ locale }: { locale: Locale }) {
  return (
    <LocaleProvider initialLocale={locale}>
      <SiteHeader />
      <PrivacyPageContent locale={locale} />
      <SiteFooter />
    </LocaleProvider>
  );
}
