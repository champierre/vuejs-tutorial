<script setup>
/**
 * props / emit を文字だけで説明せず、実際に発生した瞬間へ矢印を光らせる。
 *
 * mode: 'props' なら下向きだけ、'both' なら emit の上向きも表示する。
 * active: 直近に発生したフロー ('props' | 'emit' | null)。
 */
defineProps({
  mode: { type: String, default: null },
  active: { type: String, default: null },
})
</script>

<template>
  <section v-if="mode" class="flow" aria-label="Data Flow Visualizer">
    <h3 class="flow__title">Data Flow</h3>

    <div class="flow__diagram">
      <div class="flow__node" :class="{ 'flow__node--lit': active }">App.vue</div>

      <div class="flow__arrows">
        <div class="flow__arrow" :class="{ 'flow__arrow--lit': active === 'props' }">
          <span class="flow__label">props: todo</span>
          <span class="flow__line" aria-hidden="true">───────▶</span>
        </div>

        <div
          v-if="mode === 'both'"
          class="flow__arrow flow__arrow--up"
          :class="{ 'flow__arrow--lit': active === 'emit' }"
        >
          <span class="flow__line" aria-hidden="true">◀───────</span>
          <span class="flow__label">emit: remove(id)</span>
        </div>
      </div>

      <div class="flow__node" :class="{ 'flow__node--lit': active }">TodoItem.vue</div>
    </div>

    <p class="flow__caption">
      <template v-if="mode === 'both'">
        データは親から子へ (props)、通知は子から親へ (emit)。矢印は一方向である。
      </template>
      <template v-else>
        データは親から子への一方向に流れる。
      </template>
    </p>
  </section>
</template>

<style scoped>
.flow {
  background: var(--surface-1);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 0.75rem 0.9rem;
}

.flow__title {
  margin: 0 0 0.6rem;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.flow__diagram {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  overflow-x: auto;
}

.flow__node {
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 0.4rem 0.5rem;
  white-space: nowrap;
  transition: border-color 0.25s, color 0.25s;
}

.flow__node--lit {
  border-color: var(--accent);
  color: var(--accent);
}

.flow__arrows {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  flex: 1;
  min-width: 8rem;
}

.flow__arrow {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: var(--text-muted);
  transition: color 0.25s, transform 0.25s;
}

.flow__arrow--up {
  flex-direction: column-reverse;
}

.flow__arrow--lit {
  color: var(--accent);
  transform: scale(1.04);
}

.flow__label {
  font-size: 0.66rem;
  white-space: nowrap;
}

.flow__line {
  letter-spacing: -0.05em;
}

.flow__caption {
  margin: 0.6rem 0 0;
  font-size: 0.76rem;
  color: var(--text-muted);
  line-height: 1.6;
}
</style>
