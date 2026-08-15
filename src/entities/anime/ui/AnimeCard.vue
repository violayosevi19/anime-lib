<script setup lang="ts">
import type { AnimeItem } from '../model/types'

defineProps<{
  anime: AnimeItem
}>()
</script>

<template>
  <a
    :href="anime.url"
    target="_blank"
    rel="noopener noreferrer"
    class="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
  >
    <div class="relative aspect-[2/3] w-full overflow-hidden bg-gray-100">
      <img :src="anime.cover" :alt="anime.title" class="h-full w-full object-cover" loading="lazy" />

      <button
        type="button"
        class="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-gray-500 shadow hover:text-blue-600"
        @click.prevent
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="h-4 w-4">
          <path d="M6 4a2 2 0 0 0-2 2v14l8-4 8 4V6a2 2 0 0 0-2-2H6Z" />
        </svg>
      </button>
    </div>

    <div class="flex flex-1 flex-col gap-1.5 p-3">
      <h3 class="line-clamp-2 min-h-10 text-sm font-semibold leading-snug text-gray-900 group-hover:text-blue-600">
        {{ anime.title }}
      </h3>

      <p class="text-xs text-gray-500">
        <span v-if="anime.year">{{ anime.year }}</span>
        <span v-if="anime.year && anime.episodes"> · </span>
        <span v-if="anime.episodes">{{ anime.episodes }} eps</span>
      </p>

      <p class="text-xs font-medium text-amber-500">
        <span v-if="anime.score">★ {{ anime.score }}%</span>
      </p>

      <div class="mt-auto flex min-h-5 flex-wrap gap-1 pt-1">
        <span
          v-for="genre in anime.genres.slice(0, 2)"
          :key="genre"
          class="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-600"
        >
          {{ genre }}
        </span>
      </div>
    </div>
  </a>
</template>
