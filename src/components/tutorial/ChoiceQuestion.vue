<script setup>
import { computed, ref, watch } from 'vue'

/**
 * 選択式の設問。演習パネル (ExercisePanel) と理解チェック (KnowledgeCheck) の
 * どちらも「選んで、なぜそうなるかのフィードバックを受け取る」という同じ形なので、
 * 1 つのコンポーネントで扱う。
 *
 * 誤答回数は罰しない。何度でも選び直せる。
 */
const props = defineProps({
  prompt: { type: String, required: true },
  choices: { type: Array, required: true },
  label: { type: String, default: '設問' },
  // 設問が切り替わったことを検知するためのキー。並び順の種にも使う
  resetKey: { type: [String, Number], default: 0 },
})

const emit = defineEmits(['correct'])

const selected = ref(null)
const attempts = ref(0)

// 文字列から 32bit のハッシュを作る。並び順の種にする
function hashString(text) {
  let hash = 0
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) | 0
  }
  return Math.abs(hash)
}

/**
 * 選択肢を並べ替える。
 *
 * 教材データでは正解を先頭に書いているので、そのまま出すと
 * 「いつも 1 番目が正解」になり、読まなくても当たってしまう。
 *
 * Math.random() は使わない。再訪や再描画のたびに並びが変わると、
 * 一度見た設問の位置関係が崩れて学習の妨げになる。
 * resetKey は設問ごとに一意なので、これを種にすれば
 * 「設問ごとに違う並び」かつ「同じ設問なら常に同じ並び」になる。
 */
const orderedChoices = computed(() => {
  const list = props.choices.map((choice, index) => ({ choice, index }))
  const seed = hashString(String(props.resetKey))

  // 種から決まる回転量とし、選択肢数が変わっても破綻しないようにする
  const offset = seed % list.length
  return [...list.slice(offset), ...list.slice(0, offset)]
})

watch(
  () => props.resetKey,
  () => {
    selected.value = null
    attempts.value = 0
  },
)

function choose(index) {
  selected.value = index
  attempts.value += 1
  if (orderedChoices.value[index].choice.correct) emit('correct')
}

const isChosen = (index) => selected.value === index

// 選択後に出すフィードバック。並べ替え後の位置で引く
const selectedChoice = computed(() =>
  selected.value === null ? null : orderedChoices.value[selected.value].choice,
)
</script>

<template>
  <section class="question">
    <h3 class="question__label">{{ label }}</h3>
    <p class="question__prompt">{{ prompt }}</p>

    <ul class="question__choices">
      <li v-for="(item, index) in orderedChoices" :key="item.index">
        <button
          type="button"
          class="question__choice"
          :class="{
            'question__choice--correct': isChosen(index) && item.choice.correct,
            'question__choice--wrong': isChosen(index) && !item.choice.correct,
          }"
          @click="choose(index)"
        >
          <!-- 正誤を色だけで表さない。記号とテキストを併用する -->
          <span class="question__mark" aria-hidden="true">
            <template v-if="isChosen(index) && item.choice.correct">✓</template>
            <template v-else-if="isChosen(index)">✕</template>
            <template v-else>○</template>
          </span>
          <span>{{ item.choice.text }}</span>
        </button>
      </li>
    </ul>

    <p
      v-if="selectedChoice"
      class="question__feedback"
      :class="
        selectedChoice.correct
          ? 'question__feedback--correct'
          : 'question__feedback--wrong'
      "
      aria-live="polite"
    >
      <strong>{{ selectedChoice.correct ? '正解' : 'もう一度' }}:</strong>
      {{ selectedChoice.feedback }}
    </p>

    <p v-if="selectedChoice && !selectedChoice.correct" class="question__retry">
      選び直せます。誤答は記録されません。
    </p>
  </section>
</template>

<style scoped>
.question {
  background: var(--surface-1);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 0.9rem 1rem;
}

.question__label {
  margin: 0 0 0.5rem;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.question__prompt {
  margin: 0 0 0.75rem;
  line-height: 1.75;
}

.question__choices {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.question__choice {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  width: 100%;
  text-align: left;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  border-radius: 8px;
  padding: 0.6rem 0.75rem;
  font-size: 0.92rem;
  line-height: 1.6;
  cursor: pointer;
}

.question__choice:hover {
  border-color: var(--text-muted);
}

.question__choice:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.question__choice--correct {
  border-color: var(--accent);
  background: rgba(66, 211, 146, 0.12);
}

.question__choice--wrong {
  border-color: var(--danger);
  background: rgba(255, 107, 107, 0.1);
}

.question__mark {
  flex-shrink: 0;
  font-weight: 700;
  line-height: 1.6;
}

.question__feedback {
  margin: 0.8rem 0 0;
  padding: 0.6rem 0.75rem;
  border-radius: 8px;
  font-size: 0.88rem;
  line-height: 1.7;
  border-left: 3px solid;
}

.question__feedback--correct {
  border-color: var(--accent);
  background: rgba(66, 211, 146, 0.1);
}

.question__feedback--wrong {
  border-color: var(--danger);
  background: rgba(255, 107, 107, 0.08);
}

.question__retry {
  margin: 0.45rem 0 0;
  font-size: 0.78rem;
  color: var(--text-muted);
}
</style>
