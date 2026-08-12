<script setup>
import { computed, ref, watch } from 'vue'
import TodoItem from './TodoItem.vue'

/**
 * 各 Step の Todo 実行環境。
 *
 * 教材の中心となる状態 (newTodo / todos) をここが所有する。
 * Step が進むごとに features が増え、同じアプリが育っていく。
 */
const props = defineProps({
  step: { type: Object, required: true },
})

const emit = defineEmits(['state-change', 'flow'])

const newTodo = ref('')
const todos = ref([])
let nextId = 1

const eventLog = ref([])
let logSeq = 0

const features = computed(() => props.step.playground?.features ?? [])
const has = (name) => features.value.includes(name)

const showBoundary = computed(() => props.step.playground?.componentBoundary === true)
const dataFlow = computed(() => props.step.playground?.dataFlow ?? null)

// todos から導かれる値。独立した状態としては持たない
const remainingCount = computed(() => todos.value.filter((todo) => !todo.done).length)

function log(message) {
  logSeq += 1
  eventLog.value.push({ seq: logSeq, message })
  // ログは直近 12 件だけ保持する
  if (eventLog.value.length > 12) eventLog.value.shift()
}

function addTodo() {
  log(`click: 追加ボタン`)

  const text = newTodo.value.trim()
  if (!text) {
    log('addTodo(): 空文字のため早期 return（状態は変わらない）')
    return
  }

  if (!has('list')) {
    // Step 3 の時点では配列がまだ無い。関数が呼ばれたことだけ見せる
    log('addTodo() が呼ばれた（todos はまだ Step 4 で導入）')
    newTodo.value = ''
    log('newTodo が "" に変わった → Vue が UI 更新')
    return
  }

  todos.value.push({ id: nextId++, text, done: false })
  log(`todos.push({ text: "${text}" }) → todos が変わった`)
  newTodo.value = ''
  log('Vue が v-for を評価し直し、li を 1 つ増やした')

  if (dataFlow.value) {
    emit('flow', 'props')
    log('props: App → TodoItem へ todo を渡した')
  }
}

function toggleTodo(id) {
  const todo = todos.value.find((item) => item.id === id)
  if (!todo) return

  if (showBoundary.value) {
    log(`click: チェックボックス（TodoItem 内）`)
    log(`TodoItem emits "toggle" (id=${id})`)
  } else {
    log(`click: チェックボックス (id=${id})`)
  }

  todo.done = !todo.done
  log(`todos[${id}].done = ${todo.done} → todos が変わった`)

  if (has('count')) {
    log(`computed が再計算 → 未完了: ${remainingCount.value} 件`)
  }
  log('Vue が UI を更新')
}

function removeTodo(id) {
  const target = todos.value.find((item) => item.id === id)
  if (!target) return

  log('click: 削除ボタン（TodoItem 内）')
  log(`TodoItem emits "remove" (id=${id})`)
  emit('flow', 'emit')

  log(`App.removeTodo(${id})`)
  todos.value = todos.value.filter((todo) => todo.id !== id)
  log('todos が変わった')
  log('Vue が UI を更新（DOM を直接消してはいない）')
}

function resetPlayground() {
  newTodo.value = ''
  todos.value = []
  nextId = 1
  eventLog.value = []
  logSeq = 0
}

// Step が変わったら Playground を初期状態へ戻す。
// 前の Step の機能で作ったデータが、次の Step の説明と食い違うのを防ぐ。
watch(
  () => props.step.number,
  () => resetPlayground(),
)

// State Inspector へ現在の状態を送る
watch(
  [newTodo, todos, remainingCount],
  () => {
    emit('state-change', {
      newTodo: newTodo.value,
      todos: todos.value.map((todo) => ({ ...todo })),
      remainingCount: has('count') ? remainingCount.value : null,
    })
  },
  { deep: true, immediate: true },
)

defineExpose({ resetPlayground })
</script>

