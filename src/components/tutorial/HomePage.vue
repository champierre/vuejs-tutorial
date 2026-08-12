<script setup>
/**
 * トップページ。
 *
 * 目的は 3 つ。
 *   1. この教材が何を教えるのか (文法ではなくデータフロー) を最初に伝える
 *   2. 9 ステップの全体像を見せ、どこからでも入れるようにする
 *   3. 学習を始める導線を 1 つはっきり置く
 */
defineProps({
  steps: { type: Array, required: true },
  completedSteps: { type: Set, required: true },
  completedCount: { type: Number, required: true },
  totalSteps: { type: Number, required: true },
  // 「学習を始める」で入るステップ。決めるのは親 (App.vue)
  resumeStep: { type: Number, required: true },
})

const emit = defineEmits(['start', 'select'])
</script>

<template>
  <div class="home">
    <section class="hero">
      <p class="hero__eyebrow">Vue 3 / Composition API / &lt;script setup&gt;</p>
      <h1 class="hero__title">Vue Todo<br />インタラクティブ・チュートリアル</h1>

      <p class="hero__message">
        画面を操作するのではなく、状態を操作する。<br />
        画面は状態の結果として決まる。
      </p>

      <p class="hero__lead">
        この教材が伝えたいのは、この一文だけである。
        1 つの Todo アプリを 9 ステップで育てながら、ref / template / event /
        computed / v-if / v-for / Component / props / emit が、
        別々の文法項目ではなく、すべてこのデータフローを実現するための道具であることを体験する。
      </p>

      <div class="hero__actions">
        <button type="button" class="hero__start" @click="emit('start')">
          <template v-if="completedCount === 0">学習を始める → Step 1</template>
          <template v-else-if="completedCount === totalSteps">
            もう一度学ぶ → Step 1
          </template>
          <template v-else>続きから → Step {{ resumeStep }}</template>
        </button>

        <p v-if="completedCount > 0" class="hero__progress">
          {{ completedCount }} / {{ totalSteps }} ステップ完了
        </p>
        <p v-else class="hero__meta">所要時間の目安: 30〜60 分 / 保存は不要</p>
      </div>
    </section>

    <section class="flow" aria-labelledby="flow-title">
      <h2 id="flow-title" class="section__title">この教材が扱うデータフロー</h2>
      <pre class="flow__diagram" aria-hidden="true">
STATE
  │
  ├── computed ──▶ 派生状態
  │
  ▼
TEMPLATE
  │
  ▼
 UI
  │
  │ user action
  ▼
EVENT
  │
  ▼
STATE 変更 ──────▶ 再び UI へ

Component 間:
Parent ──props──▶ Child
Parent ◀─emit──── Child</pre>
      <p class="flow__note">
        9 ステップすべてが、この図のどこかを説明している。
        迷ったらこの図に戻ればよい。
      </p>
    </section>

    <section aria-labelledby="steps-title">
      <h2 id="steps-title" class="section__title">9 つのステップ</h2>
      <ol class="steps">
        <li v-for="step in steps" :key="step.id">
          <button type="button" class="steps__card" @click="emit('select', step.number)">
            <span class="steps__num" aria-hidden="true">
              <template v-if="completedSteps.has(step.number)">✓</template>
              <template v-else>{{ step.number }}</template>
            </span>
            <span class="steps__body">
              <span class="steps__name">{{ step.title }}</span>
              <span class="steps__goal">{{ step.goal }}</span>
            </span>
            <span v-if="completedSteps.has(step.number)" class="visually-hidden">
              完了
            </span>
          </button>
        </li>
      </ol>
    </section>

    <section aria-labelledby="features-title">
      <h2 id="features-title" class="section__title">学習を支える 3 つの可視化</h2>
      <ul class="features">
        <li class="features__item">
          <h3 class="features__name">State Inspector</h3>
          <p class="features__text">
            newTodo / todos / remainingCount を常時表示する。
            UI を操作した結果として状態がどう変わるかを、目で確認できる。
          </p>
        </li>
        <li class="features__item">
          <h3 class="features__name">Event Log</h3>
          <p class="features__text">
            操作から UI 更新までを時系列で並べる。
            「クリックしたら DOM を消す」のではなく
            「状態が変わった結果として DOM が更新される」ことが見える。
          </p>
        </li>
        <li class="features__item">
          <h3 class="features__name">Data Flow Visualizer</h3>
          <p class="features__text">
            Step 8〜9 で props / emit の矢印を、実際に発生した瞬間に光らせる。
            emit が魔法ではないことを確かめられる。
          </p>
        </li>
      </ul>
    </section>

    <section aria-labelledby="target-title">
      <h2 id="target-title" class="section__title">対象と進め方</h2>
      <dl class="about">
        <div class="about__row">
          <dt>対象</dt>
          <dd>
            HTML / CSS / JavaScript の基礎は分かるが、
            Vue のリアクティビティや Component 設計は初めてという人。
          </dd>
        </div>
        <div class="about__row">
          <dt>進め方</dt>
          <dd>
            各ステップは「今回覚えること → 実際に触る → Before の問題 → After のコード →
            課題 → 理解チェック → 一言まとめ」の順に進む。
          </dd>
        </div>
        <div class="about__row">
          <dt>間違えても大丈夫</dt>
          <dd>
            誤答は記録されず、何度でも選び直せる。
            なぜそうなるかを毎回フィードバックする。
          </dd>
        </div>
        <div class="about__row">
          <dt>準備</dt>
          <dd>
            インストールもアカウントも不要。ブラウザだけで完結する。
            進捗はページを閉じるとリセットされる。
          </dd>
        </div>
      </dl>
    </section>

    <footer class="foot">
      <p class="foot__text">
        Vue 3 + Vite で作られた学習用の教材。
        <a
          class="foot__link"
          href="https://github.com/champierre/vuejs-tutorial"
          target="_blank"
          rel="noopener noreferrer"
          >ソースコードは GitHub にある</a
        >。
      </p>
    </footer>
  </div>
