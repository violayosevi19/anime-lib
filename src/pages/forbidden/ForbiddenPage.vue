<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 p-4 text-center">
    <h1 class="text-lg font-bold text-gray-900">403 — Forbidden</h1>
    <p class="text-sm text-gray-500">Role kamu nggak punya akses ke halaman ini.</p>
    <button
      type="button"
      class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      @click="router.push('/')"
    >
      Balik ke Search
    </button>
  </div>
</template>
