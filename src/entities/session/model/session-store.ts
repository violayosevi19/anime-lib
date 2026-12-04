import { ref, computed } from 'vue'
import { createMockToken, decodeMockToken, isTokenExpired } from '@/shared/lib/mock-jwt'
import {
  getStoredAccessToken,
  setStoredAccessToken,
  getStoredRefreshToken,
  setStoredRefreshToken,
  clearStoredTokens,
} from '@/shared/lib/token-storage'
import type { Role, SessionPayload } from './types'

const ACCESS_TOKEN_TTL = 30_000 // 30 detik, sengaja pendek biar silent refresh keliatan
const REFRESH_TOKEN_TTL = 24 * 60 * 60 * 1000 // 1 hari

const accessToken = ref(getStoredAccessToken())
const refreshToken = ref(getStoredRefreshToken())
let refreshTimer: ReturnType<typeof setTimeout> | undefined

const user = computed(() => {
  if (!accessToken.value) return null
  return decodeMockToken<SessionPayload>(accessToken.value)
})

const isAuthenticated = computed(() => {
  return !!refreshToken.value && !isTokenExpired(refreshToken.value)
})

function scheduleSilentRefresh() {
  if (refreshTimer) clearTimeout(refreshTimer)
  if (!accessToken.value) return

  const payload = decodeMockToken<SessionPayload>(accessToken.value)
  if (!payload) return

  const msUntilExpiry = payload.exp - Date.now()
  const refreshAt = Math.max(msUntilExpiry - 5000, 0)

  refreshTimer = setTimeout(silentRefresh, refreshAt)
}

function silentRefresh() {
  if (!refreshToken.value || isTokenExpired(refreshToken.value)) {
    logout()
    return
  }

  const payload = decodeMockToken<SessionPayload>(refreshToken.value)
  if (!payload) {
    logout()
    return
  }

  const newAccessToken = createMockToken<SessionPayload>({ sub: payload.sub, role: payload.role }, ACCESS_TOKEN_TTL)
  accessToken.value = newAccessToken
  setStoredAccessToken(newAccessToken)
  scheduleSilentRefresh()
}

function login(username: string, role: Role) {
  const newAccessToken = createMockToken<SessionPayload>({ sub: username, role }, ACCESS_TOKEN_TTL)
  const newRefreshToken = createMockToken<SessionPayload>({ sub: username, role }, REFRESH_TOKEN_TTL)

  accessToken.value = newAccessToken
  refreshToken.value = newRefreshToken
  setStoredAccessToken(newAccessToken)
  setStoredRefreshToken(newRefreshToken)

  scheduleSilentRefresh()
}

function logout() {
  if (refreshTimer) clearTimeout(refreshTimer)
  accessToken.value = null
  refreshToken.value = null
  clearStoredTokens()
}

// lanjutin sesi lama (misal abis refresh browser) kalau token masih valid
if (accessToken.value && refreshToken.value && !isTokenExpired(refreshToken.value)) {
  scheduleSilentRefresh()
}

export function useSession() {
  return { user, isAuthenticated, login, logout }
}
