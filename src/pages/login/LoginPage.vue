<script setup lang="ts">
import LoginForm from '@/features/auth-login/ui/LoginForm.vue'
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-gray-50 p-4">
    <div class="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h1 class="mb-1 text-lg font-bold text-gray-900">Login</h1>
      <p class="mb-6 text-sm text-gray-500">Mock login, username/password bebas diisi.</p>
      <LoginForm />
    </div>
  </div>
</template>
