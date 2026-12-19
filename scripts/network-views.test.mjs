import assert from "node:assert/strict";
import { test } from "node:test";
import {
  connections,
  defaultView,
  networkCounts,
  orbitSample,
} from "../src/lib/network-views.ts";

const mutual = { id: 1 };
const incoming = { id: 2 };
const outgoing = { id: 3 };
const network = {
  followers: [incoming, mutual],
  following: [mutual, outgoing],
  mutuals: [mutual],
  unfollowers: [outgoing],
  notFollowingBack: [incoming],
};

test("only the empty landing page defaults to the orbit", () => {
  assert.equal(defaultView(null), "map");
  assert.equal(defaultView(network), "unfollowers");
  assert.equal(
    defaultView({ ...network, following: [mutual], unfollowers: [] }),
    "all",
  );
});

test("the combined list counts mutuals once and preserves each direction", () => {
  const counts = networkCounts(network);
  const all = connections(network, "all");
  assert.equal(counts.all, 3);
  assert.equal(new Set(all.map(({ user }) => user.id)).size, counts.all);
  for (const view of Object.keys(counts)) {
    assert.equal(connections(network, view).length, counts[view]);
  }
  assert.deepEqual(connections(network, "followers"), [
    { user: incoming, relationship: "notFollowingBack" },
    { user: mutual, relationship: "mutuals" },
  ]);
  assert.deepEqual(connections(network, "following"), [
    { user: mutual, relationship: "mutuals" },
    { user: outgoing, relationship: "unfollowers" },
  ]);
});

test("the orbit uses only available people, even with a single relationship type", () => {
  assert.deepEqual(
    orbitSample(network).map((row) => row.user),
    [mutual, incoming, outgoing],
  );
  const followers = Array.from({ length: 12 }, (_, id) => ({ id }));
  const sparse = {
    followers,
    following: [],
    mutuals: [],
    unfollowers: [],
    notFollowingBack: followers,
  };
  assert.deepEqual(
    orbitSample(sparse).map((row) => row.user),
    followers.slice(0, 6),
  );
  assert.deepEqual(
    orbitSample({ ...sparse, followers: [], notFollowingBack: [] }),
    [],
  );
});
