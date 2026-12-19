"use client";

import { useState, useEffect } from "react";
import { StarIcon } from "@/components/icons";
import { useLocale } from "@/lib/locale-context";

export function GitHubStarButton() {
  const { t, locale } = useLocale();
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    // Served and cached by our own route so it does not spend the visitor's GitHub API quota.
    fetch("/api/stars")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (typeof data?.stars === "number") {
          setStars(data.stars);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <a
      href="https://github.com/madeburo/githubster"
      target="_blank"
      rel="noopener noreferrer"
      className="action star"
      aria-label={
        stars === null
          ? t.support.star
          : `${t.support.star} (${stars.toLocaleString(locale)})`
      }
    >
      <StarIcon size={16} />
      <span className="tabular-nums">
        {stars?.toLocaleString(locale) ?? "Star"}
      </span>
    </a>
  );
}
