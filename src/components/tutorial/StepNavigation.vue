<script setup>
/**
 * Step 1〜9 の進捗表示と移動。
 *
 * 既習 Step には戻れる。未習 Step も閲覧は許可する (自由移動)。
 */
defineProps({
  steps: { type: Array, required: true },
  currentStep: { type: Number, required: true },
  completedSteps: { type: Set, required: true },
  completedCount: { type: Number, required: true },
  totalSteps: { type: Number, required: true },
})

const emit = defineEmits(['select'])
</script>

<template>
  <nav class="nav" aria-label="ステップ一覧">
    <div class="nav__progress">
      <span class="nav__progress-text">{{ completedCount }} / {{ totalSteps }} 完了</span>
      <div
        class="nav__bar"
        role="progressbar"
        :aria-valuenow="completedCount"
        aria-valuemin="0"
        :aria-valuemax="totalSteps"
      >
        <div
          class="nav__bar-fill"
          :style="{ width: `${(completedCount / totalSteps) * 100}%` }"
        />
      </div>
    </div>

    <ol class="nav__list">
      <li v-for="step in steps" :key="step.id">
        <button
          type="button"
          class="nav__item"
          :class="{
            'nav__item--current': step.number === currentStep,
            'nav__item--done': completedSteps.has(step.number),
          }"
          :aria-current="step.number === currentStep ? 'step' : undefined"
          @click="emit('select', step.number)"
        >
          <span class="nav__num" aria-hidden="true">
            <template v-if="completedSteps.has(step.number)">✓</template>
            <template v-else>{{ step.number }}</template>
          </span>
          <span class="nav__name">{{ step.title }}</span>
          <span v-if="completedSteps.has(step.number)" class="visually-hidden">完了</span>
        </button>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.nav {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.nav__progress {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.nav__progress-text {
  font-size: 0.76rem;
  color: var(--text-muted);
  font-family: var(--font-mono);
}

.nav__bar {
  height: 5px;
  border-radius: 3px;
  background: var(--surface-2);
  overflow: hidden;
}

.nav__bar-fill {
  height: 100%;
  background: var(--accent);
  transition: width 0.3s ease;
}

.nav__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.nav__item {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  width: 100%;
  text-align: left;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-muted);
  border-radius: 7px;
  padding: 0.45rem 0.55rem;
  font-size: 0.82rem;
  line-height: 1.4;
  cursor: pointer;
}

.nav__item:hover {
  background: var(--surface-1);
  color: var(--text);
}

.nav__item:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}

.nav__item--current {
  background: var(--surface-1);
  border-color: var(--accent);
  color: var(--text);
}

.nav__item--done .nav__num {
  background: var(--accent);
  color: #04231a;
  border-color: var(--accent);
}

.nav__num {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  border: 1px solid var(--border);
  font-family: var(--font-mono);
  font-size: 0.72rem;
}

.nav__name {
  min-width: 0;
}

@media (max-width: 900px) {
  .nav__list {
    flex-direction: row;
    overflow-x: auto;
    padding-bottom: 0.3rem;
  }

  .nav__item {
    flex-direction: column;
    gap: 0.25rem;
    width: auto;
    min-width: 5.5rem;
    text-align: center;
    align-items: center;
  }

  .nav__name {
    font-size: 0.68rem;
  }
}
</style>
