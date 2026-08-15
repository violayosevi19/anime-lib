<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useAnimeSearch } from '../../features/search-anime/model/useAnimeSearch'
import { useDebounce } from '../../features/search-anime/lib/useDebounce'
import AnimeCard from '../../entities/anime/ui/AnimeCard.vue'
import AnimeCardSkeleton from '../../entities/anime/ui/AnimeCardSkeleton.vue'
import Reveal from '../../shared/ui/Reveal.vue'

const PER_PAGE = 12

const SORT_OPTIONS = [
  { label: 'Popularity Descending', value: 'POPULARITY_DESC' },
  { label: 'Score Descending', value: 'SCORE_DESC' },
  { label: 'Trending Descending', value: 'TRENDING_DESC' },
  { label: 'Newest', value: 'START_DATE_DESC' },
]

const keyword = ref('')
const {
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
} = useAnimeSearch()

const totalResults = computed(() => total.value)
const isEmpty = computed(() => hasSearched.value && !loading.value && !error.value && data.value.length === 0)
// skeleton cuma pas load pertama
const isInitialLoading = computed(() => loading.value && data.value.length === 0 && !error.value)

// generate nomor halaman, contoh: [1, '...', 4, 5, 6, '...', 20]
const pageNumbers = computed(() => {
  const current = page.value
  const last = totalPages.value
  const items: Array<number | '...'> = [1]

  if (current > 3) items.push('...')

  for (let p = Math.max(2, current - 1); p <= Math.min(last - 1, current + 1); p++) {
    items.push(p)
  }

  if (current < last - 2) items.push('...')
  if (last > 1) items.push(last)

  return items
})

// debounce search, delay 500ms
const debouncedKeyword = useDebounce(keyword, 500)
watch(debouncedKeyword, (kw) => {
  searchAnime(kw)
})

function clearSearch() {
  keyword.value = ''
  searchAnime('') // skip debounce, langsung search
}

// load awal, list populer
onMounted(() => {
  searchAnime('')
})
</script>

