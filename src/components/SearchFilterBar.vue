<script setup>
defineProps({
  search: {
    type: String,
    required: true
  },
  platform: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['update:search', 'update:platform'])

const platforms = ['ALL', 'PC', 'PS5', 'Xbox', 'Switch']
</script>

<template>
  <div class="filter-bar card-box">
    <input
      type="text"
      class="search-input"
      placeholder="Hľadať hru podľa názvu..."
      :value="search"
      @input="emit('update:search', $event.target.value)"
    />

    <div class="platform-buttons">
      <button
        v-for="item in platforms"
        :key="item"
        type="button"
        class="btn"
        :class="platform === item ? 'btn-primary' : 'btn-outline'"
        @click="emit('update:platform', item)"
      >
        {{ item === 'ALL' ? 'Všetky' : item }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.search-input {
  flex: 1;
  min-width: 220px;
  padding: 0.6rem 0.9rem;
  border: 1px solid var(--border-light);
  border-radius: 8px;
  font-size: 0.95rem;
}

.search-input:focus {
  outline: none;
  border-color: var(--blue-primary);
}

.platform-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
</style>