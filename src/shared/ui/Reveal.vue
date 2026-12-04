<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

withDefaults(
  defineProps<{
    delay?: number
  }>(),
  { delay: 0 },
)

const el = ref<HTMLElement | null>(null)
const visible = ref(false)
let observer: IntersectionObserver | undefined

onMounted(() => {
  if (!el.value) return

  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting) {
        visible.value = true
        observer?.disconnect()
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -48px 0px' },
  )

  observer.observe(el.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <div
    ref="el"
    :style="{ transitionDelay: `${delay}ms` }"
    class="transition-all duration-700 ease-out will-change-transform"
    :class="visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'"
  >
    <slot />
  </div>
</template>
