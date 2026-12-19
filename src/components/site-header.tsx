"use client";

import type { ReactNode } from "react";
import { Wordmark } from "@/components/wordmark";
import { GitHubStarButton } from "@/components/github-star-button";
import { LanguageSelector } from "@/components/language-selector";
import { SupportButton } from "@/components/support-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { useLocale } from "@/lib/locale-context";
import { cx, focusRing } from "@/lib/ui";

export function SiteHeader({
  onLogoClick,
  children,
}: {
  onLogoClick?: () => void;
  children?: ReactNode;
}) {
  const { locale } = useLocale();
  const homeHref = locale === "en" ? "/" : `/${locale}`;

  return (
    <header className="site-bar">
      <div className="bar site-content-width">
        <a
          href={homeHref}
          onClick={
            onLogoClick &&
            ((event) => {
              if (
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.button !== 0
              )
                return;
              event.preventDefault();
              onLogoClick();
            })
          }
          className={cx(
            "tap-target rounded-lg transition-opacity hover:opacity-80",
            focusRing,
          )}
          aria-label="Githubster"
        >
          <Wordmark />
        </a>
        {children}
        <div className="tools">
          <LanguageSelector />
          <ThemeToggle />
          <span className="split" aria-hidden="true" />
          <SupportButton />
          <GitHubStarButton />
        </div>
      </div>
    </header>
  );
}
