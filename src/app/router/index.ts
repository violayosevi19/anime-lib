import { createRouter, createWebHistory } from 'vue-router'
import { useSession } from '@/entities/session/model/session-store'
import type { Role } from '@/entities/session/model/types'

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean
    role?: Role
  }
}

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('@/pages/login/LoginPage.vue'),
    },
    {
      path: '/',
      name: 'search',
      component: () => import('@/pages/search/SearchPage.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('@/pages/admin/AdminPage.vue'),
      meta: { requiresAuth: true, role: 'admin' },
    },
    {
      path: '/403',
      name: 'forbidden',
      component: () => import('@/pages/forbidden/ForbiddenPage.vue'),
    },
  ],
})

router.beforeEach((to) => {
  const { isAuthenticated, user } = useSession()

  if (to.name === 'login' && isAuthenticated.value) {
    return { name: 'search' }
  }

  if (to.meta.requiresAuth && !isAuthenticated.value) {
    return { name: 'login' }
  }

  if (to.meta.role && user.value?.role !== to.meta.role) {
    return { name: 'forbidden' }
  }

  return true
})
