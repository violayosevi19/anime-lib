export interface AnimeItem {
  id: number;
  title: string;
  cover: string;
  year: number | null;
  episodes: number | null;
  score: number | null;
  genres: string[];
  url: string;
}
export interface RowAnimeMediaGraph {
  id: number;
  title: {
    romaji: string | null;
    english: string | null;
  };
  coverImage: {
    large: string;
  };
  seasonYear: number | null;
  episodes: number | null;
  averageScore: number | null;
  genres: string[];
  siteUrl: string;
}

export interface PageInfo {
  currentPage: number;
  hasNextPage: boolean;
  total: number;
}

export interface SearchAnimeRawResponse {
  Page: {
    pageInfo: PageInfo;
    media: RowAnimeMediaGraph[];
  };
}
