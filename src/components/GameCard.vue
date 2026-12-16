<script setup>
import PlatformBadge from '@/components/PlatformBadge.vue'

const props = defineProps({
  game: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['add-to-cart'])

function onAddClick() {
  emit('add-to-cart', props.game)
}
</script>

<template>
  <article class="game-card">
    <RouterLink :to="`/game/${game.id}`" class="thumb-link">
      <img :src="game.image" :alt="game.title" class="game-thumb" />
    </RouterLink>

    <div class="game-body">
      <div class="game-meta">
        <span class="game-genre">{{ game.genre }}</span>
        <PlatformBadge :platform="game.platform" />
      </div>

      <RouterLink :to="`/game/${game.id}`">
        <h3 class="game-title">{{ game.title }}</h3>
      </RouterLink>

      <div class="game-bottom">
        <span class="game-price">{{ game.price.toFixed(2) }} €</span>
        <button type="button" class="btn btn-primary" @click="onAddClick">
          Do košíka
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.game-card {
  background-color: var(--bg-white);
  border: 1px solid var(--border-light);
  border-radius: var(--radius);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: box-shadow 0.2s, border-color 0.2s;
}

.game-card:hover {
  border-color: var(--blue-primary);
  box-shadow: 0 8px 20px rgba(29, 78, 216, 0.08);
}

.game-thumb {
  width: 100%;
  height: 155px;
  object-fit: cover;
  display: block;
}

.game-body {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.game-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.game-genre {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.game-title {
  font-size: 1.08rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.game-title:hover {
  color: var(--blue-primary);
}

.game-bottom {
  margin-top: auto;
  padding-top: 0.75rem;
  border-top: 1px solid var(--border-light);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.game-price {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--blue-primary);
}
</style>