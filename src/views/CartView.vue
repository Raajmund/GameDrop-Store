<script setup>
import { ref } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import CartItemRow from '@/components/CartItemRow.vue'

const store = useGameStore()
const orderCompleted = ref(false)

function completeOrder() {
  store.clearCart()
  orderCompleted.value = true
}
</script>

<template>
  <div class="container page-section">
    <h1 class="page-title">Nákupný košík</h1>

    <div v-if="orderCompleted" class="success-box card-box">
      <h2>Ďakujeme za objednávku!</h2>
      <p>Tvoje digitálne herné kľúče boli úspešne vygenerované.</p>
      <RouterLink to="/catalog" class="btn btn-primary" @click="orderCompleted = false">
        Pokračovať v nákupe
      </RouterLink>
    </div>

    <div v-else-if="store.cart.length === 0" class="empty-box card-box">
      <p>Tvoj košík je momentálne prázdny.</p>
      <RouterLink to="/catalog" class="btn btn-primary">Vybrať hry</RouterLink>
    </div>

    <div v-else>
      <CartItemRow
        v-for="item in store.cart"
        :key="item.id"
        :item="item"
        @increase="store.updateQuantity($event, 1)"
        @decrease="store.updateQuantity($event, -1)"
        @remove="store.removeFromCart"
      />

      <div class="summary-box card-box">
        <div>
          <span>Celková suma:</span>
          <strong class="total-price">{{ store.cartTotal.toFixed(2) }} €</strong>
        </div>
        <button type="button" class="btn btn-primary" @click="completeOrder">
          Dokončiť objednávku
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.empty-box,
.success-box {
  text-align: center;
  padding: 2.5rem 1rem;
}

.empty-box p,
.success-box p {
  color: var(--text-muted);
  margin: 0.5rem 0 1.25rem;
}

.summary-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1.5rem;
  background-color: var(--blue-light);
  border-color: var(--blue-border);
}

.total-price {
  font-size: 1.4rem;
  color: var(--blue-primary);
  margin-left: 0.75rem;
}
</style>