</template>

<style scoped>
.home {
  max-width: 54rem;
  margin: 0 auto;
  padding: 3rem 1.5rem 5rem;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
}

.hero__eyebrow {
  margin: 0 0 0.7rem;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--text-muted);
  letter-spacing: 0.04em;
}

.hero__title {
  margin: 0 0 1.4rem;
  font-size: clamp(1.7rem, 5vw, 2.6rem);
  line-height: 1.3;
  letter-spacing: 0.01em;
}

.hero__message {
  margin: 0 0 1.3rem;
  padding: 0.9rem 1.1rem;
  border-left: 3px solid var(--accent);
  border-radius: 0 8px 8px 0;
  background: rgba(66, 211, 146, 0.09);
  color: var(--accent);
  font-size: clamp(1rem, 2.6vw, 1.15rem);
  font-weight: 600;
  line-height: 1.8;
}

.hero__lead {
  margin: 0 0 1.7rem;
  line-height: 1.95;
  color: var(--text-muted);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.7rem 1.1rem;
}

.hero__start {
  border: none;
  background: var(--accent);
  color: #04231a;
  font-weight: 700;
  font-size: 1rem;
  border-radius: 9px;
  padding: 0.75rem 1.5rem;
  cursor: pointer;
}

.hero__start:hover {
  filter: brightness(1.08);
}

.hero__start:focus-visible {
  outline: 2px solid var(--text);
  outline-offset: 3px;
}

.hero__progress,
.hero__meta {
  margin: 0;
  font-size: 0.84rem;
  color: var(--text-muted);
}

.hero__progress {
  color: var(--accent);
  font-family: var(--font-mono);
}

.section__title {
  margin: 0 0 1.1rem;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.flow__diagram {
  margin: 0;
  padding: 1.1rem 1.2rem;
  background: var(--surface-1);
  border: 1px solid var(--border);
  border-radius: 10px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  line-height: 1.75;
  color: var(--text-muted);
  overflow-x: auto;
}

.flow__note {
  margin: 0.8rem 0 0;
  font-size: 0.86rem;
  color: var(--text-muted);
  line-height: 1.8;
}

.steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(15.5rem, 1fr));
  gap: 0.6rem;
}

.steps__card {
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  width: 100%;
  height: 100%;
  text-align: left;
  background: var(--surface-1);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 0.85rem 0.9rem;
  color: var(--text);
  cursor: pointer;
}

.steps__card:hover {
  border-color: var(--accent);
  background: var(--surface-2);
}

.steps__card:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.steps__num {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 1.7rem;
  height: 1.7rem;
  border-radius: 50%;
  border: 1px solid var(--border);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-muted);
}

.steps__card:hover .steps__num {
  color: var(--accent);
  border-color: var(--accent);
}

.steps__body {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
}

.steps__name {
  font-size: 0.92rem;
  font-weight: 600;
  line-height: 1.5;
}

.steps__goal {
  font-size: 0.8rem;
  color: var(--text-muted);
  line-height: 1.65;
}

.features {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  gap: 0.7rem;
}

.features__item {
  background: var(--surface-1);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 0.9rem 1rem;
}

.features__name {
  margin: 0 0 0.45rem;
  font-size: 0.9rem;
  color: var(--accent-2);
  font-family: var(--font-mono);
}

.features__text {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.85;
  color: var(--text-muted);
}

.about {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.about__row {
  display: grid;
  grid-template-columns: 9rem 1fr;
  gap: 0.9rem;
  align-items: baseline;
}

.about__row dt {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--accent);
}

.about__row dd {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.85;
  color: var(--text-muted);
}

.foot {
  border-top: 1px solid var(--border);
  padding-top: 1.3rem;
}

.foot__text {
  margin: 0;
  font-size: 0.82rem;
  color: var(--text-faint);
  line-height: 1.8;
}

.foot__link {
  color: var(--text-muted);
}

@media (max-width: 620px) {
  .home {
    padding: 2rem 1rem 3.5rem;
    gap: 2.5rem;
  }

  .about__row {
    grid-template-columns: 1fr;
    gap: 0.15rem;
  }
}
</style>
