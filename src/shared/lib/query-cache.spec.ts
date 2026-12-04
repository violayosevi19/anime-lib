import { describe, it, expect } from "vitest";
import { cacheKey, getCached, setCached } from "./query-cache";

describe("query-cache", () => {
  it("builds a predictable cache key from search, sort, and page", () => {
    expect(cacheKey("naruto", "POPULARITY_DESC", 1)).toBe("anime:naruto:sort:POPULARITY_DESC:page:1");
  });

  it('uses "all" as the search segment when search is empty', () => {
    expect(cacheKey("", "POPULARITY_DESC", 1)).toBe("anime:all:sort:POPULARITY_DESC:page:1");
  });

  it("stores and retrieves a value by key", () => {
    const key = cacheKey("one piece", "SCORE_DESC", 2);
    setCached(key, { total: 999 });
    expect(getCached(key)).toEqual({ total: 999 });
  });

  it("returns undefined for a key that was never cached", () => {
    expect(getCached("anime:never-cached-key:sort:x:page:1")).toBeUndefined();
  });
});
