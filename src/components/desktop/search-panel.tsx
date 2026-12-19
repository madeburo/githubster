"use client";

import {
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type Ref,
} from "react";
import {
  AtIcon,
  ArrowRightIcon,
  LockIcon,
  SpinnerIcon,
} from "@/components/icons";
import type { Locale } from "@/lib/i18n";
import { useLocale } from "@/lib/locale-context";
import { workspaceCopy } from "@/lib/workspace-content";

const searchShortcut: Record<Locale, { before: string; after: string }> = {
  ru: { before: "Нажмите ", after: ", чтобы перейти к поиску" },
  id: { before: "Tekan ", after: " untuk fokus ke pencarian" },
  en: { before: "Press ", after: " to focus search" },
  zh: { before: "按 ", after: " 聚焦搜索框" },
  ko: { before: "", after: " 키를 눌러 검색창에 포커스" },
  ja: { before: "", after: " キーで検索欄にフォーカス" },
  pt: { before: "Pressione ", after: " para focar na busca" },
  es: { before: "Pulsa ", after: " para enfocar la búsqueda" },
  de: { before: "Drücke ", after: ", um die Suche zu fokussieren" },
  fr: { before: "Appuyez sur ", after: " pour activer la recherche" },
  it: { before: "Premi ", after: " per attivare la ricerca" },
  uk: { before: "Натисніть ", after: ", щоб перейти до пошуку" },
  he: { before: "לחצו על ", after: " כדי להתמקד בחיפוש" },
  tr: { before: "Aramaya odaklanmak için ", after: " tuşuna basın" },
  ar: { before: "اضغط على ", after: " للتركيز على البحث" },
  pl: { before: "Naciśnij ", after: ", aby przejść do wyszukiwania" },
  nl: { before: "Druk op ", after: " om de zoekbalk te activeren" },
  da: { before: "Tryk på ", after: " for at fokusere søgningen" },
  sv: { before: "Tryck på ", after: " för att fokusera sökfältet" },
  no: { before: "Trykk på ", after: " for å fokusere søkefeltet" },
  cs: { before: "Stiskněte ", after: " pro přechod do vyhledávání" },
  hu: { before: "Nyomd meg a ", after: " billentyűt a kereséshez" },
};

export type SearchPanelHandle = {
  /** Reveals the optional token field and focuses it (used by the rate-limit error). */
  openToken: () => void;
};

interface SearchPanelProps {
  ref?: Ref<SearchPanelHandle>;
  onSearch: (username: string, token?: string) => void;
  isLoading: boolean;
  token: string;
  setToken: (value: string) => void;
  compact: boolean;
  /** Username of the lookup on screen; the field follows it (shared `?user=` links, Home reset). */
  searchedUser?: string | null;
}

