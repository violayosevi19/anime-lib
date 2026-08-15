<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useSession } from "@/entities/session/model/session-store";
import type { Role } from "@/entities/session/model/types";

const username = ref("");
const password = ref("");
const role = ref<Role>("user");

const { login } = useSession();
const router = useRouter();

function submit() {
  if (!username.value || !password.value) return;
  login(username.value, role.value);
  router.push("/");
}
</script>

<template>
  <form class="flex w-full flex-col gap-4" @submit.prevent="submit">
    <div>
      <label class="mb-1 block text-sm text-gray-600">Username</label>
      <input
        v-model="username"
        type="text"
        placeholder="Input username"
        class="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
      />
    </div>

    <div>
      <label class="mb-1 block text-sm text-gray-600">Password</label>
      <input
        v-model="password"
        type="password"
        placeholder="Input password"
        class="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
      />
    </div>

    <div>
      <label class="mb-1 block text-sm text-gray-600">Role</label>
      <select
        v-model="role"
        class="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
    </div>

    <button
      type="submit"
      class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
    >
      Login
    </button>
  </form>
</template>
