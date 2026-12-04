<script setup lang="ts">
import { useSession } from '@/entities/session/model/session-store'
import LogoutButton from '@/features/auth-logout/ui/LogoutButton.vue'

const { user } = useSession()
</script>

<template>
  <div class="mb-4 flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-2 shadow-sm">
    <p class="text-sm text-gray-600">
      Halo, <span class="font-semibold text-gray-900">{{ user?.sub }}</span>
      <span class="ml-1 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">{{ user?.role }}</span>
    </p>

    <div class="flex items-center gap-2">
      <RouterLink
        v-if="user?.role === 'admin'"
        to="/admin"
        class="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50"
      >
        Admin
      </RouterLink>
      <LogoutButton />
    </div>
  </div>
</template>
