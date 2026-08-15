import { ref, computed } from "vue";
import { type SearchAnimeRawResponse, type AnimeItem } from "@/entities/anime/model/types";
import { gqlFetch } from "@/shared/api/graphql-client";
import { SEARCH_ANIME_QUERY } from "@/entities/anime/api/queries";
import { mapperList } from "@/entities/anime/model/mapper";
import { cacheKey, getCached, setCached } from "@/shared/lib/query-cache";

const PER_PAGE = 12;

interface CachedPage {
  media: AnimeItem[];
  hasNextPage: boolean;
  total: number;
}

export function useAnimeSearch() {
  const data = ref<AnimeItem[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);
  const hasNextPage = ref(false);
  const hasSearched = ref(false);
  const total = ref(0);

  const page = ref(1);
  const currentKeyword = ref("");
  const sortBy = ref("POPULARITY_DESC");
  const totalPages = computed(() => Math.max(1, Math.ceil(total.value / PER_PAGE)));

  // request id buat stop request numpuk, abortController buat cancel fetch lama
  let abortController: AbortController | undefined;
  let currentRequestId = 0;

  async function fetchAnimeList(pageNumber: number, append: boolean) {
    abortController?.abort();
    const controller = new AbortController();
    abortController = controller;
    const requestId = ++currentRequestId;

    loading.value = true;
    error.value = null;

    const key = cacheKey(currentKeyword.value, sortBy.value, pageNumber);
    const cached = getCached<CachedPage>(key);

    try {
      let result: CachedPage;

      if (cached) {
        // keyword+sort+page yang sama pernah dicari, skip fetch
        result = cached;
      } else {
        const raw = await gqlFetch<SearchAnimeRawResponse>(
          SEARCH_ANIME_QUERY,
          {
            search: currentKeyword.value || null,
            page: pageNumber,
            perPage: PER_PAGE,
            sort: [sortBy.value],
          },
          controller.signal,
        );

        result = {
          media: raw.Page.media.map(mapperList),
          hasNextPage: raw.Page.pageInfo.hasNextPage,
          total: raw.Page.pageInfo.total,
        };
        setCached(key, result);
      }

      // request lama, skip
      if (requestId !== currentRequestId) return;

      data.value = append ? [...data.value, ...result.media] : result.media;
      hasNextPage.value = result.hasNextPage;
      total.value = result.total;
      page.value = pageNumber;
      hasSearched.value = true;
    } catch (err) {
      if (requestId !== currentRequestId) return; // request lama, skip
      if (err instanceof DOMException && err.name === "AbortError") return;
      error.value = "Failed to fetch anime data.";
    } finally {
      // cuma request terakhir yang boleh matiin loading
      if (requestId === currentRequestId) {
        loading.value = false;
      }
    }
  }

  function searchAnime(keyword: string) {
    currentKeyword.value = keyword;
    return fetchAnimeList(1, false);
  }

  function loadMore() {
    if (!hasNextPage.value || loading.value) return;
    return fetchAnimeList(page.value + 1, true);
  }

  // ganti halaman, replace data (bukan append kayak loadMore)
  function goToPage(pageNumber: number) {
    if (loading.value) return;
    if (pageNumber < 1 || pageNumber > totalPages.value) return;
    if (pageNumber === page.value) return;
    return fetchAnimeList(pageNumber, false);
  }

  // ganti sort, balik ke halaman 1
  function setSort(sort: string) {
    if (sort === sortBy.value || loading.value) return;
    sortBy.value = sort;
    return fetchAnimeList(1, false);
  }

  return {
    data,
    loading,
    error,
    searchAnime,
    loadMore,
    goToPage,
    setSort,
    sortBy,
    page,
    totalPages,
    hasNextPage,
    hasSearched,
    total,
  };
}
