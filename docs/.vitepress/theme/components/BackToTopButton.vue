<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const visible = ref(false)
const progress = ref(0)

function updateProgress() {
  const scrollTop = window.scrollY
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
  visible.value = scrollTop > 100
  progress.value = scrollHeight > 0
    ? Math.round(Math.min(100, Math.max(0, scrollTop / scrollHeight * 100)))
    : 0
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}

onMounted(() => {
  updateProgress()
  window.addEventListener('scroll', updateProgress, { passive: true })
  window.addEventListener('resize', updateProgress)
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateProgress)
  window.removeEventListener('resize', updateProgress)
})
</script>

<template>
  <Transition>
    <button v-if="visible" class="back-to-top-button" type="button" aria-label="返回顶部" @click="scrollToTop">
      <svg class="progress-ring" viewBox="0 0 60 60" aria-hidden="true">
        <circle class="progress-track" cx="30" cy="30" r="27" />
        <circle class="progress-bar" cx="30" cy="30" r="27" pathLength="100" :stroke-dasharray="`${progress} 100`" />
      </svg>
      <span v-if="progress < 100">{{ progress }}%</span>
      <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m6 15 6-6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>
  </Transition>
</template>

<style scoped>
.back-to-top-button {
  position: fixed;
  right: 2rem;
  bottom: 2rem;
  z-index: 998;
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  box-shadow: 0 6px 10px #0003;
  font-size: 0.8rem;
  cursor: pointer;
}

.progress-ring {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
  fill: none;
  stroke-width: 4;
}

.progress-track {
  stroke: var(--vp-c-divider);
}

.progress-bar {
  stroke: #3451b2;
  stroke-linecap: round;
}

.v-enter-active,
.v-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
</style>
