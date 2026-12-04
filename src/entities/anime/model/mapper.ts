import type { AnimeItem, RowAnimeMediaGraph } from "./types";

export function mapperList(row: RowAnimeMediaGraph): AnimeItem {
  return {
    id: row.id,
    title: row.title.english ?? row.title.romaji ?? "Untitled",
    cover: row.coverImage.large,
    year: row.seasonYear,
    episodes: row.episodes,
    score: row.averageScore,
    genres: row.genres,
    url: row.siteUrl,
  };
}
