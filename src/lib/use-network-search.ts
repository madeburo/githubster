import { useCallback, useEffect, useRef, useState } from "react";
import {
  getNetwork,
  GitHubApiError,
  type FollowData,
  type LoadingProgress,
  type ProfileOverview,
  type RateLimitInfo,
} from "./github";

function toApiError(error: unknown): GitHubApiError {
  if (error instanceof GitHubApiError) return error;
  return new GitHubApiError(
    "unknown",
    error instanceof Error ? error.message : "Something went wrong",
  );
}

/** Owns the GitHub network lookup: fetching, cancellation, and the `?user=` URL state. */
export function useNetworkSearch() {
  const [data, setData] = useState<FollowData | null>(null);
  const [profileOverview, setProfileOverview] =
    useState<ProfileOverview | null>(null);
  const [username, setUsername] = useState<string | null>(null);
  const [rateLimit, setRateLimit] = useState<RateLimitInfo | null>(null);
  const [progress, setProgress] = useState<LoadingProgress | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<GitHubApiError | null>(null);
  const [searchedUser, setSearchedUser] = useState<string | null>(null);
  const currentUser = useRef<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const search = useCallback(async (user: string, token?: string) => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsLoading(true);
    setError(null);
    setData(null);
    setProfileOverview(null);
    setProgress(null);
    setRateLimit(null);
    setUsername(null);
    currentUser.current = user;
    setSearchedUser(user);

    // Update URL without reload
    const url = new URL(window.location.href);
    if (url.searchParams.get("user") !== user) {
      url.searchParams.set("user", user);
      url.hash = "";
      window.history.pushState({}, "", url.toString());
    }

    try {
      const {
        profile,
        data: result,
        overview,
      } = await getNetwork(user, token, controller.signal, (p) => {
        if (!controller.signal.aborted) setProgress(p);
      });
      if (controller.signal.aborted) return;
      setData(result);
      setProfileOverview(overview);
      setUsername(profile.login);
      if (result.rateLimit) {
        setRateLimit(result.rateLimit);
      }
    } catch (err) {
      if (
        controller.signal.aborted ||
        (err instanceof DOMException && err.name === "AbortError")
      ) {
        return; // silently ignore aborted requests
      }
      setError(toApiError(err));
    } finally {
      if (abortControllerRef.current === controller) {
        setIsLoading(false);
        setProgress(null);
      }
    }
  }, []);

  /** Returns the explorer to its idle state and drops `?user=` from the URL. */
  const reset = useCallback((updateUrl = true) => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsLoading(false);
    setError(null);
    setData(null);
    setProfileOverview(null);
    setUsername(null);
    setProgress(null);
    setRateLimit(null);
    currentUser.current = null;
    setSearchedUser(null);

    if (!updateUrl) return;
    const url = new URL(window.location.href);
    if (url.searchParams.has("user") || url.hash) {
      url.hash = "";
      url.searchParams.delete("user");
      window.history.pushState({}, "", url.toString());
    }
  }, []);

  // A shared URL and browser navigation use the same lookup, without adding history entries.
  useEffect(() => {
    function syncLocation() {
      const user = new URLSearchParams(window.location.search).get("user");
      // Following an in-page link (e.g. #support) must not refetch the profile.
      if (user === currentUser.current) return;
      if (user) void search(user);
      else reset(false);
    }
    const timer = window.location.search
      ? window.setTimeout(syncLocation, 0)
      : undefined;
    window.addEventListener("popstate", syncLocation);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("popstate", syncLocation);
      abortControllerRef.current?.abort();
    };
  }, [search, reset]);

  return {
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
  };
}
