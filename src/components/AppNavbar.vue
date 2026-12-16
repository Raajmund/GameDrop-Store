<script setup>
defineProps({
  cartCount: {
    type: Number,
    required: true
  }
})
</script>

<template>
  <header class="navbar">
    <div class="container navbar-content">
      <RouterLink to="/" class="brand">
        GameDrop <span>Store</span>
      </RouterLink>

      <nav class="nav-links">
        <RouterLink to="/" class="nav-item">Domov</RouterLink>
        <RouterLink to="/catalog" class="nav-item">Katalóg hier</RouterLink>
        <RouterLink to="/cart" class="btn btn-primary">Košík ({{ cartCount }})</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  background-color: var(--bg-white);
  border-bottom: 1px solid var(--border-light);
  position: sticky;
  top: 0;
  z-index: 50;
}

.navbar-content {
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--text-dark);
}

.brand span {
  color: var(--blue-primary);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav-item {
  font-weight: 600;
  color: var(--text-muted);
}

.nav-item:hover,
.nav-item.router-link-active {
  color: var(--blue-primary);
}
</style>