const cache = new Map<string, unknown>()

export function cacheKey(search: string, sort: string, page: number): string {
  return `anime:${search || 'all'}:sort:${sort}:page:${page}`
}

export function getCached<T>(key: string): T | undefined {
  return cache.get(key) as T | undefined
}

export function setCached<T>(key: string, value: T): void {
  cache.set(key, value)
}
