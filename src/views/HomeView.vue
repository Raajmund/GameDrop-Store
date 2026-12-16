<script setup>
import { useGameStore } from '@/stores/gameStore'
import GameCard from '@/components/GameCard.vue'

const store = useGameStore()
</script>

<template>
  <div class="container page-section">
    <section class="hero-banner">
      <h1>Vitaj v <span>GameDrop Store</span></h1>
      <p>Digitálne herné kľúče pre PC, PS5, Xbox a Nintendo Switch okamžite po objednaní.</p>
      <RouterLink to="/catalog" class="btn btn-primary">Prejsť do katalógu hier</RouterLink>
    </section>

    <h2 class="page-title">Odporúčané hry</h2>
    <div class="games-grid">
      <GameCard
        v-for="game in store.featuredGames"
        :key="game.id"
        :game="game"
        @add-to-cart="store.addToCart"
      />
    </div>
  </div>
</template>

<style scoped>
.hero-banner {
  background: linear-gradient(135deg, #ffffff 0%, #eff6ff 100%);
  border: 1px solid var(--blue-border);
  border-radius: var(--radius);
  padding: 2.5rem 2rem;
  margin-bottom: 2.5rem;
  text-align: center;
}

.hero-banner h1 {
  font-size: 2.1rem;
  margin-bottom: 0.6rem;
}

.hero-banner h1 span {
  color: var(--blue-primary);
}

.hero-banner p {
  color: var(--text-muted);
  max-width: 560px;
  margin: 0 auto 1.4rem;
}
</style>