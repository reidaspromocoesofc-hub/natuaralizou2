import { useState, useEffect, useCallback } from "react";
import { toggleBookmarkId } from "./editorial";

const STORAGE_KEY = "naturalizou:caderno:v1";

function readStoredBookmarks(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

export function useBookmarks() {
  const [savedSlugs, setSavedSlugs] = useState<string[]>(() =>
    typeof window === "undefined" ? [] : readStoredBookmarks()
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedSlugs));
    } catch {
      // ignore storage quota errors
    }
  }, [savedSlugs]);

  const toggleBookmark = useCallback((slug: string) => {
    setSavedSlugs((prev) => toggleBookmarkId(prev, slug));
  }, []);

  const isBookmarked = useCallback(
    (slug: string) => savedSlugs.includes(slug),
    [savedSlugs]
  );

  return { savedSlugs, toggleBookmark, isBookmarked };
}
