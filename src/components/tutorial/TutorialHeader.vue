<script setup>
/**
 * 学習画面のヘッダー。タイトルがトップページへの導線を兼ねる。
 * (トップページ側ではこのヘッダー自体を表示しない)
 */
const emit = defineEmits(['home'])
</script>

<template>
  <header class="header">
    <div class="header__brand">
      <button type="button" class="header__title" @click="emit('home')">
        <span class="header__back" aria-hidden="true">←</span>
        Vue Todo インタラクティブ・チュートリアル
      </button>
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
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin: 0;
  border: none;
  background: transparent;
  padding: 0;
  font-family: inherit;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.01em;
  color: var(--text);
  cursor: pointer;
}

.header__title:hover,
.header__title:hover .header__back {
  color: var(--accent);
}

.header__title:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
  border-radius: 4px;
}

.header__back {
  color: var(--text-muted);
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
