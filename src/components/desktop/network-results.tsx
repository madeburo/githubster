import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { ArrowRightIcon, ChevronIcon, SearchIcon } from "@/components/icons";
import { SortSelector, type SortOption } from "@/components/sort-selector";
import { explorerLabels } from "@/lib/explorer-content";
import { useLocale } from "@/lib/locale-context";
import { connections, networkCounts, type ListView } from "@/lib/network-views";
import { workspaceCopy } from "@/lib/workspace-content";
import {
  Portrait,
  ProfileIdentity,
  RelationIcon,
  RelationTag,
  Totals,
  type NetworkProps,
} from "./network-profile";

const pageSize = 8;
const filters = ["all", "unfollowers", "mutuals", "notFollowingBack"] as const;
type ResultsProps = NetworkProps & { view: ListView };

function Directory({
  data,
  view,
  onSelect,
  onView,
}: Pick<ResultsProps, "data" | "view" | "onSelect" | "onView">) {
  const { t, locale } = useLocale();
  const copy = workspaceCopy[locale];
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOption>("default");
  const [page, setPage] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  function showPage(next: number) {
    setPage(next);
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "nearest" });
  }
  const people = useMemo(() => connections(data, view), [data, view]);
  const matches = useMemo(() => {
    const term = query.trim().replace(/^@/, "").toLowerCase();
    if (!term && sort === "default") return people;
    const result = people.filter(({ user }) =>
      user.login.toLowerCase().includes(term),
    );
    if (sort !== "default") {
      const byLogin = new Intl.Collator("en", { sensitivity: "base" });
      const order = sort === "name-asc" ? 1 : -1;
      result.sort(
        (a, b) => order * byLogin.compare(a.user.login, b.user.login),
      );
    }
    return result;
  }, [people, query, sort]);
  const start = page * pageSize;
  const end = Math.min(start + pageSize, matches.length);
  const placeholder = t.grid.searchPlaceholder.replace(
    "{count}",
    people.length.toLocaleString(locale),
  );
  const title = view === "all" ? copy.all : t.tabs[view];
  const hint =
    view === "followers" || view === "following" ? null : copy.hints[view];
  return (
    <section className="directory" aria-labelledby="list-title">
      <div className="list-head">
        <h1
          id="list-title"
          aria-live="polite"
          ref={heading}
          tabIndex={-1}
          className="outline-none scroll-mt-4"
        >
          {title}
        </h1>
        {hint && <p>{hint}</p>}
        <div className="filterbar">
          <label className="field">
            <SearchIcon size={16} />
            <input
              type="search"
              placeholder={placeholder}
              aria-label={placeholder}
              autoComplete="off"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(0);
              }}
            />
          </label>
          <SortSelector
            value={sort}
            onChange={(value) => {
              setSort(value);
              setPage(0);
            }}
          />
        </div>
      </div>
      <ul className="roster">
        {matches.slice(start, end).map((person) => {
          const { user, relationship } = person;
          return (
            <li key={user.id}>
              <button
                type="button"
                className="person"
                onClick={() => onSelect(person)}
                aria-haspopup="dialog"
              >
                <Portrait user={user} />
                <span className="min-w-0">
                  <span className="display" dir="ltr">
                    @{user.login}
                  </span>
                </span>
                <RelationTag type={relationship} />
                <span className="go">
                  <ChevronIcon size={17} className="rtl:rotate-180" />
                </span>
              </button>
            </li>
          );
        })}
        {!matches.length && (
          <li className="empty" role="status">
            {people.length || view === "all" ? copy.noMatches : t.empty[view]}
            <button
              type="button"
              className="action view-all"
              onClick={() => {
                setQuery("");
                setPage(0);
                onView("all");
              }}
            >
              {explorerLabels[locale].viewAll}
            </button>
          </li>
        )}
      </ul>
      <div className="paging">
        <span aria-live="polite" dir="ltr">
          {matches.length
            ? (start + 1).toLocaleString(locale) +
              "–" +
              end.toLocaleString(locale) +
              " / "
            : ""}
          {matches.length.toLocaleString(locale)}
        </span>
        <button
          type="button"
          className="action round"
          aria-label={copy.previous}
          disabled={!page}
          onClick={() => showPage(page - 1)}
        >
          <ChevronIcon size={17} className="ltr:rotate-180" />
        </button>
        <button
          type="button"
          className="action round"
          aria-label={copy.next}
          disabled={end >= matches.length}
          onClick={() => showPage(page + 1)}
        >
          <ChevronIcon size={17} className="rtl:rotate-180" />
        </button>
      </div>
    </section>
  );
}

export function NetworkResults(props: ResultsProps) {
  const { view, data, username, avatarUrl, onView } = props;
  const { t, locale } = useLocale();
  const copy = workspaceCopy[locale];
  const counts = networkCounts(data);

  return (
    <div className="results">
      <aside className="profile-side">
        <div className="profile-summary">
          <ProfileIdentity username={username} avatarUrl={avatarUrl} />
          <Totals data={data} view={view} onView={onView} />
        </div>
        <nav className="filters" aria-label={explorerLabels[locale].viewsNav}>
          {filters.map((type) => (
            <button
              type="button"
              key={type}
              data-relation={type}
              aria-pressed={view === type}
              onClick={() => onView(type)}
            >
              <RelationIcon type={type} />
              {type === "all" ? copy.all : t.tabs[type]}
              <b>{counts[type].toLocaleString(locale)}</b>
            </button>
          ))}
        </nav>
        <button
          type="button"
          className="side-map"
          onClick={() => onView("map")}
        >
          <b>{copy.map}</b>
          <ArrowRightIcon size={19} className="rtl:rotate-180" />
          <Image
            alt=""
            width={120}
            height={120}
            src="/orbit/mascot.svg"
            unoptimized
          />
        </button>
      </aside>
      <Directory key={view} {...props} />
    </div>
  );
}
