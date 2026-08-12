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
  const currentStep = ref(readStepFromHash())
  const completedSteps = ref(new Set())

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
    // hash を書き換える。hashchange 側でも currentStep を同期する
    window.location.hash = `step-${next}`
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
    currentStep.value = readStepFromHash()
  }

  onMounted(() => {
    // 直接 #step-5 を開かれた場合に備え、初期表示でも hash を正規化する
    if (!window.location.hash) {
      window.location.hash = `step-${currentStep.value}`
    }
    window.addEventListener('hashchange', syncFromHash)
  })

  onUnmounted(() => {
    window.removeEventListener('hashchange', syncFromHash)
  })

  return {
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
