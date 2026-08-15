import { describe, it, expect, vi, afterEach } from "vitest";
import { useAnimeSearch } from "./useAnimeSearch";

function rawAnime(id: number) {
  return {
    id,
    title: { romaji: `Anime ${id}`, english: `Anime ${id}` },
    coverImage: { large: "https://example.com/cover.jpg" },
    seasonYear: 2020,
    episodes: 12,
    averageScore: 70,
    genres: ["Action"],
    siteUrl: `https://anilist.co/anime/${id}`,
  };
}

function fetchResponse(media: unknown[], hasNextPage = false, total = media.length) {
  return {
    ok: true,
    json: async () => ({
      data: {
        Page: {
          pageInfo: { currentPage: 1, hasNextPage, total },
          media,
        },
      },
    }),
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("useAnimeSearch", () => {
  it("sets loading true while fetching, false after it resolves", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(fetchResponse([rawAnime(1)])));

    const { loading, searchAnime } = useAnimeSearch();
    const promise = searchAnime("keyword-loading-test");
    expect(loading.value).toBe(true);

    await promise;
    expect(loading.value).toBe(false);
  });

  it("sets an error message instead of throwing when fetch fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network down")));

    const { error, searchAnime } = useAnimeSearch();
    await expect(searchAnime("keyword-error-test")).resolves.not.toThrow();
    expect(error.value).toBe("Failed to fetch anime data.");
  });

  it("loadMore appends to existing data instead of replacing it", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(fetchResponse([rawAnime(1)], true, 2))
      .mockResolvedValueOnce(fetchResponse([rawAnime(2)], false, 2));
    vi.stubGlobal("fetch", fetchMock);

    const { data, searchAnime, loadMore } = useAnimeSearch();
    await searchAnime("keyword-loadmore-test");
    expect(data.value).toHaveLength(1);

    await loadMore();
    expect(data.value).toHaveLength(2);
    expect(data.value.map((anime) => anime.id)).toEqual([1, 2]);
  });

  it("does not call fetch again for an identical search+sort+page (cache hit)", async () => {
    const fetchMock = vi.fn().mockResolvedValue(fetchResponse([rawAnime(1)]));
    vi.stubGlobal("fetch", fetchMock);

    const { searchAnime } = useAnimeSearch();
    await searchAnime("keyword-cache-test");
    await searchAnime("keyword-cache-test");

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
