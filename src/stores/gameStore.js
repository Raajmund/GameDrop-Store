import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { initialGames } from '@/data/games'

export const useGameStore = defineStore('gameStore', () => {
  const games = ref(initialGames)
  const searchQuery = ref('')
  const selectedPlatform = ref('ALL')

  const savedCart = localStorage.getItem('gamedrop_cart')
  const cart = ref(savedCart ? JSON.parse(savedCart) : [])

  watch(
    cart,
    (newCart) => {
      localStorage.setItem('gamedrop_cart', JSON.stringify(newCart))
    },
    { deep: true }
  )

  const filteredGames = computed(() => {
    return games.value.filter((game) => {
      const matchesSearch = game.title
        .toLowerCase()
        .includes(searchQuery.value.toLowerCase().trim())
      const matchesPlatform =
        selectedPlatform.value === 'ALL' || game.platform === selectedPlatform.value
      return matchesSearch && matchesPlatform
    })
  })

  const featuredGames = computed(() => games.value.filter((g) => g.featured))

  const cartCount = computed(() =>
    cart.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const cartTotal = computed(() =>
    cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  function getGameById(id) {
    return games.value.find((g) => g.id === Number(id))
  }

  function addToCart(game) {
    const existing = cart.value.find((item) => item.id === game.id)
    if (existing) {
      existing.quantity++
    } else {
      cart.value.push({ ...game, quantity: 1 })
    }
  }

  function updateQuantity(id, amount) {
    const item = cart.value.find((i) => i.id === id)
    if (!item) return
    item.quantity += amount
    if (item.quantity <= 0) {
      removeFromCart(id)
    }
  }

  function removeFromCart(id) {
    cart.value = cart.value.filter((item) => item.id !== id)
  }

  function clearCart() {
    cart.value = []
  }

  return {
    games,
    searchQuery,
    selectedPlatform,
    cart,
    filteredGames,
    featuredGames,
    cartCount,
    cartTotal,
    getGameById,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart
  }
})