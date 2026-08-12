<template>
  <header class="header">
    <div class="header__brand">
      <h1 class="header__title">Vue Todo インタラクティブ・チュートリアル</h1>
      <p class="header__lead">
        画面を操作するのではなく、状態を操作する。画面は状態の結果として決まる。
      </p>
    </div>
    <p class="header__meta">Vue 3 / Composition API / &lt;script setup&gt;</p>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 0.9rem 1.2rem;
  border-bottom: 1px solid var(--border);
  background: var(--surface-0);
}

.header__title {
  margin: 0;
  font-size: 1rem;
  letter-spacing: 0.01em;
}

.header__lead {
  margin: 0.25rem 0 0;
  font-size: 0.8rem;
  color: var(--accent);
  line-height: 1.6;
}

.header__meta {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
}

@media (max-width: 700px) {
  .header__meta {
    display: none;
  }
}
</style>