<template>
  <section class="playground" aria-label="Todo 実行プレビュー">
    <header class="playground__header">
      <h2 class="playground__title">Todo</h2>
      <button type="button" class="playground__reset" @click="resetPlayground">
        リセット
      </button>
    </header>

    <div class="playground__app" :class="{ 'playground__app--boundary': showBoundary }">
      <span v-if="showBoundary" class="playground__tag">App.vue</span>

      <!-- Step 1: 入力欄。まだ状態を表示するだけ -->
      <div v-if="has('input')" class="playground__form">
        <label for="playground-input" class="visually-hidden">やることを入力</label>
        <input
          id="playground-input"
          v-model="newTodo"
          type="text"
          placeholder="やることを入力"
          @keyup.enter="has('add') && addTodo()"
        />
        <button v-if="has('add')" type="button" class="playground__add" @click="addTodo">
          追加
        </button>
      </div>

      <!-- Step 2: 状態がそのまま画面に出ることを見せる -->
      <p v-if="has('preview') && !has('list')" class="playground__preview">
        入力中: <strong>{{ newTodo || '（空）' }}</strong>
      </p>

      <!-- Step 6: 0 件のときだけ存在するメッセージ -->
      <p v-if="has('empty') && todos.length === 0" class="playground__empty">
        Todo はありません
      </p>

      <!-- Step 4: 配列から一覧を宣言する -->
      <ul v-if="has('list') && todos.length > 0" class="playground__list">
        <TodoItem
          v-for="todo in todos"
          :key="todo.id"
          :todo="todo"
          :removable="has('remove')"
          :show-boundary="showBoundary"
          @toggle="toggleTodo"
          @remove="removeTodo"
        />
      </ul>

      <!-- Step 5: todos から導出した件数 -->
      <p v-if="has('count')" class="playground__count" aria-live="polite">
        未完了: <strong>{{ remainingCount }}</strong> 件
      </p>
    </div>

    <!-- Event Log: 操作 → 状態変更 → UI 更新 の因果を可視化する -->
    <div class="eventlog">
      <h3 class="eventlog__title">Event Log</h3>
      <ol v-if="eventLog.length > 0" class="eventlog__list" aria-live="polite">
        <li v-for="entry in eventLog" :key="entry.seq">
          <span class="eventlog__seq">{{ entry.seq }}.</span> {{ entry.message }}
        </li>
      </ol>
      <p v-else class="eventlog__hint">
        まだ操作がありません。上の Todo を操作すると、状態が変わるまでの流れがここに出ます。
      </p>
    </div>
  </section>
</template>

<style scoped>
.playground {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.playground__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.playground__title {
  font-size: 1rem;
  margin: 0;
}

.playground__reset {
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text-muted);
  border-radius: 6px;
  padding: 0.25rem 0.6rem;
  font-size: 0.78rem;
  cursor: pointer;
}

.playground__reset:hover {
  color: var(--text);
  border-color: var(--text-muted);
}

.playground__app {
  background: var(--surface-1);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  position: relative;
}

.playground__app--boundary {
  border: 1px dashed var(--accent);
  padding-top: 1.2rem;
}

.playground__tag {
  position: absolute;
  top: -0.6rem;
  left: 0.6rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--accent);
  background: var(--surface-0);
  padding: 0 0.35rem;
  border-radius: 4px;
}

.playground__form {
  display: flex;
  gap: 0.45rem;
}

.playground__form input {
  flex: 1;
  min-width: 0;
  padding: 0.5rem 0.6rem;
  border-radius: 7px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font-size: 0.92rem;
}

.playground__form input:focus-visible,
.playground__add:focus-visible,
.playground__reset:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.playground__add {
  border: none;
  background: var(--accent);
  color: #04231a;
  font-weight: 600;
  border-radius: 7px;
  padding: 0.5rem 0.85rem;
  cursor: pointer;
  white-space: nowrap;
}

.playground__preview,
.playground__count,
.playground__empty {
  margin: 0;
  font-size: 0.9rem;
}

.playground__empty {
  color: var(--text-muted);
  font-style: italic;
}

.playground__count strong {
  color: var(--accent);
}

.playground__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.eventlog {
  background: var(--surface-1);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 0.75rem 0.9rem;
}

.eventlog__title {
  margin: 0 0 0.5rem;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.eventlog__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.28rem;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  line-height: 1.5;
  max-height: 12rem;
  overflow-y: auto;
}

.eventlog__seq {
  color: var(--accent-2);
}

.eventlog__hint {
  margin: 0;
  font-size: 0.78rem;
  color: var(--text-muted);
  line-height: 1.6;
}
</style>
