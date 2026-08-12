<script setup>
import { computed, ref, watch } from 'vue'
import { steps } from './data/steps.js'
import { useTutorialProgress } from './composables/useTutorialProgress.js'
import TutorialHeader from './components/tutorial/TutorialHeader.vue'
import HomePage from './components/tutorial/HomePage.vue'
import StepNavigation from './components/tutorial/StepNavigation.vue'
import LessonStep from './components/tutorial/LessonStep.vue'
import StateInspector from './components/tutorial/StateInspector.vue'
import DataFlowVisualizer from './components/tutorial/DataFlowVisualizer.vue'
import TodoPlayground from './components/todo/TodoPlayground.vue'

const {
  view,
  goHome,
  currentStep,
  completedSteps,
  completedCount,
  isLastStep,
  totalSteps,
  goToStep,
  goNext,
  markCompleted,
} = useTutorialProgress()

// 未完了の最初のステップ。全部終わっていれば Step 1 に戻る
const resumeStep = computed(() => {
  for (let n = 1; n <= totalSteps; n += 1) {
    if (!completedSteps.value.has(n)) return n
  }
  return 1
})

const step = computed(
  () => steps.find((item) => item.number === currentStep.value) ?? steps[0],
)

// Playground から届く現在の状態。State Inspector が表示する
const playgroundState = ref({ newTodo: '', todos: [], remainingCount: null })

function onStateChange(state) {
  playgroundState.value = state
}

// Data Flow の矢印を短時間だけ光らせる
const activeFlow = ref(null)
let flowTimer = null

function onFlow(kind) {
  activeFlow.value = kind
  clearTimeout(flowTimer)
  flowTimer = setTimeout(() => {
    activeFlow.value = null
  }, 1200)
}

// Step を移動したら本文の先頭へ戻す
const lessonPane = ref(null)
watch(currentStep, () => {
  lessonPane.value?.scrollTo({ top: 0, behavior: 'smooth' })
})
</script>

<template>
  <div class="shell" :class="{ 'shell--home': view === 'home' }">
    <!-- トップページはヒーロー側にタイトルと中心メッセージがあるため、
         ヘッダーは学習画面でのみ出す -->
    <TutorialHeader v-if="view === 'step'" show-home-link @home="goHome" />

    <main v-if="view === 'home'" class="shell__home">
      <HomePage
        :steps="steps"
        :completed-steps="completedSteps"
        :completed-count="completedCount"
        :total-steps="totalSteps"
        :resume-step="resumeStep"
        @start="goToStep(resumeStep)"
        @select="goToStep"
      />
    </main>

    <div v-else class="shell__body">
      <aside class="shell__nav">
        <StepNavigation
          :steps="steps"
          :current-step="currentStep"
          :completed-steps="completedSteps"
          :completed-count="completedCount"
          :total-steps="totalSteps"
          @select="goToStep"
        />
      </aside>

      <main ref="lessonPane" class="shell__lesson">
        <LessonStep
          :key="step.number"
          :step="step"
          :is-last-step="isLastStep"
          @completed="markCompleted"
          @next="goNext"
        />
      </main>

      <aside class="shell__preview">
        <TodoPlayground
          :key="step.number"
          :step="step"
          @state-change="onStateChange"
          @flow="onFlow"
        />

        <DataFlowVisualizer
          :mode="step.playground?.dataFlow ?? null"
          :active="activeFlow"
        />

        <StateInspector :state="playgroundState" />
      </aside>
    </div>
  </div>
</template>

<style scoped>
.shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.shell__body {
  flex: 1;
  display: grid;
  /* 左: 進捗 / 中央: 説明と課題 / 右: 実行プレビュー

     中央・右とも上限を持たせ、余った幅は左右の余白として捨てる。
     カラムを 1fr にして中身だけ max-width で止めると、広い画面で
     カラムの右側に空白の帯が残り、4 つ目のペインのように見えてしまう。
     逆に上限なしで余りを渡すと、Todo プレビューが横に間延びする */
  grid-template-columns: 15rem minmax(0, 46rem) minmax(23rem, 30rem);
  min-height: 0;
}

.shell__nav,
.shell__preview {
  padding: 1.1rem;
  overflow-y: auto;
}

.shell__nav {
  border-right: 1px solid var(--border);
  background: var(--surface-0);
}

.shell__lesson {
  padding: 1.4rem 1.6rem 4rem;
  overflow-y: auto;
}

.shell__preview {
  border-left: 1px solid var(--border);
  background: var(--surface-0);
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.shell__home {
  flex: 1;
  overflow-y: auto;
}

/* PC ではパネルごとに独立スクロールし、モバイルではページ全体を縦積みにする。
   トップページは 1 枚の文書なので、この制約から外してページ全体でスクロールさせる */
@media (min-width: 901px) {
  .shell:not(.shell--home) {
    height: 100vh;
    overflow: hidden;
  }
}

@media (max-width: 900px) {
  .shell__body {
    grid-template-columns: 1fr;
  }

  .shell__nav {
    border-right: none;
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    z-index: 5;
    padding: 0.7rem 0.9rem;
  }

  /* モバイルは 説明 → コード → 実行プレビュー の順に縦積みする */
  .shell__lesson {
    padding: 1.1rem 0.9rem 1.5rem;
  }

  .shell__preview {
    border-left: none;
    border-top: 1px solid var(--border);
    padding: 1.1rem 0.9rem 3rem;
  }
}
</style>
