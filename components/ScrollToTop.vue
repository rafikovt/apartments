<template>
  <button class="btn to-top" :class="visible && 'to-top--visible'" @click="toTop" aria-label="Наверх">
    ↑
  </button>
</template>

<script setup lang="ts">
const visible = ref(false)

function check() {
  const scrollable = document.documentElement.scrollHeight > window.innerHeight + 4
  visible.value = scrollable && window.scrollY > 300
}

function toTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  check()
  window.addEventListener('scroll', check, { passive: true })
  window.addEventListener('resize', check)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', check)
  window.removeEventListener('resize', check)
})
</script>
