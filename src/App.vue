<script setup>
import { useGameStore } from '@/stores/gameStore'
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'

const store = useGameStore()
</script>

<template>
  <div class="app-wrapper">
    <AppNavbar :cart-count="store.cartCount" />
    <main class="main-content">
      <RouterView />
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
.app-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}
</style>