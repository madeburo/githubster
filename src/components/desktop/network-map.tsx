import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import { ChevronIcon } from "@/components/icons";
import { useLocale } from "@/lib/locale-context";
import { orbitSample, relationships } from "@/lib/network-views";
import { workspaceCopy } from "@/lib/workspace-content";
import {
  Portrait,
  ProfileIdentity,
  RelationIcon,
  Totals,
  type NetworkProps,
} from "./network-profile";

// Coordinates relative to the illustrated rings, clockwise from the upper left.
const positions = [
  [22, 18, 11],
  [67, 13, 9.6],
  [87, 43, 12.2],
  [78, 78, 9.6],
  [38, 82, 11.3],
  [11, 62, 9.3],
];

function Mascot() {
  return (
    <>
      <Image
        src="/orbit/mascot.svg"
        className="mascot"
        width={204}
        height={204}
        unoptimized
        loading="eager"
        alt=""
      />
      {/* Closed eyes on the same 48px grid as the pixel art. */}
      <svg
        className="mascot-blink"
        viewBox="0 0 48 48"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <path fill="#fffdf6" d="M13 17h8v8h-8zM27 17h8v8h-8z" />
        <path fill="#ff9f91" d="M12 23h3v1h-3zM33 23h3v1h-3z" />
        <path fill="#15172a" d="M14 21h6v1h-6zM28 21h6v1h-6z" />
      </svg>
    </>
  );
}

function Orbit({ network }: { network: NetworkProps | null }) {
  const { locale, t } = useLocale();
  const [paused, setPaused] = useState(false);
  const copy = workspaceCopy[locale];
  const motionLabel = paused ? copy.resumeMotion : copy.pauseMotion;
  const people = network ? orbitSample(network.data) : [];
  return (
    <div className="space" data-paused={paused}>
      <div
        className="orbit"
        role="group"
        aria-label={copy.map}
        aria-hidden={!network}
      >
        <svg
          aria-hidden="true"
          className="wires"
          viewBox="0 0 500 375"
          preserveAspectRatio="none"
        >
          <g transform="translate(250 180)">
            <ellipse rx="204" ry="110" transform="rotate(-23)" />
            <ellipse
              className="loop2"
              rx="200"
              ry="104"
              transform="rotate(22)"
            />
            {network ? (
              <ellipse
                className="loop3"
                rx="157"
                ry="114"
                transform="rotate(-57)"
              />
            ) : (
              <ellipse className="loop3" rx="190" ry="135" />
            )}
          </g>
          <circle className="sat" cx="416" cy="76" r="4" />
          <circle className="sat" cx="142" cy="289" r="4" />
          <circle className="sat" cx="75" cy="165" r="3.5" />
          <circle fill="#f69471" cx="320" cy="275" r="5" />
          <circle fill="#3ac8a3" cx="202" cy="78" r="4" />
        </svg>
        <div className="hero-cat">
          {network ? (
            <Image
              src={network.avatarUrl}
              className="orbit-owner"
              width={180}
              height={180}
              unoptimized
              alt={"@" + network.username}
            />
          ) : (
            <Mascot />
          )}
        </div>
        {!network &&
          positions.map(([x, y, size], index) => {
            const relation = (
              ["mutuals", "notFollowingBack", "unfollowers"] as const
            )[index % 3];
            return (
              <span
                key={x}
                className="orb-person illustration"
                data-relation={relation}
                style={
                  {
                    "--x": x + "%",
                    "--y": y + "%",
                    "--size": size + "%",
                    "--phase": index / positions.length,
                  } as CSSProperties
                }
              >
                <span
                  className="portrait pixel-face"
                  style={{ backgroundPosition: index * 20 + "% 50%" }}
                />
                <span className="orbit-key">
                  <RelationIcon type={relation} />
                </span>
              </span>
            );
          })}
        {network &&
          people.map((person, index) => {
            const [x, y, size] =
              positions[Math.floor((index * positions.length) / people.length)];
            const { user, relationship } = person;
            return (
              <button
                key={user.id}
                type="button"
                className="orb-person"
                aria-haspopup="dialog"
                data-relation={relationship}
                data-side={x < 16 ? "left" : x > 82 ? "right" : undefined}
                style={
                  {
                    "--x": x + "%",
                    "--y": y + "%",
                    "--size": size + "%",
                  } as CSSProperties
                }
                aria-label={"@" + user.login + " · " + t.tabs[relationship]}
                onClick={() => network.onSelect(person)}
              >
                <Portrait user={user} />
                <span className="orbit-key">
                  <RelationIcon type={relationship} />
                </span>
                <small dir="ltr">@{user.login}</small>
              </button>
            );
          })}
      </div>
      {!network && (
        <button
          type="button"
          className="orbit-motion"
          aria-label={motionLabel}
          title={motionLabel}
          onClick={() => setPaused((value) => !value)}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            {paused ? (
              <path d="M4 2.5v11l9-5.5z" />
            ) : (
              <>
                <rect x="3.5" y="3" width="3" height="10" rx="1" />
                <rect x="9.5" y="3" width="3" height="10" rx="1" />
              </>
            )}
          </svg>
        </button>
      )}
    </div>
  );
}

function Legend() {
  const { t, locale } = useLocale();
  return (
    <ul className="board legend">
      {relationships.map((type) => (
        <li key={type} data-relation={type}>
          <span className="legend-icon">
            <RelationIcon type={type} />
          </span>
          <div>
            <h2>{t.tabs[type]}</h2>
            <p>{workspaceCopy[locale].hints[type]}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Overview({ username, data, avatarUrl, onView }: NetworkProps) {
  const { t, locale } = useLocale();
  return (
    <section className="board" aria-label={"@" + username}>
      <div className="profileline">
        <ProfileIdentity username={username} avatarUrl={avatarUrl} />
        <Totals data={data} onView={onView} />
      </div>
      <div className="rel-grid">
        {relationships.map((type) => (
          <button
            key={type}
            type="button"
            data-relation={type}
            onClick={() => onView(type)}
          >
            <span className="rel-name">
              <RelationIcon type={type} />
              {t.tabs[type]}
            </span>
            <span className="row">
              <b>{data[type].length.toLocaleString(locale)}</b>
              <span className="pile">
                {data[type].slice(0, 3).map((user) => (
                  <Portrait key={user.id} user={user} />
                ))}
              </span>
              <span className="go">
                <ChevronIcon size={18} className="rtl:rotate-180" />
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export function NetworkMap({
  children,
  network,
}: {
  children: ReactNode;
  network: NetworkProps | null;
}) {
  const { t } = useLocale();
  const [before, after] = t.hero.title.split("GitHub");
  return (
    <div className="home">
      <div className="scene">
        <div className="intro">
          <h1>
            {before}
            <strong>GitHub</strong>
            {after}
          </h1>
          <p>{t.hero.description}</p>
          {children}
        </div>
        <Orbit network={network} />
      </div>
      {network ? <Overview {...network} /> : <Legend />}
    </div>
  );
}
