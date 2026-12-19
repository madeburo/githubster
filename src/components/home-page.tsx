"use client";

import { useRef, useState } from "react";
import { AboutSection } from "@/components/desktop/feature-cards";
import { NetworkMap } from "@/components/desktop/network-map";
import {
  PersonDialog,
  type NetworkProps,
} from "@/components/desktop/network-profile";
import { NetworkResults } from "@/components/desktop/network-results";
import {
  SearchPanel,
  type SearchPanelHandle,
} from "@/components/desktop/search-panel";
import { EmptyNetwork, SearchError } from "@/components/desktop/search-status";
import { GitHubIcon } from "@/components/icons";
import { ProfileOverviewCard } from "@/components/profile-overview";
import { ProjectSupport } from "@/components/project-support";
import { RateLimit } from "@/components/rate-limit";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkeletonLoader } from "@/components/skeleton-loader";
import type { Locale } from "@/lib/i18n";
import { LocaleProvider, useLocale } from "@/lib/locale-context";
import {
  defaultView,
  type Connection,
  type ExplorerView,
} from "@/lib/network-views";
import { useNetworkSearch } from "@/lib/use-network-search";

export function HomePage({ initialLocale }: { initialLocale: Locale }) {
  return (
    <LocaleProvider key={initialLocale} initialLocale={initialLocale}>
      <HomeContent />
    </LocaleProvider>
  );
}

function HomeContent() {
  const { t } = useLocale();
  const {
    data,
    profileOverview,
    username,
    rateLimit,
    progress,
    isLoading,
    error,
    searchedUser,
    search,
    reset,
  } = useNetworkSearch();
  const [selected, setSelected] = useState<{
    data: typeof data;
    view: ExplorerView;
  } | null>(null);
  const [person, setPerson] = useState<Connection | null>(null);
  const [token, setToken] = useState("");
  const searchRef = useRef<SearchPanelHandle>(null);
  const view =
    data && selected?.data === data ? selected.view : defaultView(data);
  const map = view === "map" && !error && !isLoading;

  function goHome() {
    setSelected(null);
    setPerson(null);
    setToken("");
    reset();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function lookup(user: string, activeToken?: string) {
    setPerson(null);
    setSelected(null);
    void search(user, activeToken);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  const network: NetworkProps | null =
    data && username && profileOverview
      ? {
          username,
          data,
          avatarUrl: profileOverview.avatarUrl,
          onSelect: setPerson,
          onView: (next) => {
            setSelected({ data, view: next });
            if (map || next === "map")
              window.scrollTo({ top: 0, behavior: "instant" });
          },
        }
      : null;

  const form = (
    <SearchPanel
      ref={searchRef}
      compact={!map}
      token={token}
      setToken={setToken}
      onSearch={lookup}
      isLoading={isLoading}
      searchedUser={searchedUser}
    />
  );

  return (
    <div className="network-workspace">
      <SiteHeader onLogoClick={goHome}>{!map && form}</SiteHeader>
      <main className="workspace-main" aria-label="Githubster Explorer">
        {map ? (
          <NetworkMap network={network}>{form}</NetworkMap>
        ) : view === "map" ||
          !network ||
          (!network.data.followers.length && !network.data.following.length) ? (
          <div className="lookup-status" aria-live="polite">
            <h1 className="sr-only">Githubster · {searchedUser}</h1>
            {error ? (
              <SearchError
                error={error}
                isLoading={isLoading}
                onRetry={() =>
                  searchedUser &&
                  lookup(searchedUser, token.trim() || undefined)
                }
                onAddToken={() => searchRef.current?.openToken()}
              />
            ) : isLoading ? (
              <SkeletonLoader progress={progress} />
            ) : (
              <EmptyNetwork />
            )}
          </div>
        ) : (
          <NetworkResults view={view} {...network} />
        )}
        {network && profileOverview && (
          <div className="insights" id="insights">
            <ProfileOverviewCard
              compact
              overview={profileOverview}
              username={network.username}
              avatarUrl={network.avatarUrl}
            />
            {rateLimit && <RateLimit rateLimit={rateLimit} />}
          </div>
        )}
        <div className="credits">
          <span dir="ltr">
            GITHUBSTER / V.04 /{" "}
            <a
              href="https://github.com/madeburo"
              target="_blank"
              rel="noopener noreferrer"
            >
              By MadeBuro
            </a>
          </span>
          <a
            href="https://github.com/madeburo/githubster"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon size={14} />
            {t.footer.openSource} GitHub
          </a>
        </div>
        {network && person && (
          <PersonDialog
            person={person}
            onClose={() => setPerson(null)}
            onExplore={(login) => lookup(login, token.trim() || undefined)}
          />
        )}
      </main>
      <ProjectSupport />
      <AboutSection />
      <SiteFooter showSupport={false} />
    </div>
  );
}
