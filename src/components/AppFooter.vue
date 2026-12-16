<template>
  <footer class="footer">
    <div class="container footer-inner">
      <p><strong>GameDrop Store</strong> – Digitálny obchod s videohrami</p>
      <p class="footer-note">Tvorca: Michal Reško</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-color: var(--bg-white);
  border-top: 1px solid var(--border-light);
  padding: 1.5rem 0;
  margin-top: auto;
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-size: 0.9rem;
}

.footer-note {
  color: var(--text-muted);
}
</style>