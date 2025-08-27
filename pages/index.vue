<template>
  <main>
    <div class="container">
      <ApartmentTable />
    </div>
    <ScrollToTop />
  </main>
</template>

<script setup lang="ts">
import ApartmentTable from '~/components/ApartmentTable.vue'
import ScrollToTop from '~/components/ScrollToTop.vue'
</script>
