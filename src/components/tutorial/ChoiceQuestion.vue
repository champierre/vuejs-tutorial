<script setup>
import { ref, watch } from 'vue'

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
  // 設問が切り替わったことを検知するためのキー
  resetKey: { type: [String, Number], default: 0 },
})

const emit = defineEmits(['correct'])

const selected = ref(null)
const attempts = ref(0)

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
  if (props.choices[index].correct) emit('correct')
}

const isChosen = (index) => selected.value === index
</script>

<template>
  <section class="question">
    <h3 class="question__label">{{ label }}</h3>
    <p class="question__prompt">{{ prompt }}</p>

    <ul class="question__choices">
      <li v-for="(choice, index) in choices" :key="index">
        <button
          type="button"
          class="question__choice"
          :class="{
            'question__choice--correct': isChosen(index) && choice.correct,
            'question__choice--wrong': isChosen(index) && !choice.correct,
          }"
          @click="choose(index)"
        >
          <!-- 正誤を色だけで表さない。記号とテキストを併用する -->
          <span class="question__mark" aria-hidden="true">
            <template v-if="isChosen(index) && choice.correct">✓</template>
            <template v-else-if="isChosen(index)">✕</template>
            <template v-else>○</template>
          </span>
          <span>{{ choice.text }}</span>
        </button>
      </li>
    </ul>

    <p
      v-if="selected !== null"
      class="question__feedback"
      :class="
        choices[selected].correct
          ? 'question__feedback--correct'
          : 'question__feedback--wrong'
      "
      aria-live="polite"
    >
      <strong>{{ choices[selected].correct ? '正解' : 'もう一度' }}:</strong>
      {{ choices[selected].feedback }}
    </p>

    <p v-if="selected !== null && !choices[selected].correct" class="question__retry">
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
