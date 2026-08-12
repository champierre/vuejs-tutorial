<script setup>
import { computed, ref, watch } from 'vue'
import CodeCompare from './CodeCompare.vue'
import ChoiceQuestion from './ChoiceQuestion.vue'

/**
 * 1 ステップ分の説明・コード・課題・理解チェックを表示する。
 *
 * 進行は設計ドキュメントの「1 ステップの共通 UX」に沿う:
 *   今回覚えること → 触る → Before の問題 → After → 課題 → 理解チェック → まとめ
 */
const props = defineProps({
  step: { type: Object, required: true },
  isLastStep: { type: Boolean, default: false },
})

const emit = defineEmits(['completed', 'next'])

const exerciseDone = ref(false)
const quizDone = ref(false)

// 課題に正解するまで理解チェックは出さない。1 度に 1 つずつ進める
const showQuiz = computed(() => exerciseDone.value)
const showSummary = computed(() => quizDone.value)

watch(
  () => props.step.number,
  () => {
    exerciseDone.value = false
    quizDone.value = false
  },
)

function onExerciseCorrect() {
  exerciseDone.value = true
}

function onQuizCorrect() {
  if (quizDone.value) return
  quizDone.value = true
  emit('completed', props.step.number)
}
</script>

<template>
  <article class="lesson">
    <header class="lesson__header">
      <p class="lesson__number">Step {{ step.number }} / 9</p>
      <h1 class="lesson__title">{{ step.title }}</h1>
      <p class="lesson__goal">
        <span class="lesson__goal-label">今回覚えること</span>
        {{ step.goal }}
      </p>
    </header>

    <section class="lesson__section">
      <h2 class="lesson__heading">なぜ必要か</h2>
      <p v-for="(paragraph, index) in step.concept" :key="index" class="lesson__text">
        {{ paragraph }}
      </p>
    </section>

    <section class="lesson__section">
      <h2 class="lesson__heading">このままだと何が問題か</h2>
      <p class="lesson__problem">{{ step.problem }}</p>
    </section>

    <section class="lesson__section">
      <h2 class="lesson__heading">コードの変化</h2>
      <CodeCompare
        :before-code="step.beforeCode"
        :after-code="step.afterCode"
        :highlight="step.highlight ?? []"
      />
    </section>

    <ChoiceQuestion
      label="課題 — 触って確かめる"
      :prompt="step.exercise.prompt"
      :choices="step.exercise.choices"
      :reset-key="`ex-${step.number}`"
      @correct="onExerciseCorrect"
    />

    <ChoiceQuestion
      v-if="showQuiz"
      label="理解チェック"
      :prompt="step.quiz.question"
      :choices="step.quiz.choices"
      :reset-key="`quiz-${step.number}`"
      @correct="onQuizCorrect"
    />

    <section v-if="showSummary" class="lesson__summary" aria-live="polite">
      <h2 class="lesson__heading">このステップを一言で言うと</h2>
      <p class="lesson__summary-text">{{ step.summary }}</p>

      <button v-if="!isLastStep" type="button" class="lesson__next" @click="emit('next')">
        次のステップへ →
      </button>
      <p v-else class="lesson__finish">
        9 ステップ完了。「画面を操作するのではなく、状態を操作する。画面は状態の結果として決まる。」
        ref / template / event / v-for / computed / v-if / Component / props / emit は、
        すべてこのデータフローを実現するための道具である。
      </p>
    </section>
  </article>
</template>

<style scoped>
.lesson {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

.lesson__header {
  border-bottom: 1px solid var(--border);
  padding-bottom: 1rem;
}

.lesson__number {
  margin: 0 0 0.3rem;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--accent);
  letter-spacing: 0.06em;
}

.lesson__title {
  margin: 0 0 0.7rem;
  font-size: 1.45rem;
  line-height: 1.35;
}

.lesson__goal {
  margin: 0;
  background: var(--surface-1);
  border-left: 3px solid var(--accent);
  border-radius: 0 8px 8px 0;
  padding: 0.65rem 0.85rem;
  line-height: 1.7;
}

.lesson__goal-label {
  display: block;
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 0.2rem;
}

.lesson__section {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.lesson__heading {
  margin: 0;
  font-size: 0.74rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.lesson__text {
  margin: 0;
  line-height: 1.9;
}

.lesson__problem {
  margin: 0;
  line-height: 1.8;
  color: var(--warn);
  background: rgba(240, 173, 78, 0.08);
  border-left: 3px solid var(--warn);
  border-radius: 0 8px 8px 0;
  padding: 0.6rem 0.8rem;
}

.lesson__summary {
  background: rgba(66, 211, 146, 0.09);
  border: 1px solid var(--accent);
  border-radius: 10px;
  padding: 0.9rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.lesson__summary-text {
  margin: 0;
  line-height: 1.8;
  font-weight: 500;
}

.lesson__next {
  align-self: flex-start;
  border: none;
  background: var(--accent);
  color: #04231a;
  font-weight: 600;
  border-radius: 8px;
  padding: 0.55rem 1.1rem;
  font-size: 0.92rem;
  cursor: pointer;
}

.lesson__next:focus-visible {
  outline: 2px solid var(--text);
  outline-offset: 2px;
}

.lesson__finish {
  margin: 0;
  line-height: 1.9;
}
</style>