<template>
  <div class="flex min-h-screen flex-col gap-4 bg-gray-50 p-4 lg:flex-row lg:gap-6 lg:p-6">
    <!-- SIDEBAR -->
    <aside class="flex w-full shrink-0 flex-col gap-4 lg:w-72">
      <!-- Brand -->
      <div class="flex items-center gap-2 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div class="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="h-5 w-5">
            <path d="M11 4a7 7 0 1 0 4.9 12.1l4 4 1.4-1.4-4-4A7 7 0 0 0 11 4Zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z" />
          </svg>
        </div>
        <div>
          <p class="text-sm font-bold text-gray-900">AniSearch</p>
          <p class="text-xs text-gray-400">AniList GraphQL</p>
        </div>
      </div>

      <!-- Search box -->
      <div class="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
        <div class="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4 shrink-0 text-gray-400">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" stroke-linecap="round" />
          </svg>
          <input
            v-model="keyword"
            type="text"
            placeholder="Search anime title..."
            class="w-full text-sm text-gray-800 outline-none placeholder:text-gray-400"
            @keyup.enter="searchAnime(keyword)"
          />
          <button
            v-if="keyword"
            type="button"
            class="text-gray-400 hover:text-gray-600"
            @click="clearSearch"
          >
            ✕
          </button>
        </div>
      </div>

      <!-- Filters -->
      <div class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <p class="mb-3 text-sm font-semibold text-gray-900">Filters</p>

        <div class="flex flex-col gap-3 text-sm">
          <div>
            <label class="mb-1 block text-xs text-gray-500">Sort By</label>
            <select
              class="w-full rounded-lg border border-gray-200 px-2 py-1.5 text-xs text-gray-600"
              :value="sortBy"
              @change="setSort(($event.target as HTMLSelectElement).value)"
            >
              <option v-for="opt in SORT_OPTIONS" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </option>
            </select>
          </div>
        </div>
      </div>

      <!-- Status legend -->
      <div class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <p class="mb-3 text-sm font-semibold text-gray-900">Status</p>
        <div class="flex flex-col gap-2 text-xs">
          <div class="flex items-center justify-between">
            <span class="flex items-center gap-2 text-gray-600">
              <span class="h-2 w-2 rounded-full bg-amber-400" /> Loading
            </span>
            <span class="rounded-full bg-gray-100 px-2 py-0.5 text-gray-500">Demo</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="flex items-center gap-2 text-gray-600">
              <span class="h-2 w-2 rounded-full bg-green-500" /> Success
            </span>
            <span class="rounded-full bg-green-50 px-2 py-0.5 text-green-600">Active</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="flex items-center gap-2 text-gray-600">
              <span class="h-2 w-2 rounded-full bg-red-500" /> Error
            </span>
            <span class="rounded-full bg-red-50 px-2 py-0.5 text-red-600">Retry</span>
          </div>
        </div>
      </div>

      <!-- Meta -->
      <div class="grid grid-cols-3 gap-2 text-center">
        <div class="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
          <p class="text-sm font-bold text-gray-900">1</p>
          <p class="text-[10px] text-gray-400">Page</p>
        </div>
        <div class="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
          <p class="text-sm font-bold text-gray-900">12</p>
          <p class="text-[10px] text-gray-400">Per Page</p>
        </div>
        <div class="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
          <p class="text-sm font-bold text-gray-900">{{ totalResults }}</p>
          <p class="text-[10px] text-gray-400">Total Results</p>
        </div>
      </div>

      <div class="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white p-3 text-xs text-gray-400 shadow-sm">
        ⚡ Powered by GraphQL
      </div>
    </aside>

    <!-- MAIN CONTENT -->
    <main class="flex-1">
      <div class="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 class="text-lg font-bold text-gray-900">Search Result</h1>
          <p class="text-sm text-gray-500">
            Keyword: "<span class="font-medium text-gray-700">{{ keyword }}</span>"
            <span class="ml-2 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">{{ totalResults }} results</span>
          </p>
        </div>

        <div class="flex items-center gap-2">
          <button type="button" class="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-400 hover:text-amber-400">
            ★
          </button>
          <button
            type="button"
            class="flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="!hasNextPage || loading"
            @click="loadMore"
          >
            ⟳ Load More
          </button>
        </div>
      </div>

      <!-- Skeleton, load pertama -->
      <div v-if="isInitialLoading" class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
        <AnimeCardSkeleton v-for="n in PER_PAGE" :key="n" />
      </div>

      <!-- Error state -->
      <div v-else-if="error" class="rounded-xl border border-red-200 bg-red-50 p-10 text-center text-sm text-red-500 shadow-sm">
        {{ error }}
      </div>

      <!-- Empty state -->
      <div v-else-if="isEmpty" class="rounded-xl border border-gray-200 bg-white p-10 text-center text-sm text-gray-500 shadow-sm">
        Anime not found.
      </div>

      <!-- Results grid -->
      <div v-else class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
        <Reveal v-for="(anime, index) in data" :key="anime.id" :delay="(index % PER_PAGE) * 60">
          <AnimeCard :anime="anime" />
        </Reveal>
      </div>

      <!-- Pagination -->
      <div v-if="total > 0" class="mt-6 flex flex-col items-center gap-2">
        <div class="flex items-center gap-1 text-sm text-gray-500">
          <button
            type="button"
            class="rounded-lg border border-gray-200 bg-white px-2 py-1 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="page <= 1"
            @click="goToPage(page - 1)"
          >
            ‹
          </button>

          <template v-for="(item, index) in pageNumbers" :key="index">
            <span v-if="item === '...'" class="px-1">...</span>
            <button
              v-else
              type="button"
              class="rounded-lg px-2.5 py-1"
              :class="item === page ? 'bg-blue-600 text-white' : 'border border-gray-200 bg-white hover:bg-gray-50'"
              @click="goToPage(item)"
            >
              {{ item }}
            </button>
          </template>

          <button
            type="button"
            class="rounded-lg border border-gray-200 bg-white px-2 py-1 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="page >= totalPages"
            @click="goToPage(page + 1)"
          >
            ›
          </button>
        </div>
        <p class="text-xs text-gray-400">Showing 1 to {{ data.length }} of {{ totalResults }} results</p>
      </div>

      <!-- Footer highlights -->
      <div class="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div class="rounded-xl border border-gray-200 bg-white p-4 text-sm shadow-sm">
          <p class="font-semibold text-gray-900">⚡ Blazing Fast</p>
          <p class="mt-1 text-xs text-gray-500">Powered by GraphQL for optimal performance</p>
        </div>
        <div class="rounded-xl border border-gray-200 bg-white p-4 text-sm shadow-sm">
          <p class="font-semibold text-gray-900">🎯 Precise Data</p>
          <p class="mt-1 text-xs text-gray-500">Get exactly what you need</p>
        </div>
        <div class="rounded-xl border border-gray-200 bg-white p-4 text-sm shadow-sm">
          <p class="font-semibold text-gray-900">🔒 Secure &amp; Reliable</p>
          <p class="mt-1 text-xs text-gray-500">Built on AniList's robust infrastructure</p>
        </div>
      </div>
    </main>
  </div>
</template>
