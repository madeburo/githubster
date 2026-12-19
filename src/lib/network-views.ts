import type { FollowData, GitHubUser } from "./github";

export const relationships = [
  "mutuals",
  "unfollowers",
  "notFollowingBack",
] as const;
export type Relationship = (typeof relationships)[number];
export type ListView = Relationship | "followers" | "following" | "all";
export type ExplorerView = ListView | "map";

export type Connection = { user: GitHubUser; relationship: Relationship };

export function defaultView(data: FollowData | null): ExplorerView {
  if (!data) return "map";
  return data.unfollowers.length ? "unfollowers" : "all";
}

export function networkCounts(data: FollowData) {
  return {
    all: data.followers.length + data.unfollowers.length,
    followers: data.followers.length,
    following: data.following.length,
    mutuals: data.mutuals.length,
    unfollowers: data.unfollowers.length,
    notFollowingBack: data.notFollowingBack.length,
  };
}

// These groups are disjoint. Keep GitHub's original order for the two raw lists.
export function connections(data: FollowData, view: ListView): Connection[] {
  const group = (relationship: Relationship) =>
    data[relationship].map((user) => ({ user, relationship }));
  if (view === "all") return relationships.flatMap(group);
  if (view !== "followers" && view !== "following") return group(view);

  const mutuals = new Set(data.mutuals.map((user) => user.id));
  const oneWay = view === "followers" ? "notFollowingBack" : "unfollowers";
  return data[view].map((user) => ({
    user,
    relationship: mutuals.has(user.id) ? "mutuals" : oneWay,
  }));
}

// Alternate the three groups. A sparse group gives its place to the others.
export function orbitSample(data: FollowData): Connection[] {
  const sample: Connection[] = [];
  for (let i = 0; i < 6; i++) {
    for (const relationship of [
      "mutuals",
      "notFollowingBack",
      "unfollowers",
    ] as const) {
      const user = data[relationship][i];
      if (user) sample.push({ user, relationship });
      if (sample.length === 6) return sample;
    }
  }
  return sample;
}
