"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale-context";
import type { Locale } from "@/lib/i18n";

const copyLabels: Record<Locale, string> = {
  ru: "Скопировать ссылку на профиль",
  id: "Salin tautan profil",
  en: "Copy profile link",
  de: "Profillink kopieren",
  fr: "Copier le lien du profil",
  es: "Copiar enlace del perfil",
  it: "Copia link del profilo",
  pt: "Copiar link do perfil",
  nl: "Profiellink kopiëren",
  pl: "Kopiuj link do profilu",
  da: "Kopiér profillink",
  tr: "Profil bağlantısını kopyala",
  uk: "Копіювати посилання профілю",
  zh: "复制个人资料链接",
  ja: "プロフィールリンクをコピー",
  ko: "프로필 링크 복사",
  he: "העתקת קישור לפרופיל",
  ar: "نسخ رابط الملف الشخصي",
  sv: "Kopiera profillänk",
  no: "Kopier profillenke",
  cs: "Kopírovat odkaz na profil",
  hu: "Profilhivatkozás másolása",
};

interface ShareButtonProps {
  username: string;
}

export function ShareButton({ username }: ShareButtonProps) {
  const { t, locale } = useLocale();
  const [copied, setCopied] = useState<"share" | "copy" | null>(null);
  const localePath = locale === "en" ? "" : `/${locale}`;
  const url = `${typeof window === "undefined" ? "" : window.location.origin}${localePath}?user=${encodeURIComponent(username)}`;

  function markCopied(source: "share" | "copy") {
    setCopied(source);
    window.setTimeout(() => setCopied(null), 2000);
  }

  async function handleShare() {
    if (navigator.share) {
      try {
        await navigator.share({ title: `Githubster — @${username}`, url });
        return;
      } catch {
        // fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      markCopied("share");
    } catch {
      // silent fail
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      markCopied("copy");
    } catch {
      // Clipboard access can be unavailable in an insecure browser context.
    }
  }

  const shareLabel = t.share?.button ?? "Share";
  const copyLabel = copyLabels[locale];
  const check = (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-emerald-600 dark:text-emerald-400"
    >
      <path d="m4 12 5 5L20 6" />
    </svg>
  );
  return (
    <div className="profile-actions">
      <button
        type="button"
        onClick={handleShare}
        className="action round"
        aria-label={shareLabel}
        title={shareLabel}
      >
        {copied === "share" ? (
          check
        ) : (
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <path d="m8.59 13.51 6.83 3.98m0-10.98-6.83 3.98" />
          </svg>
        )}
      </button>
      <button
        type="button"
        onClick={handleCopy}
        className="action round"
        aria-label={copyLabel}
        title={copyLabel}
      >
        {copied === "copy" ? (
          check
        ) : (
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="8" y="8" width="13" height="13" rx="2" />
            <path d="M15 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1" />
          </svg>
        )}
      </button>
      <span className="sr-only" role="status">
        {copied && (t.share?.copied ?? "Copied!")}
      </span>
    </div>
  );
}