export function SearchPanel({
  ref,
  onSearch,
  isLoading,
  token,
  setToken,
  compact,
  searchedUser = null,
}: SearchPanelProps) {
  const { t, locale } = useLocale();
  const [username, setUsername] = useState(searchedUser ?? "");
  const copy = workspaceCopy[locale];
  const [showTokenField, setShowTokenField] = useState(false);
  const [tokenVisible, setTokenVisible] = useState(false);
  const [syncedUser, setSyncedUser] = useState(searchedUser);
  if (searchedUser !== syncedUser) {
    setSyncedUser(searchedUser);
    setUsername(searchedUser ?? "");
  }
  const usernameRef = useRef<HTMLInputElement>(null);
  const tokenRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const tokenId = useId();
  const shortcutHint = `${searchShortcut[locale].before}/${searchShortcut[locale].after}`;

  useImperativeHandle(ref, () => ({
    openToken: () => {
      setShowTokenField(true);
      // The field mounts on the next render.
      requestAnimationFrame(() => tokenRef.current?.focus());
    },
  }));

  // Keyboard shortcut: "/" to focus search
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (
        e.key !== "/" ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        document.querySelector("dialog[open]")
      )
        return;
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable
      ) {
        return;
      }
      e.preventDefault();
      usernameRef.current?.focus();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isLoading) return;
    // Native autofill does not always emit a change event before Enter.
    const user = (usernameRef.current?.value ?? username)
      .trim()
      .replace(/^@/, "");
    if (!user) {
      usernameRef.current?.focus();
      return;
    }
    const activeToken = (tokenRef.current?.value ?? token).trim();
    setToken(activeToken);
    setShowTokenField(false);
    setTokenVisible(false);
    onSearch(user, activeToken || undefined);
  }

  function handleSearchKeyDown(e: ReactKeyboardEvent<HTMLInputElement>) {
    if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
    e.preventDefault();
    if (!e.repeat) e.currentTarget.form?.requestSubmit();
  }

  return (
    <form
      onSubmit={handleSubmit}
      onKeyDown={(e) => {
        if (e.key === "Escape" && showTokenField) {
          e.preventDefault();
          setShowTokenField(false);
          setTokenVisible(false);
          usernameRef.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (compact && !event.currentTarget.contains(event.relatedTarget)) {
          setShowTokenField(false);
          setTokenVisible(false);
        }
      }}
      action={locale === "en" ? "/" : `/${locale}`}
      method="get"
      className="lookup"
      role="search"
      autoComplete="off"
    >
      <div className="field">
        <AtIcon size={18} />
        <label htmlFor={inputId} className="sr-only">
          {t.search.placeholder}
        </label>
        <input
          ref={usernameRef}
          id={inputId}
          type="search"
          name="user"
          placeholder={t.search.placeholder}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={handleSearchKeyDown}
          title={shortcutHint}
          required
          disabled={isLoading}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
          aria-keyshortcuts="/"
        />
        {compact && (
          <button
            type="button"
            className="action round token-switch"
            title={t.search.tokenToggle}
            aria-label={
              showTokenField ? t.search.tokenHide : t.search.tokenToggle
            }
            aria-expanded={showTokenField}
            data-active={!!token}
            onClick={() => {
              setShowTokenField(!showTokenField);
              setTokenVisible(false);
            }}
          >
            <LockIcon size={15} />
          </button>
        )}
        <button
          type="submit"
          disabled={isLoading}
          className="action primary"
          aria-label={isLoading ? t.search.loading : t.search.button}
        >
          <span>{isLoading ? t.search.loading : t.search.button}</span>
          {isLoading ? (
            <SpinnerIcon size={17} className="animate-spin" />
          ) : (
            <ArrowRightIcon size={19} className="rtl:rotate-180" />
          )}
        </button>
      </div>
      <div className="token-controls">
        {!compact && (
          <div className="micro">
            <LockIcon size={14} />
            {copy.hint}
            <span aria-hidden="true">·</span>
            <button
              type="button"
              className="token-switch"
              title={t.search.tokenToggle}
              data-active={!!token}
              aria-expanded={showTokenField}
              aria-label={
                showTokenField ? t.search.tokenHide : t.search.tokenToggle
              }
              onClick={() => {
                setShowTokenField(!showTokenField);
                setTokenVisible(false);
              }}
            >
              {copy.token} {token ? "✓" : showTokenField ? "−" : "+"}
            </button>
          </div>
        )}
        {showTokenField && (
          <div
            id={tokenId}
            className="token-box mt-2 space-y-2 animate-fade-in"
          >
            <label
              htmlFor={tokenId + "-field"}
              className="block text-xs text-fg-muted"
            >
              {t.search.tokenToggle}
            </label>
            <div className="flex items-center overflow-hidden rounded-xl border border-line bg-card transition-[border-color,box-shadow] focus-within:border-brand/50 focus-within:ring-4 focus-within:ring-brand/15">
              <input
                ref={tokenRef}
                id={tokenId + "-field"}
                type={tokenVisible ? "text" : "password"}
                placeholder={t.search.tokenPlaceholder}
                value={token}
                onChange={(e) => setToken(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-fg outline-none placeholder:text-fg-subtle"
                disabled={isLoading}
                autoComplete="off"
                spellCheck={false}
                enterKeyHint="search"
                aria-label={t.search.tokenToggle}
                aria-describedby={`${tokenId}-privacy`}
              />
              <button
                type="button"
                onClick={() => setTokenVisible(!tokenVisible)}
                className="cursor-pointer px-3 py-2.5 text-fg-muted transition-opacity hover:opacity-70"
                aria-label={
                  tokenVisible ? t.search.tokenMask : t.search.tokenShow
                }
                title={tokenVisible ? t.search.tokenMask : t.search.tokenShow}
              >
                {tokenVisible ? (
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m3 3 18 18" />
                    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                    <path d="M9.9 4.2A10.8 10.8 0 0 1 12 4c5.5 0 9 8 9 8a18 18 0 0 1-2.1 3.2" />
                    <path d="M6.6 6.6C4.4 8.1 3 12 3 12s3.5 8 9 8a9.8 9.8 0 0 0 4.1-.9" />
                  </svg>
                ) : (
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
              {token && (
                <button
                  type="button"
                  onClick={() => {
                    setToken("");
                    setTokenVisible(false);
                  }}
                  className="cursor-pointer px-3 py-2.5 text-sm text-fg-muted transition-opacity hover:opacity-70"
                  aria-label={t.search.tokenClear}
                  title={t.search.tokenClear}
                >
                  ×
                </button>
              )}
            </div>
            <p
              id={`${tokenId}-privacy`}
              className="px-1 text-[11px] leading-relaxed text-fg-subtle"
            >
              {t.search.tokenPrivacy}
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
