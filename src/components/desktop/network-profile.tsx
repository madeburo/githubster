import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  ArrowRightIcon,
  ConnectionsIcon,
  ExternalLinkIcon,
  RelationArrowIcon,
  RepeatIcon,
} from "@/components/icons";
import { ShareButton } from "@/components/share-button";
import { explorerLabels, withUser } from "@/lib/explorer-content";
import type { FollowData, GitHubUser } from "@/lib/github";
import { useLocale } from "@/lib/locale-context";
import type {
  Connection,
  ExplorerView,
  Relationship,
} from "@/lib/network-views";
import { workspaceCopy } from "@/lib/workspace-content";

export interface NetworkProps {
  username: string;
  avatarUrl: string;
  data: FollowData;
  onView: (view: ExplorerView) => void;
  onSelect: (connection: Connection) => void;
}

export function Portrait({ user }: { user: GitHubUser }) {
  return (
    <Image
      alt=""
      width={80}
      height={80}
      className="portrait"
      src={user.avatar_url}
      unoptimized
    />
  );
}

export function RelationIcon({ type }: { type: Relationship | "all" }) {
  if (type === "all") return <ConnectionsIcon size={17} />;
  if (type === "mutuals") return <RepeatIcon size={17} />;
  return (
    <RelationArrowIcon
      size={17}
      className={type === "notFollowingBack" ? "rotate-180" : undefined}
    />
  );
}

export function RelationTag({ type }: { type: Relationship }) {
  const { t } = useLocale();
  return (
    <span className="type" data-relation={type} title={t.tabs[type]}>
      <RelationIcon type={type} />
      <span>{t.tabs[type]}</span>
    </span>
  );
}

export function ProfileIdentity({
  username,
  avatarUrl,
}: Pick<NetworkProps, "username" | "avatarUrl">) {
  const { locale } = useLocale();
  return (
    <div className="id">
      <Image
        src={avatarUrl}
        width={90}
        height={90}
        alt=""
        className="portrait"
        unoptimized
      />
      <div className="identity">
        <a
          className="handle hover:underline"
          dir="ltr"
          href={"https://github.com/" + username}
          target="_blank"
          rel="noopener noreferrer"
          title={withUser(explorerLabels[locale].openProfile, username)}
        >
          @{username}
        </a>
        <ShareButton username={username} />
      </div>
    </div>
  );
}

export function Totals({
  data,
  view,
  onView,
}: Pick<NetworkProps, "data" | "onView"> & { view?: ExplorerView }) {
  const { t, locale } = useLocale();
  return (
    <div className="numbers">
      {(["followers", "following"] as const).map((type) => (
        <button
          type="button"
          key={type}
          aria-pressed={view === type}
          onClick={() => onView(type)}
        >
          {t.tabs[type]} <b>{data[type].length.toLocaleString(locale)}</b>
        </button>
      ))}
    </div>
  );
}

export function PersonDialog({
  person,
  onClose,
  onExplore,
}: {
  person: Connection;
  onClose: () => void;
  onExplore: (login: string) => void;
}) {
  const { locale } = useLocale();
  const copy = workspaceCopy[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const { user, relationship } = person;

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog
      className="person-dialog"
      ref={dialog}
      aria-labelledby="person-name"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog">
        <button
          type="button"
          className="action round close"
          onClick={onClose}
          aria-label={copy.close}
        >
          ×
        </button>
        <Portrait user={user} />
        <h2 id="person-name" dir="ltr">
          @{user.login}
        </h2>
        <RelationTag type={relationship} />
        <button
          type="button"
          className="action primary"
          onClick={() => onExplore(user.login)}
        >
          {copy.explore}
          <ArrowRightIcon size={18} className="rtl:rotate-180" />
        </button>
        <a
          href={user.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="action pill"
        >
          {withUser(explorerLabels[locale].openProfile, user.login)}{" "}
          <ExternalLinkIcon size={15} />
        </a>
      </div>
    </dialog>
  );
}
