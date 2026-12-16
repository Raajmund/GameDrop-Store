<script setup>
defineProps({
  platform: {
    type: String,
    required: true
  }
})
</script>

<template>
  <span class="platform-badge">{{ platform }}</span>
</template>

<style scoped>
.platform-badge {
  display: inline-block;
  background-color: var(--blue-light);
  color: var(--blue-primary);
  border: 1px solid var(--blue-border);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.15rem 0.55rem;
  border-radius: 6px;
}
</style>