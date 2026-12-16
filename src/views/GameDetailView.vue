<script setup>
import { computed } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import PlatformBadge from '@/components/PlatformBadge.vue'

const props = defineProps({
  id: {
    type: String,
    required: true
  }
})

const store = useGameStore()
const game = computed(() => store.getGameById(props.id))
</script>

<template>
  <div class="container page-section">
    <RouterLink to="/catalog" class="back-link">← Späť do katalógu</RouterLink>

    <div v-if="game" class="detail-box card-box">
      <img :src="game.image" :alt="game.title" class="detail-img" />

      <div class="detail-info">
        <div class="detail-badges">
          <PlatformBadge :platform="game.platform" />
          <span class="genre-text">{{ game.genre }}</span>
        </div>

        <h1>{{ game.title }}</h1>
        <p class="detail-desc">{{ game.description }}</p>

        <div class="detail-buy">
          <span class="detail-price">{{ game.price.toFixed(2) }} €</span>
          <button type="button" class="btn btn-primary" @click="store.addToCart(game)">
            Pridať do košíka
          </button>
        </div>
      </div>
    </div>

    <div v-else class="card-box">
      <p>Hra nebola nájdená.</p>
    </div>
  </div>
</template>

<style scoped>
.back-link {
  display: inline-block;
  color: var(--blue-primary);
  font-weight: 600;
  margin-bottom: 1rem;
}

.detail-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: center;
}

.detail-img {
  width: 100%;
  border-radius: 8px;
}

.detail-badges {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.genre-text {
  color: var(--text-muted);
  font-size: 0.9rem;
}

.detail-desc {
  color: var(--text-muted);
  margin: 1rem 0 1.5rem;
}

.detail-buy {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.detail-price {
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--blue-primary);
}

@media (max-width: 768px) {
  .detail-box {
    grid-template-columns: 1fr;
  }
}
</style>