<script setup>
import { computed } from 'vue'

/**
 * 現在の Vue 状態を常時表示する。
 *
 * 「UI を操作した」ではなく「状態が変わった」ことを目で確認できるようにするための、
 * この教材の重要機能。
 */
const props = defineProps({
  state: { type: Object, required: true },
})

const todosText = computed(() => {
  if (!props.state.todos || props.state.todos.length === 0) return '[]'
  const lines = props.state.todos.map(
    (todo) => `  { id: ${todo.id}, text: "${todo.text}", done: ${todo.done} }`,
  )
  return `[\n${lines.join(',\n')}\n]`
})
</script>

<template>
  <section class="inspector" aria-label="State Inspector">
    <h3 class="inspector__title">State</h3>
    <dl class="inspector__body">
      <div class="inspector__row">
        <dt>newTodo</dt>
        <dd>"{{ state.newTodo }}"</dd>
      </div>
      <div class="inspector__row">
        <dt>todos</dt>
        <dd><pre>{{ todosText }}</pre></dd>
      </div>
      <div v-if="state.remainingCount !== null" class="inspector__row">
        <dt>remainingCount</dt>
        <dd>
          {{ state.remainingCount }}
          <span class="inspector__note">(computed)</span>
        </dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
.inspector {
  background: var(--surface-1);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 0.75rem 0.9rem;
}

.inspector__title {
  margin: 0 0 0.55rem;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.inspector__body {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  line-height: 1.5;
}

.inspector__row {
  display: flex;
  gap: 0.5rem;
  padding: 0.2rem 0;
  align-items: flex-start;
}

.inspector__row dt {
  color: var(--accent-2);
  flex-shrink: 0;
}

.inspector__row dd {
  margin: 0;
  min-width: 0;
  overflow-x: auto;
}

.inspector__row pre {
  margin: 0;
  font: inherit;
  white-space: pre;
}

.inspector__note {
  color: var(--text-muted);
}
</style>
