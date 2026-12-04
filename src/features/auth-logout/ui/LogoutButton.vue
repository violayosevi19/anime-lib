<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useSession } from '@/entities/session/model/session-store'

const { logout } = useSession()
const router = useRouter()

function handleLogout() {
  logout()
  router.push('/login')
}
</script>

<template>
  <button
    type="button"
    class="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50"
    @click="handleLogout"
  >
    Logout
  </button>
</template>
