# Vue Todo インタラクティブ・チュートリアル

Vue 3 の考え方を、1 つの Todo アプリを 9 ステップで育てながら体験的に学ぶ教材。

**公開 URL:** https://champierre.github.io/vuejs-tutorial/

文法の暗記ではなく、次の一文を理解することを目的にしている。

> 画面を操作するのではなく、状態を操作する。画面は状態の結果として決まる。

## 9 ステップ

| Step | テーマ | 学ぶこと |
| --- | --- | --- |
| 1 | `ref` | Vue が追跡できる状態を作る |
| 2 | `template` | 状態から画面を宣言する |
| 3 | `event` | ユーザー操作を状態変更につなぐ |
| 4 | `v-for` | 配列を UI へ展開する |
| 5 | `computed` | 状態から値を導出する |
| 6 | `v-if` | 状態に応じて UI の存在を決める |
| 7 | `Component` | UI を責務で分ける |
| 8 | `props` | 親から子へ渡す |
| 9 | `emit` | 子から親へ通知する |

各ステップは「今回覚えること → 実際に触る → Before の問題 → After のコード → 課題 →
理解チェック → 一言まとめ」の順に進む。誤答は記録されず、何度でも選び直せる。

## 画面構成

トップページ (`/`) で教材の狙いとデータフロー全体図、9 ステップの一覧を示し、
そこから学習画面 (`#step-N`) へ入る。学習画面のヘッダーからトップページへ戻れる。

学習途中であればトップページのボタンが「続きから → Step N」に変わり、
未完了の最初のステップへ入る。

## 学習を支える 3 つの可視化

- **State Inspector** — `newTodo` / `todos` / `remainingCount` を常時表示する。
  UI 操作と状態変化を結び付けて見せるための、この教材の中心機能。
- **Event Log** — 操作から UI 更新までの因果を時系列で並べる。
  「クリックしたら DOM を消す」のではなく「状態変更の結果として DOM が更新される」ことを可視化する。
- **Data Flow Visualizer** — Step 8〜9 で props / emit の矢印を、発生した瞬間に光らせる。

## 開発

```sh
npm install
npm run dev
```

ビルドとローカル確認:

```sh
npm run build
npm run preview
```

## 技術構成

| 項目 | 選定 | 理由 |
| --- | --- | --- |
| Framework | Vue 3 (Composition API / `<script setup>`) | 教材の対象そのもの |
| Build | Vite | Vue 公式の標準構成。GitHub Pages 配布が容易 |
| Language | JavaScript | Vue の概念に集中するため、初版では TypeScript を入れない |
| CSS | 素の CSS / scoped CSS | CSS framework の概念を増やさない |
| Router | なし | 1 ページ 9 ステップ。`location.hash` (`#step-5`) だけ使う |
| State library | なし | `ref` / `computed` / `props` / `emit` の学習を邪魔しない |
| Persistence | なし | 教材の状態と永続化の概念を分離する |

`#step-1` 〜 `#step-9` へ直接アクセスでき、リロードや共有リンクでもその Step が開く。

## デプロイ

`main` への push で GitHub Actions が `dist` をビルドし、GitHub Pages へ公開する
(`.github/workflows/deploy.yml`)。リポジトリの Settings → Pages → Source を
**GitHub Actions** にしておく必要がある。

project site (`https://<USER>.github.io/<REPO>/`) 配下に置くため、
`vite.config.js` の `base` をリポジトリ名 `/vuejs-tutorial/` に合わせている。
**リポジトリ名を変更した場合は `base` も更新すること。**

## ディレクトリ構成

```
├─ .github/workflows/deploy.yml
├─ src/
│  ├─ assets/main.css
│  ├─ components/
│  │  ├─ tutorial/    ヘッダー・ナビ・レッスン・コード比較・設問・可視化
│  │  └─ todo/        TodoPlayground / TodoItem
│  ├─ composables/useTutorialProgress.js
│  ├─ data/steps.js   9 ステップの教材データ
│  ├─ App.vue
│  └─ main.js
├─ index.html
└─ vite.config.js
```

教材の文章・コード例・設問はすべて `src/data/steps.js` に集約してある。
文章の修正や Step の追加は、このファイルだけを編集すればよい。

## 今後の拡張候補

- `localStorage` に `completedSteps` を保存する
- ブラウザ内 SFC Playground で自由にコードを編集できるモード
- 「Vanilla JS ならどう書く？」の折りたたみ比較
- `watch` / `reactive` / lifecycle / composable / provide-inject を Step 10 以降として追加
- 教材文の多言語化 (日本語 / 英語)
