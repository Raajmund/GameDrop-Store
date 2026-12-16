<script setup>
import PlatformBadge from '@/components/PlatformBadge.vue'

defineProps({
  item: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['increase', 'decrease', 'remove'])
</script>

<template>
  <div class="cart-row card-box">
    <div class="item-info">
      <img :src="item.image" :alt="item.title" class="item-img" />
      <div>
        <h4>{{ item.title }}</h4>
        <PlatformBadge :platform="item.platform" />
      </div>
    </div>

    <div class="item-controls">
      <div class="qty-box">
        <button type="button" class="btn btn-outline" @click="emit('decrease', item.id)">-</button>
        <span class="qty-num">{{ item.quantity }}</span>
        <button type="button" class="btn btn-outline" @click="emit('increase', item.id)">+</button>
      </div>

      <span class="item-subtotal">{{ (item.price * item.quantity).toFixed(2) }} €</span>

      <button type="button" class="btn btn-danger" @click="emit('remove', item.id)">
        Odstrániť
      </button>
    </div>
  </div>
</template>

<style scoped>
.cart-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 0.9rem;
}

.item-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.item-img {
  width: 80px;
  height: 50px;
  object-fit: cover;
  border-radius: 6px;
}

.item-controls {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.qty-box {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.qty-num {
  font-weight: 700;
  min-width: 20px;
  text-align: center;
}

.item-subtotal {
  font-weight: 700;
  color: var(--blue-primary);
  min-width: 75px;
  text-align: right;
}
</style>