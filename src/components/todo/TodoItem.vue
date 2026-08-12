<script setup>
/**
 * Todo 1 件分。
 *
 * この教材が Step 7〜9 で説明している設計をそのまま実装している。
 * - todos 配列は持たない。1 件分を props で受け取るだけ
 * - 削除も完了切り替えも、自分では配列を変更せず emit で親へ通知する
 */
const props = defineProps({
  todo: { type: Object, required: true },
  // Step 9 未満では削除ボタンをまだ出さない
  removable: { type: Boolean, default: false },
  // Step 7 以降はコンポーネント境界を可視化する
  showBoundary: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle', 'remove'])
</script>

<template>
  <li class="todo-item" :class="{ 'todo-item--boundary': showBoundary }">
    <span v-if="showBoundary" class="todo-item__tag">TodoItem.vue</span>

    <label class="todo-item__label">
      <input
        type="checkbox"
        :checked="todo.done"
        @change="emit('toggle', props.todo.id)"
      />
      <span class="todo-item__text" :class="{ 'todo-item__text--done': todo.done }">
        {{ todo.text }}
      </span>
    </label>

    <button
      v-if="removable"
      type="button"
      class="todo-item__remove"
      :aria-label="`${todo.text} を削除`"
      @click="emit('remove', props.todo.id)"
    >
      削除
    </button>
  </li>
</template>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 0.6rem;
  border-radius: 8px;
  background: var(--surface-2);
  position: relative;
}

.todo-item--boundary {
  border: 1px dashed var(--accent-2);
  padding-top: 1.1rem;
}

.todo-item__tag {
  position: absolute;
  top: -0.55rem;
  left: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--accent-2);
  background: var(--surface-1);
  padding: 0 0.35rem;
  border-radius: 4px;
}

.todo-item__label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex: 1;
  cursor: pointer;
  min-width: 0;
}

.todo-item__label input {
  width: 1.05rem;
  height: 1.05rem;
  flex-shrink: 0;
  cursor: pointer;
  accent-color: var(--accent);
}

.todo-item__text {
  word-break: break-word;
}

.todo-item__text--done {
  text-decoration: line-through;
  color: var(--text-muted);
}

.todo-item__remove {
  flex-shrink: 0;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text-muted);
  border-radius: 6px;
  padding: 0.25rem 0.55rem;
  font-size: 0.8rem;
  cursor: pointer;
}

.todo-item__remove:hover {
  color: var(--danger);
  border-color: var(--danger);
}

.todo-item__remove:focus-visible,
.todo-item__label input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
</style>
