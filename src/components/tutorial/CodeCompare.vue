<script setup>
import { computed, ref } from 'vue'

/**
 * Before / After のコード比較。
 *
 * 完成コードだけを見せず「どこが変わったか」を強調するのが目的。
 * MVP では外部エディタを入れず、行のハイライトのみで差分を示す。
 */
const props = defineProps({
  beforeCode: { type: String, required: true },
  afterCode: { type: String, required: true },
  highlight: { type: Array, default: () => [] },
})

// 最初は Before を見せる。「このままだと何が問題か」を読んだ直後に
// 問題のあるコードが目に入り、After と比べる流れになる
const view = ref('before')

const lines = computed(() => {
  const source = view.value === 'before' ? props.beforeCode : props.afterCode
  return source.split('\n').map((text, index) => ({
    number: index + 1,
    text,
    // ハイライトは After 側のみ。Before は「変更前」なので強調しない
    lit: view.value === 'after' && props.highlight.includes(index + 1),
  }))
})
</script>

<template>
  <div class="code">
    <div class="code__tabs" role="tablist" aria-label="コードの表示切り替え">
      <button
        type="button"
        role="tab"
        :aria-selected="view === 'before'"
        class="code__tab"
        :class="{ 'code__tab--active': view === 'before' }"
        @click="view = 'before'"
      >
        Before
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="view === 'after'"
        class="code__tab"
        :class="{ 'code__tab--active': view === 'after' }"
        @click="view = 'after'"
      >
        After
      </button>
      <span v-if="view === 'after' && highlight.length > 0" class="code__hint">
        ハイライト = 今回追加した部分
      </span>
    </div>

    <pre class="code__block"><code><span
      v-for="line in lines"
      :key="line.number"
      class="code__line"
      :class="{ 'code__line--lit': line.lit }"
    ><span class="code__num">{{ line.number }}</span>{{ line.text }}
</span></code></pre>
  </div>
</template>

<style scoped>
.code {
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
  background: var(--surface-1);
}

.code__tabs {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.4rem 0.5rem;
  border-bottom: 1px solid var(--border);
  flex-wrap: wrap;
}

.code__tab {
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-muted);
  padding: 0.25rem 0.7rem;
  border-radius: 6px;
  font-size: 0.8rem;
  cursor: pointer;
}

.code__tab--active {
  background: var(--surface-2);
  color: var(--text);
  border-color: var(--border);
}

.code__tab:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.code__hint {
  margin-left: auto;
  font-size: 0.7rem;
  color: var(--text-muted);
}

.code__block {
  margin: 0;
  padding: 0.7rem 0;
  overflow-x: auto;
  font-family: var(--font-mono);
  /* コードのフォントは小さくしすぎない */
  font-size: 0.8rem;
  line-height: 1.65;
}

.code__line {
  display: block;
  padding: 0 0.9rem;
  white-space: pre;
}

.code__line--lit {
  background: rgba(66, 211, 146, 0.13);
  box-shadow: inset 3px 0 0 var(--accent);
}

.code__num {
  display: inline-block;
  width: 2rem;
  margin-right: 0.6rem;
  text-align: right;
  color: var(--text-faint);
  user-select: none;
}
</style>
