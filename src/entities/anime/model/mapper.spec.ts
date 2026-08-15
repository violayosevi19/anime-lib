import { describe, it, expect } from "vitest";
import { mapperList } from "./mapper";
import type { RowAnimeMediaGraph } from "./types";

function makeRaw(overrides: Partial<RowAnimeMediaGraph> = {}): RowAnimeMediaGraph {
  return {
    id: 1,
    title: { romaji: "NARUTO", english: "Naruto" },
    coverImage: { large: "https://example.com/cover.jpg" },
    seasonYear: 2002,
    episodes: 220,
    averageScore: 80,
    genres: ["Action", "Adventure"],
    siteUrl: "https://anilist.co/anime/20",
    ...overrides,
  };
}

describe("mapperList", () => {
  it("maps raw AniList media to flat AnimeItem", () => {
    const result = mapperList(makeRaw());

    expect(result).toEqual({
      id: 1,
      title: "Naruto",
      cover: "https://example.com/cover.jpg",
      year: 2002,
      episodes: 220,
      score: 80,
      genres: ["Action", "Adventure"],
      url: "https://anilist.co/anime/20",
    });
  });

  it("falls back to romaji title when english title is null", () => {
    const result = mapperList(makeRaw({ title: { romaji: "NARUTO", english: null } }));
    expect(result.title).toBe("NARUTO");
  });

  it('falls back to "Untitled" when both titles are null', () => {
    const result = mapperList(makeRaw({ title: { romaji: null, english: null } }));
    expect(result.title).toBe("Untitled");
  });

  it("keeps null episodes/score as null instead of coercing them", () => {
    const result = mapperList(makeRaw({ episodes: null, averageScore: null }));
    expect(result.episodes).toBeNull();
    expect(result.score).toBeNull();
  });
});
