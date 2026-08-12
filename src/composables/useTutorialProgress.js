import { computed, ref, onMounted, onUnmounted } from 'vue'
import { totalSteps } from '../data/steps.js'

/**
 * 現在の Step と学習進捗を管理する。
 *
 * Pinia は使わない。この教材自体が ref / computed を学ぶためのものであり、
 * MVP で別の状態管理概念を持ち込むと焦点がぼける。
 *
 * URL は location.hash (#step-3) だけを使う。GitHub Pages の project site は
 * サブパス配下に置かれるため、History API 依存のルーティングを避けると設定が単純になる。
 */
export function useTutorialProgress() {
  // 表示中の画面。'home' がトップページ、'step' が各ステップ。
  const view = ref(readViewFromHash())
  const currentStep = ref(readStepFromHash())
  const completedSteps = ref(new Set())

  function readViewFromHash() {
    return /^#step-\d+$/.test(window.location.hash) ? 'step' : 'home'
  }

  function readStepFromHash() {
    const matched = /^#step-(\d+)$/.exec(window.location.hash)
    if (!matched) return 1
    return clampStep(Number(matched[1]))
  }

  function clampStep(value) {
    if (!Number.isInteger(value)) return 1
    return Math.min(Math.max(value, 1), totalSteps)
  }

  function goToStep(number) {
    const next = clampStep(number)
    currentStep.value = next
    view.value = 'step'
    // hash を書き換える。hashchange 側でも同期する
    window.location.hash = `step-${next}`
  }

  function goHome() {
    view.value = 'home'
    // hash を空文字にすると URL 末尾に "#" が残るので、履歴ごと差し替える
    history.replaceState(null, '', window.location.pathname + window.location.search)
  }

  function goNext() {
    if (currentStep.value < totalSteps) goToStep(currentStep.value + 1)
  }

  function goPrevious() {
    if (currentStep.value > 1) goToStep(currentStep.value - 1)
  }

  function markCompleted(number) {
    // Set をそのまま mutate しても Vue は追跡できるが、
    // 意図を明示するため新しい Set へ置き換える
    const next = new Set(completedSteps.value)
    next.add(number)
    completedSteps.value = next
  }

  function isCompleted(number) {
    return completedSteps.value.has(number)
  }

  const completedCount = computed(() => completedSteps.value.size)

  const progressPercent = computed(() =>
    Math.round((completedCount.value / totalSteps) * 100),
  )

  const isFirstStep = computed(() => currentStep.value === 1)
  const isLastStep = computed(() => currentStep.value === totalSteps)

  function syncFromHash() {
    // ブラウザの戻る・進むや、URL を直接編集された場合に追従する
    view.value = readViewFromHash()
    currentStep.value = readStepFromHash()
  }

  onMounted(() => {
    // #step-99 のような範囲外の hash は、クランプ後の値へ URL を揃えておく。
    // 表示だけ Step 9 で URL が #step-99 のままだと、共有リンクが実態とずれる
    if (view.value === 'step' && window.location.hash !== `#step-${currentStep.value}`) {
      history.replaceState(null, '', `#step-${currentStep.value}`)
    }
    window.addEventListener('hashchange', syncFromHash)
  })

  onUnmounted(() => {
    window.removeEventListener('hashchange', syncFromHash)
  })

  return {
    view,
    goHome,
    currentStep,
    completedSteps,
    completedCount,
    progressPercent,
    isFirstStep,
    isLastStep,
    totalSteps,
    goToStep,
    goNext,
    goPrevious,
    markCompleted,
    isCompleted,
  }
}
