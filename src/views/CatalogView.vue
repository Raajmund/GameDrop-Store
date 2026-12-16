<script setup>
import { useGameStore } from '@/stores/gameStore'
import SearchFilterBar from '@/components/SearchFilterBar.vue'
import GameCard from '@/components/GameCard.vue'

const store = useGameStore()
</script>

<template>
  <div class="container page-section">
    <h1 class="page-title">Katalóg videohier</h1>

    <SearchFilterBar
      v-model:search="store.searchQuery"
      v-model:platform="store.selectedPlatform"
    />

    <p v-if="store.filteredGames.length === 0" class="empty-msg">
      Nenašli sa žiadne hry pre zadaný filter.
    </p>

    <div v-else class="games-grid">
      <GameCard
        v-for="game in store.filteredGames"
        :key="game.id"
        :game="game"
        @add-to-cart="store.addToCart"
      />
    </div>
  </div>
</template>

<style scoped>
.empty-msg {
  text-align: center;
  color: var(--text-muted);
  padding: 2rem;
}
</style>