/**
 * 教材データ。
 *
 * 説明文をコンポーネントへ直接埋め込まず、ここへ集約する。
 * 後から文章の変更・Step の追加・多言語化がしやすい。
 *
 * 各 Step の形:
 *   id            hash に使う識別子 (#step-1 は number、id は内部参照用)
 *   number        1..9
 *   title         見出し
 *   goal          「今回覚えること」1 文
 *   concept       なぜ必要かの説明 (段落の配列)
 *   problem       Before コードのままだと何が困るか
 *   beforeCode    / afterCode   コード比較。highlight は After の強調行 (1 始まり)
 *   playground    Playground をどこまで有効にするか (features)
 *   exercise      小さな編集課題 (type: 'choice' | 'fill')
 *   quiz          理解チェック 1 問
 *   summary       正解後に出す「一言で言うと」
 */

export const steps = [
  {
    id: 'ref',
    number: 1,
    title: 'ref — 状態を作る',
    goal: 'Vue が変更を追跡できる「状態」を作る。',
    concept: [
      'ふつうの JavaScript の変数は、値が変わっても誰にも知らせない。let message = "hello" を後から書き換えても、画面はそのままである。変わったことを画面へ反映するのは、これまでは自分で DOM を書き換える作業だった。',
      'Vue の ref() は、値を箱に入れて包む。箱の中身を読んだり書いたりすると Vue が気づき、その値を使っている画面を Vue の側が更新してくれる。',
      '<script setup> の中では .value を付けて中身を読み書きする。テンプレート側では Vue が自動で開いてくれるので .value は要らない。この非対称さは最初つまずきやすいので、ここで意識しておくとよい。',
    ],
    problem:
      'ふつうの変数のままでは、値を書き換えても Vue はそれを知る手段がない。だから画面も変わらない。',
    beforeCode: `<script setup>
// ふつうの変数。書き換えても Vue は気づかない
let newTodo = ''
<\/script>`,
    afterCode: `<script setup>
import { ref } from 'vue'

// ref で包むと Vue が変更を追跡できる状態になる
const newTodo = ref('')

// 読み書きは .value を通す
console.log(newTodo.value)
<\/script>`,
    highlight: [2, 5],
    playground: { features: ['input'] },
    exercise: {
      type: 'choice',
      prompt:
        '右の入力欄へ文字を打ち、State Inspector の newTodo が変わることを確かめてください。この追従を可能にしているのはどれですか。',
      choices: [
        {
          text: 'ref() が値を包み、読み書きを Vue が追跡しているから',
          correct: true,
          feedback:
            '正解。ref が作った箱への読み書きを Vue が見張っているので、変更に反応して画面を更新できる。',
        },
        {
          text: '入力欄が変わるたびに、自分で DOM を書き換えるコードが動いているから',
          correct: false,
          feedback:
            'このコードのどこにも DOM を書き換える処理は無い。画面を更新しているのは Vue 自身である。',
        },
        {
          text: 'Vue がすべての変数を自動で監視しているから',
          correct: false,
          feedback:
            'Vue はすべての変数を見ているわけではない。ref() や reactive() で包んだものだけが追跡対象になる。',
        },
      ],
    },
    quiz: {
      question: 'let newTodo = "" ではなく const newTodo = ref("") と書くのはなぜですか。',
      choices: [
        {
          text: '値の変更を Vue が検知し、その値を使う画面を更新できるようにするため',
          correct: true,
          feedback:
            'そのとおり。ref は「Vue が追跡できる状態」を作るための道具である。',
        },
        {
          text: 'const で宣言すると値を書き換えられなくなるため',
          correct: false,
          feedback:
            '逆である。const なのは「箱を入れ替えない」という意味で、箱の中身 (.value) は書き換えられる。',
        },
        {
          text: 'ref のほうが実行速度が速いため',
          correct: false,
          feedback:
            '速度の話ではない。目的は変更の追跡であり、むしろ追跡のための仕組みが少し乗る。',
        },
      ],
    },
    summary:
      'ref() は「Vue が変更に気づける状態」を作る。ここから先のすべてはこの状態が出発点になる。',
  },

  {
    id: 'template',
    number: 2,
    title: 'template — 状態から画面を宣言する',
    goal: '画面を書き換えるのではなく、状態から画面を宣言する。',
    concept: [
      'テンプレートに {{ newTodo }} と書くと、「ここには newTodo の値が表示される」という宣言になる。値が変わったときに表示を直す作業は Vue がやる。',
      'v-model は入力欄と状態を結び付ける。入力されたら状態が変わり、状態が変われば表示が変わる。querySelector も addEventListener も value の代入も書かない。',
      'これが宣言的 UI である。手順 (どう変えるか) ではなく、結果 (どうあるべきか) を書く。',
    ],
    problem:
      '状態を作っても、テンプレートで使わなければ画面には何も出ない。状態と画面をつなぐ必要がある。',
    beforeCode: `<template>
  <!-- 手続き的: 自分で DOM を探して書き換える発想 -->
  <input id="todo-input">
  <p id="preview"></p>
</template>

<script setup>
const input = document.querySelector('#todo-input')
input.addEventListener('input', () => {
  document.querySelector('#preview').textContent = input.value
})
<\/script>`,
    afterCode: `<template>
  <!-- 宣言的: 状態と画面の対応を書くだけ -->
  <input v-model="newTodo" placeholder="やることを入力">
  <p>入力中: {{ newTodo }}</p>
</template>

<script setup>
import { ref } from 'vue'
const newTodo = ref('')
<\/script>`,
    highlight: [3, 4],
    playground: { features: ['input', 'preview'] },
    exercise: {
      type: 'choice',
      prompt:
        '入力欄へ文字を打つと、下の「入力中:」の表示が即座に変わります。この表示を書き換えているのは誰ですか。',
      choices: [
        {
          text: 'Vue。newTodo が変わったことを検知し、{{ newTodo }} の箇所を更新している',
          correct: true,
          feedback:
            '正解。開発者が書いたのは「ここに newTodo を表示する」という対応関係だけである。',
        },
        {
          text: 'textContent へ代入しているコードが、どこかで動いている',
          correct: false,
          feedback:
            'After のコードには textContent も querySelector も無い。DOM 更新は Vue の担当である。',
        },
        {
          text: 'ブラウザが input 要素の値を自動的に他の場所へコピーしている',
          correct: false,
          feedback:
            'ブラウザにそんな機能は無い。状態を介して結び付けているのは v-model と Vue である。',
        },
      ],
    },
    quiz: {
      question: '「宣言的 UI」を最もよく説明しているのはどれですか。',
      choices: [
        {
          text: '状態がこうなら画面はこうなる、という対応を書き、更新は Vue に任せる',
          correct: true,
          feedback:
            'そのとおり。「どう変えるか」ではなく「どうあるべきか」を書くのが宣言的 UI である。',
        },
        {
          text: 'イベントごとに DOM をどう書き換えるかを、手順として書く',
          correct: false,
          feedback: 'それは手続き的な書き方であり、Vue を導入する前のやり方である。',
        },
        {
          text: 'HTML と JavaScript を必ず別ファイルに分けて書く',
          correct: false,
          feedback: 'ファイル分割の話ではない。書き方の考え方の話である。',
        },
      ],
    },
    summary:
      'テンプレートは「状態と画面の対応表」である。更新の手順を書く必要はない。',
  },

  {
    id: 'event',
    number: 3,
    title: 'event — ユーザー操作を状態変更につなぐ',
    goal: 'ユーザー操作を、DOM 操作ではなく状態変更へつなぐ。',
    concept: [
      '@click="addTodo" は「クリックされたら addTodo を呼ぶ」という宣言である。addEventListener を自分で書く必要はなく、要素が消えるときの解除も Vue がやる。',
      '大事なのは呼ばれた関数の中身である。ここで DOM を触ってはいけない。関数がやるのは状態を変えることだけで、画面の更新はその結果として Vue が行う。',
      'この向きを覚えておくとよい。操作 → イベント → 状態変更 → (Vue) → 画面更新。矢印は必ずこの向きに流れる。',
    ],
    problem:
      '入力欄に文字は入るが、追加ボタンを押しても何も起きない。操作を状態変更へつなぐ配線がまだ無い。',
    beforeCode: `<template>
  <input v-model="newTodo">
  <!-- 押しても何も起きない -->
  <button>追加</button>
</template>`,
    afterCode: `<template>
  <input v-model="newTodo" @keyup.enter="addTodo">
  <button @click="addTodo">追加</button>
</template>

<script setup>
import { ref } from 'vue'
const newTodo = ref('')

function addTodo() {
  // 空文字・空白だけは登録しない
  const text = newTodo.value.trim()
  if (!text) return

  // DOM は触らない。状態を変えるだけ
  newTodo.value = ''
}
<\/script>`,
    highlight: [2, 3, 15],
    playground: { features: ['input', 'preview', 'add'] },
    exercise: {
      type: 'choice',
      prompt:
        '右の Playground で追加ボタンを押し、Event Log を見てください。空欄のまま押すと何が起きますか。実際に試してから答えてください。',
      choices: [
        {
          text: '早期 return で弾かれ、状態は変化しない',
          correct: true,
          feedback:
            '正解。trim() が空文字なら return する。「入力を検証してから状態を変える」のは関数の責務である。',
        },
        {
          text: '空の Todo が追加される',
          correct: false,
          feedback:
            'Event Log を見てほしい。空欄では追加まで進まず、入口で弾かれている。',
        },
        {
          text: 'エラーが発生して画面が止まる',
          correct: false,
          feedback:
            'エラーにはならない。想定内の入力として、静かに何もせず返している。',
        },
      ],
    },
    quiz: {
      question: '@click から呼ばれる関数の中で、やるべきことはどれですか。',
      choices: [
        {
          text: '状態を変える。画面の更新は Vue に任せる',
          correct: true,
          feedback:
            'そのとおり。関数の責務は状態変更までで、そこで止めるのが Vue の書き方である。',
        },
        {
          text: '状態を変え、さらに DOM も自分で書き換える',
          correct: false,
          feedback:
            '二重管理になる。Vue が更新するので、自分で DOM を触ると食い違いの原因になる。',
        },
        {
          text: 'DOM だけを書き換える。状態は変えなくてよい',
          correct: false,
          feedback:
            'それでは状態と画面がずれる。Vue にとっての真実は常に状態の側である。',
        },
      ],
    },
    summary:
      'イベントは状態を変える。画面が変わるのは、その結果として Vue が更新するからである。',
  },

  {
    id: 'v-for',
    number: 4,
    title: 'v-for — 配列を UI へ展開する',
    goal: '配列という状態から、繰り返しの UI を宣言する。',
    concept: [
      'todos を ref([]) で持ち、addTodo で push する。テンプレートには v-for="todo in todos" と書く。これで「配列の各要素につき li を 1 つ」という宣言になる。',
      '注目してほしいのは、createElement も appendChild も書いていないことである。li を作っているのは Vue であり、開発者が書いたのは配列と、要素 1 つあたりの見た目だけである。',
      ':key には各要素を見分けられる値 (ここでは id) を渡す。Vue が差分更新をするとき、どの li がどのデータに対応するかを知るために必要になる。配列の index を key にすると、並べ替えや削除で不具合が出やすい。',
    ],
    problem:
      'Todo を追加できるようになったが、追加したものを一覧表示する手段がまだ無い。',
    beforeCode: `<script setup>
const newTodo = ref('')

function addTodo() {
  const text = newTodo.value.trim()
  if (!text) return
  // 追加したものを貯めておく場所が無い
  newTodo.value = ''
}
<\/script>`,
    afterCode: `<template>
  <ul>
    <!-- 配列の各要素につき li が 1 つ -->
    <li v-for="todo in todos" :key="todo.id">
      {{ todo.text }}
    </li>
  </ul>
</template>

<script setup>
import { ref } from 'vue'
const newTodo = ref('')
const todos = ref([])
let nextId = 1

function addTodo() {
  const text = newTodo.value.trim()
  if (!text) return

  // 配列へ push するだけ。li を作るコードは書かない
  todos.value.push({ id: nextId++, text, done: false })
  newTodo.value = ''
}
<\/script>`,
    highlight: [4, 13, 21],
    playground: { features: ['input', 'add', 'list', 'toggle'] },
    exercise: {
      type: 'choice',
      prompt:
        'Todo をいくつか追加してください。li が増えていきます。この li 要素を作っているのは誰ですか。',
      choices: [
        {
          text: 'Vue。todos が変わったので、v-for の宣言に従って li を作り直している',
          correct: true,
          feedback:
            '正解。開発者が書いたのは push の 1 行だけである。DOM を組み立てたのは Vue である。',
        },
        {
          text: 'addTodo の中の document.createElement',
          correct: false,
          feedback:
            'After のコードを見てほしい。createElement はどこにも無い。',
        },
        {
          text: 'ブラウザが ul の中身を自動的に増やしている',
          correct: false,
          feedback:
            'ブラウザは指示なしに要素を増やさない。指示を出しているのは v-for を解釈した Vue である。',
        },
      ],
    },
    quiz: {
      question: 'v-for の :key に配列の index ではなく id を渡すのが良いのはなぜですか。',
      choices: [
        {
          text: '要素を並べ替えたり削除しても、どの DOM がどのデータかを Vue が正しく対応付けられるため',
          correct: true,
          feedback:
            'そのとおり。index は順番が変われば別の要素を指してしまうが、id は要素に固有である。',
        },
        {
          text: 'index を使うと Vue がエラーを出すため',
          correct: false,
          feedback:
            'エラーにはならない。動いてしまうが、削除や並べ替えのときに表示がずれることがある。',
        },
        {
          text: ':key を書かないと v-for が動作しないため',
          correct: false,
          feedback:
            '無くても動く。ただし差分更新の正しさのために付けるべきである。',
        },
      ],
    },
    summary:
      '配列を変えれば一覧が変わる。要素を作るのは Vue であり、開発者は状態を変えるだけでよい。',
  },

  {
    id: 'computed',
    number: 5,
    title: 'computed — 状態から値を導出する',
    goal: '他の状態から決まる値を、独立した状態にしない。',
    concept: [
      '未完了件数は、todos が決まれば自動的に決まる。つまり独立した状態ではなく、todos から導かれる値である。',
      'これを ref で別に持つと、追加・削除・完了切り替えのすべてで件数を更新し忘れないよう気を配ることになる。1 箇所忘れれば、画面の数字と実際がずれる。',
      'computed は「導出のしかた」を書く。todos が変われば結果も自動で変わり、変わっていなければ計算結果を再利用する。更新を忘れる余地そのものが無くなる。',
    ],
    problem:
      '未完了の件数を出したいが、ref で別に持つと更新漏れでずれる。件数は状態か、それとも結果か。',
    beforeCode: `<script setup>
const todos = ref([])
// 独立した状態にしてしまうと…
const remainingCount = ref(0)

function addTodo() {
  todos.value.push({ id: nextId++, text, done: false })
  remainingCount.value++     // 忘れたらずれる
}

function toggleTodo(todo) {
  todo.done = !todo.done
  // ここでも更新が要る。忘れたらずれる
}
<\/script>`,
    afterCode: `<script setup>
import { ref, computed } from 'vue'

const todos = ref([])

// todos から導かれる値として宣言する
const remainingCount = computed(
  () => todos.value.filter((todo) => !todo.done).length
)

function toggleTodo(todo) {
  todo.done = !todo.done
  // 件数の更新は要らない。todos が変われば自動で変わる
}
<\/script>`,
    highlight: [7, 8, 9],
    playground: { features: ['input', 'add', 'list', 'toggle', 'count'] },
    exercise: {
      type: 'choice',
      prompt:
        'Todo をいくつか追加し、チェックボックスで完了を切り替えてください。「未完了: N 件」が追従します。remainingCount を更新しているコードはどこにありますか。',
      choices: [
        {
          text: 'どこにも無い。computed が todos から毎回導き直している',
          correct: true,
          feedback:
            '正解。更新するコードが無いということは、更新を忘れる場所も無いということである。',
        },
        {
          text: 'toggleTodo の中で remainingCount を計算し直している',
          correct: false,
          feedback:
            'After の toggleTodo は done を反転するだけである。件数には触れていない。',
        },
        {
          text: 'Vue が一定間隔で再計算している',
          correct: false,
          feedback:
            '時間で動いているのではない。依存している todos が変わったときだけ計算し直す。',
        },
      ],
    },
    quiz: {
      question: 'remainingCount を ref ではなく computed にする理由として最も適切なのはどれですか。',
      choices: [
        {
          text: 'todos から決まる値なので、独立した状態として持つと更新漏れでずれるため',
          correct: true,
          feedback:
            'そのとおり。「導出できる値は状態にしない」は Vue に限らず状態設計の基本である。',
        },
        {
          text: 'computed のほうが書く文字数が少ないため',
          correct: false,
          feedback: '短さの問題ではなく、正しさが自動的に保たれることが理由である。',
        },
        {
          text: 'computed の値はテンプレートからしか読めないため',
          correct: false,
          feedback:
            'script 側からも .value で読める。読める場所の制限が理由ではない。',
        },
      ],
    },
    summary:
      '導出できる値は状態にしない。computed が todos から導けば、ずれようがない。',
  },

  {
    id: 'v-if',
    number: 6,
    title: 'v-if — 状態に応じて UI の存在を決める',
    goal: '要素を出す・出さないも、状態から宣言する。',
    concept: [
      'Todo が 0 件のときだけ「Todo はありません」と出したい。ここでも「今は消して、あとで出す」という手順を書く必要はない。',
      'v-if="todos.length === 0" は「この条件のとき、この要素が存在する」という宣言である。条件が false になれば、Vue が要素そのものを取り除く。',
      'style.display を自分で書き換える方法との違いは、真実がどこにあるかである。display を直接触ると、状態と画面という 2 つの真実ができて食い違う。v-if なら真実は状態だけで、画面は常にその結果になる。',
    ],
    problem:
      '一覧が空のとき、何も無い領域がぽかんと空く。空であることを伝えたいが、表示・非表示を自分で管理はしたくない。',
    beforeCode: `<template>
  <p id="empty">Todo はありません</p>
  <ul>...</ul>
</template>

<script setup>
function addTodo() {
  todos.value.push(newTodo)
  // 出す・消すを自分で管理する。忘れたら残ったままになる
  document.querySelector('#empty').style.display = 'none'
}
<\/script>`,
    afterCode: `<template>
  <!-- 条件が false になれば Vue が要素を取り除く -->
  <p v-if="todos.length === 0" class="empty">
    Todo はありません
  </p>

  <ul v-else>
    <li v-for="todo in todos" :key="todo.id">
      {{ todo.text }}
    </li>
  </ul>
</template>`,
    highlight: [3, 7],
    playground: { features: ['input', 'add', 'list', 'toggle', 'count', 'empty'] },
    exercise: {
      type: 'choice',
      prompt:
        '最初は「Todo はありません」が出ています。1 件追加すると消え、すべて削除すると再び現れます。この出し入れを行っているのはどれですか。',
      choices: [
        {
          text: 'Vue。todos.length が変わったので v-if の条件を評価し直している',
          correct: true,
          feedback:
            '正解。開発者は条件を宣言しただけで、出し入れの手順は書いていない。',
        },
        {
          text: 'style.display = "none" を実行しているコード',
          correct: false,
          feedback:
            'After のコードに style を触る処理は無い。要素自体が付け外しされている。',
        },
        {
          text: 'CSS の :empty 疑似クラス',
          correct: false,
          feedback:
            'CSS ではなく、v-if の条件を Vue が評価した結果である。',
        },
      ],
    },
    quiz: {
      question:
        'v-if と、style.display を直接書き換える方法の最も本質的な違いはどれですか。',
      choices: [
        {
          text: 'v-if は真実を状態 1 つに保つが、display の直接操作は状態と画面という 2 つの真実を作る',
          correct: true,
          feedback:
            'そのとおり。真実が 2 つあると必ず食い違う。Vue では真実は常に状態の側にある。',
        },
        {
          text: 'v-if のほうが描画が速いため',
          correct: false,
          feedback:
            '速度の話ではない。むしろ要素の付け外しには相応のコストがある。',
        },
        {
          text: 'display の直接操作は Vue では禁止されているため',
          correct: false,
          feedback:
            '技術的には可能である。禁止ではなく、状態と食い違うから避けるということである。',
        },
      ],
    },
    summary:
      '要素があるかないかも状態から決まる。真実は常に状態の側に 1 つだけ置く。',
  },

  {
    id: 'component',
    number: 7,
    title: 'Component — UI を責務で分ける',
    goal: 'UI を部品に分ける。見た目も状態も増やさない。',
    concept: [
      'App.vue の li の中身が、チェックボックス・テキスト・削除ボタンと育ってきた。ここで Todo 1 件分を TodoItem.vue へ切り出す。',
      '大事なのは、分割しても画面は 1 ピクセルも変わらないことである。増えるのは構造だけで、状態が増えるわけではない。todos は App が持ったままである。',
      'よくある誤解は「コンポーネントに分けると、それぞれが自分の状態を持つ」というものである。TodoItem は 1 件分の表示を担当するだけで、データの本体は親にある。次の Step でこの受け渡し方を扱う。',
    ],
    problem:
      '1 件分の表示が育ってきて、App.vue の中で何が Todo 1 件の責務なのか読み取りにくい。',
    beforeCode: `<!-- App.vue: 1 件分の見た目が親に埋まっている -->
<template>
  <ul>
    <li v-for="todo in todos" :key="todo.id">
      <input type="checkbox" v-model="todo.done">
      <span :class="{ done: todo.done }">{{ todo.text }}</span>
      <button>削除</button>
    </li>
  </ul>
</template>`,
    afterCode: `<!-- App.vue: 1 件分は TodoItem に任せる -->
<template>
  <ul>
    <TodoItem
      v-for="todo in todos"
      :key="todo.id"
    />
  </ul>
</template>

<script setup>
import TodoItem from './components/todo/TodoItem.vue'
<\/script>

<!-- TodoItem.vue: 1 件分の責務だけを持つ -->
<template>
  <li>
    <input type="checkbox">
    <span>...</span>
    <button>削除</button>
  </li>
</template>`,
    highlight: [4, 11, 15],
    playground: {
      features: ['input', 'add', 'list', 'toggle', 'count', 'empty'],
      componentBoundary: true,
    },
    exercise: {
      type: 'choice',
      prompt:
        'Playground に TodoItem の境界線が表示されました。Todo を追加・切り替えして、見た目と挙動を確かめてください。分割によって何が変わりましたか。',
      choices: [
        {
          text: 'コードの構造だけが変わった。画面も状態の持ち主も変わっていない',
          correct: true,
          feedback:
            '正解。コンポーネント分割は責務の整理であって、状態を増やす操作ではない。',
        },
        {
          text: 'TodoItem がそれぞれ自分の todos を持つようになった',
          correct: false,
          feedback:
            'よくある誤解である。todos は App が 1 つ持っているだけで、TodoItem は 1 件分を表示するだけである。',
        },
        {
          text: '画面の見た目が変わった',
          correct: false,
          feedback:
            '見た目は同じままである。同じ見た目のまま構造を整理できることが、この分割の要点である。',
        },
      ],
    },
    quiz: {
      question: 'コンポーネントに分割したとき、状態の持ち主はどうなりますか。',
      choices: [
        {
          text: '変わらない。todos は App が持ったままで、子は表示を担当する',
          correct: true,
          feedback:
            'そのとおり。分割は責務の整理であり、データの本体が移動するわけではない。',
        },
        {
          text: '子コンポーネントごとに状態が複製される',
          correct: false,
          feedback:
            '複製されない。複製されたら、どちらが正しいのか分からなくなってしまう。',
        },
        {
          text: '状態は自動的にグローバルな置き場所へ移る',
          correct: false,
          feedback:
            'Vue にそんな自動化は無い。どこに置くかは開発者が決めることである。',
        },
      ],
    },
    summary:
      'コンポーネント分割は責務の整理である。構造は変わるが、状態は増えない。',
  },

  {
    id: 'props',
    number: 8,
    title: 'props — 親から子へ渡す',
    goal: 'データが親から子へ流れる向きを理解する。',
    concept: [
      'TodoItem は表示すべき Todo を知らないままである。親が持っているデータを子へ渡す仕組みが props である。',
      '親は :todo="todo" と属性のように書いて渡し、子は defineProps で受け取ることを宣言する。子は props.todo を読んで表示する。',
      '流れは一方向である。親から子へは流れるが、子が props を書き換えて親のデータを変えることはできない。一見不便だが、これがデータの出どころを 1 箇所に保つ。もし子が自由に書き換えられたら、値がおかしくなったとき犯人を探して全コンポーネントを見て回ることになる。',
    ],
    problem:
      'TodoItem に切り出したが、表示すべきデータが渡っていないので中身が空である。',
    beforeCode: `<!-- App.vue: 何も渡していない -->
<TodoItem v-for="todo in todos" :key="todo.id" />

<!-- TodoItem.vue: 表示するデータを知らない -->
<template>
  <li>
    <span>???</span>
  </li>
</template>`,
    afterCode: `<!-- App.vue: todo を子へ渡す -->
<TodoItem
  v-for="todo in todos"
  :key="todo.id"
  :todo="todo"
/>

<!-- TodoItem.vue: 受け取ることを宣言する -->
<template>
  <li>
    <input type="checkbox" v-model="todo.done">
    <span :class="{ done: todo.done }">{{ todo.text }}</span>
  </li>
</template>

<script setup>
const props = defineProps({
  todo: { type: Object, required: true },
})
<\/script>`,
    highlight: [4, 17, 18, 19],
    playground: {
      features: ['input', 'add', 'list', 'toggle', 'count', 'empty'],
      componentBoundary: true,
      dataFlow: 'props',
    },
    exercise: {
      type: 'choice',
      prompt:
        'Todo を追加すると、Data Flow の矢印が App → TodoItem の向きに光ります。props で運ばれているのは何ですか。',
      choices: [
        {
          text: '親が持つ todo オブジェクトが、子へ表示用に渡されている',
          correct: true,
          feedback:
            '正解。データの本体は親にあり、子は渡されたものを表示している。',
        },
        {
          text: '子が作った todo が、親へ登録されている',
          correct: false,
          feedback:
            '向きが逆である。props は親から子への一方向であり、矢印もその向きに光る。',
        },
        {
          text: 'todos 配列全体が、各 TodoItem へ複製されている',
          correct: false,
          feedback:
            '渡しているのは 1 件分だけである。配列全体を知る必要は子には無い。',
        },
      ],
    },
    quiz: {
      question: 'props の流れる向きはどれですか。',
      choices: [
        {
          text: '親から子への一方向',
          correct: true,
          feedback:
            'そのとおり。一方向に保つことで、データの出どころが 1 箇所に定まる。',
        },
        {
          text: '子から親への一方向',
          correct: false,
          feedback: 'それは次の Step で扱う emit の向きである。',
        },
        {
          text: '親と子の双方向',
          correct: false,
          feedback:
            'props は双方向ではない。子から親へ伝えるには emit という別の仕組みを使う。',
        },
      ],
    },
    summary:
      'props は親から子へ流れる。データの本体は親にあり、子は受け取って表示する。',
  },

  {
    id: 'emit',
    number: 9,
    title: 'emit — 子から親へ通知する',
    goal: '子は「起きたこと」を伝え、状態を変えるのは持ち主である親。',
    concept: [
      '削除ボタンは TodoItem の中にある。しかし todos を持っているのは App である。子が親の配列を直接いじってよいだろうか。',
      'Vue の答えは「いじらない」である。子は emit("remove", id) で「削除が要求された」と通知するだけで、実際に配列から取り除くのは持ち主である App が決める。',
      'これによって todos を変更するコードは App の中だけに集まる。もし子が直接 splice できてしまえば、todos を変えうる場所がコンポーネントの数だけ増え、おかしくなったときの調査範囲も同じだけ広がる。',
      '右の Event Log で因果の順序を追ってほしい。click → emit → removeTodo → todos 変更 → Vue が UI 更新。emit は魔法ではなく、この鎖の 1 つの輪である。',
    ],
    problem:
      '削除ボタンは子にあるが、削除される配列は親にある。子は親のデータをどう変えればよいか。',
    beforeCode: `<!-- TodoItem.vue: 子が親のデータを直接いじってしまう例 -->
<script setup>
const props = defineProps({
  todo: Object,
  todos: Array,      // 配列ごと渡してしまう
})

function remove() {
  // 誰でも todos を変更できる状態になる
  const i = props.todos.indexOf(props.todo)
  props.todos.splice(i, 1)
}
<\/script>`,
    afterCode: `<!-- TodoItem.vue: 起きたことを通知するだけ -->
<template>
  <li>
    <span>{{ todo.text }}</span>
    <button @click="emit('remove', props.todo.id)">
      削除
    </button>
  </li>
</template>

<script setup>
const props = defineProps({
  todo: { type: Object, required: true },
})
const emit = defineEmits(['remove'])
<\/script>

<!-- App.vue: 変更するのは持ち主である親 -->
<TodoItem
  :todo="todo"
  @remove="removeTodo"
/>

<script setup>
function removeTodo(id) {
  todos.value = todos.value.filter((todo) => todo.id !== id)
}
<\/script>`,
    highlight: [5, 15, 21, 26],
    playground: {
      features: ['input', 'add', 'list', 'toggle', 'count', 'empty', 'remove'],
      componentBoundary: true,
      dataFlow: 'both',
    },
    exercise: {
      type: 'choice',
      prompt:
        'Todo を追加し、削除ボタンを押してください。Event Log に 5 段階の流れが出ます。TodoItem 自身が todos を直接変更しないのはなぜですか。',
      choices: [
        {
          text: 'todos を変更する場所を持ち主 1 箇所に集め、変更の出どころを追えるようにするため',
          correct: true,
          feedback:
            '正解。子が直接変更できると、変更しうる場所がコンポーネントの数だけ増えてしまう。',
        },
        {
          text: 'Vue が技術的に、子から親の配列を変更できないようにしているため',
          correct: false,
          feedback:
            '実は技術的には可能である。だからこそ「やらない」という設計の約束に意味がある。',
        },
        {
          text: '子から変更すると動作が遅くなるため',
          correct: false,
          feedback: '速度の問題ではなく、変更の責任をどこに置くかという設計の問題である。',
        },
      ],
    },
    quiz: {
      question:
        '削除ボタンのクリックから画面が更新されるまでの順序として正しいのはどれですか。',
      choices: [
        {
          text: 'click → 子が emit → 親の removeTodo → todos 変更 → Vue が UI 更新',
          correct: true,
          feedback:
            'そのとおり。DOM を消しているのではなく、状態が変わった結果として UI が更新されている。',
        },
        {
          text: 'click → 子が自分の li を DOM から削除 → 親の todos を更新',
          correct: false,
          feedback:
            'DOM を直接消してはいない。状態が変われば、対応する li は Vue が取り除く。',
        },
        {
          text: 'click → Vue が自動で todos から該当要素を削除',
          correct: false,
          feedback:
            'Vue は自動で配列を変更しない。何を削除するかを決めるのは、親が書いた removeTodo である。',
        },
      ],
    },
    summary:
      '子は起きたことを伝え、状態を変えるのは持ち主。props は下へ、emit は上へ。これが Vue のデータフローである。',
  },
]

export const totalSteps = steps.length
