---
layout: section
number: 2
chapter: Ch 2 · Scheduling Algorithms
---

# Scheduling Algorithms

- **2.1** FCFS 與 SJF
- **2.2** Priority 與 Round-Robin
- **2.3** Multilevel Queue

---
layout: definition
chapter: Ch 2 · Scheduling Algorithms
term: Gantt Chart
kind: TERM
clicks: 1
---

以橫軸為時間，標出每一段時間由哪個 process 使用 CPU 的圖。計算 scheduling 題目時，先畫 Gantt chart 再算時間。

::example::

P1、P2、P3 依序使用 CPU 24、3、3 ms：

<svg class="def-gantt" viewBox="0 0 1160 140" width="1160" role="img" aria-label="Gantt chart: P1 0 to 24, P2 24 to 27, P3 27 to 30">
  <rect x="20" y="6" width="896" height="80" class="seg" />
  <rect x="916" y="6" width="112" height="80" class="seg" />
  <rect x="1028" y="6" width="112" height="80" class="seg" />
  <text x="468" y="55" text-anchor="middle" class="b">P1</text>
  <text x="972" y="55" text-anchor="middle" class="b">P2</text>
  <text x="1084" y="55" text-anchor="middle" class="b">P3</text>
  <line x1="20" y1="86" x2="20" y2="100" class="ln" />
  <line x1="916" y1="86" x2="916" y2="100" class="ln" />
  <line x1="1028" y1="86" x2="1028" y2="100" class="ln" />
  <line x1="1140" y1="86" x2="1140" y2="100" class="ln" />
  <text x="20" y="128" text-anchor="middle" class="m">0</text>
  <text x="916" y="128" text-anchor="middle" class="m">24</text>
  <text x="1028" y="128" text-anchor="middle" class="m">27</text>
  <text x="1140" y="128" text-anchor="middle" class="m">30</text>
</svg>

格寬與使用時間成正比，刻度是開始與結束時間 (ms)。

<style>
.def-gantt { display: block; margin: 10px 0 6px; }
.def-gantt text { font-family: var(--font-sans); fill: #1a1a1a; font-size: 24px; }
.def-gantt text.m { font-family: var(--font-mono); }
.def-gantt text.b { font-weight: 600; }
.def-gantt .seg { fill: #adf0c7; stroke: #1a1a1a; stroke-width: 2; }
.def-gantt .ln { stroke: #333333; stroke-width: 2; }
</style>

---
layout: definition
chapter: Ch 2 · Scheduling Algorithms
term: FCFS
kind: First-Come, First-Served
clicks: 1
---

依照到達順序執行，先到的先用 CPU，用到 burst 結束才換下一個，屬於 non-preemptive。

::example::

就像只有一個收銀台的排隊，前面的人結完帳才輪到下一位。

---
layout: focus
chapter: Ch 2 · Scheduling Algorithms
clicks: 3
items:
  - label: Step 1
    title: 列出已到達的 Process
    text: 從時間 0 開始，看當下有哪些 process 已經到達，還沒到達的不能選。
  - label: Step 2
    title: 依演算法選一個
    text: 例如 FCFS 選最早到達的，SJF 選 burst 最短的，畫一格並寫上 process 名稱。
  - label: Step 3
    title: 決定這一格的結束時間
    text: Non-preemptive 跑到 burst 用完；preemptive 遇到新 process 到達時就要重新比較，可能在這裡切開。
  - label: Step 4
    title: 重複到全部完成
    text: 在結束的時間點回到 Step 1，同一個 process 被切開時會出現好幾格。
---

# 畫 Gantt Chart 的步驟

---
layout: figure
chapter: Ch 2 · Scheduling Algorithms
clicks: 3
takeaway: Waiting time = 完成 − arrival − burst：P1 0、P2 4、P3 6 ms，平均 (0 + 4 + 6) / 3 = 3.33 ms
---

# 範例：FCFS，到達時間不同

<Gantt
  :info="{ head: ['項目', 'P1', 'P2', 'P3'], rows: [['Arrival (ms)', 0, 1, 2], ['Burst (ms)', 5, 3, 2]] }"
  :segs="[['P1', 0, 5], ['P2', 5, 8], ['P3', 8, 10]]"
  :show="[0, 1, 2, 3]"
  :captions="[
    '畫 Gantt chart：每個 process 的開始時間取前一個的完成時間與自己 arrival 的較大者。',
    '時間 0 只有 P1 到達，P1 執行到 burst 用完，5 ms 結束。',
    '5 ms 時 P2 與 P3 都已到達，FCFS 選先到的 P2，執行到 8 ms。',
    '8 ms 只剩 P3，執行到 10 ms，全部完成。',
  ]"
/>

---
layout: figure
chapter: Ch 2 · Scheduling Algorithms
clicks: 3
takeaway: 平均 waiting time = (0 + 24 + 27) / 3 = 17 ms
---

# FCFS：到達順序 P1、P2、P3

<Gantt
  :info="{ head: ['項目', 'P1', 'P2', 'P3'], rows: [['Arrival (ms)', 0, 0, 0], ['Burst (ms)', 24, 3, 3], ['到達順序', 1, 2, 3]] }"
  :segs="[['P1', 0, 24], ['P2', 24, 27], ['P3', 27, 30]]"
  :show="[0, 1, 2, 3]"
  :captions="[
    'Burst time：P1 24 ms、P2 3 ms、P3 3 ms，三者都在時間 0 依序到達。',
    'P1 先到，使用 CPU 到 24 ms，waiting time 0 ms。',
    'P2 等到 24 ms 才開始，waiting time 24 ms。',
    'P3 等到 27 ms 才開始，waiting time 27 ms。',
  ]"
/>

---
layout: figure
chapter: Ch 2 · Scheduling Algorithms
clicks: 3
takeaway: 平均 waiting time = (6 + 0 + 3) / 3 = 3 ms，比 P1 先到時的 17 ms 大幅降低。
---

# FCFS：到達順序 P2、P3、P1

<Gantt
  :info="{ head: ['項目', 'P1', 'P2', 'P3'], rows: [['Arrival (ms)', 0, 0, 0], ['Burst (ms)', 24, 3, 3], ['到達順序', 3, 1, 2]] }"
  :segs="[['P2', 0, 3], ['P3', 3, 6], ['P1', 6, 30]]"
  :show="[0, 1, 2, 3]"
  :captions="[
    '同樣三個 process，只把 P1 換到最後到達：FCFS 的平均 waiting time 依賴到達順序。',
    'P2 先執行 (0 到 3 ms)，waiting time 0 ms。',
    'P3 接著執行 (3 到 6 ms)，waiting time 3 ms。',
    'P1 最後執行 (6 到 30 ms)，waiting time 6 ms。短的先做，平均就降低，這是 SJF 的出發點。',
  ]"
/>

---
layout: statement
chapter: Ch 2 · Scheduling Algorithms
---

# Convoy effect：短的 process 排在長的後面

Burst 為 24 ms、3 ms、3 ms 的三個 process：長的先到時 FCFS 平均 waiting time 17 ms，長的最後到時只有 3 ms。

---
layout: definition
chapter: Ch 2 · Scheduling Algorithms
term: SJF
kind: Shortest-Job-First
clicks: 1
---

每次選下一個 CPU burst 最短的 process 執行。所有 process 同時到達時，SJF 的平均 waiting time 最小；到達時間不同時，preemptive SJF 最小。

::example::

Non-preemptive SJF 執行到 burst 結束才換人，preemptive SJF 在新 process 的 burst 比目前 process 剩下的時間還短時立刻搶走 CPU，又稱 SRTF (shortest-remaining-time-first)。

---
layout: reference
chapter: Ch 2 · Scheduling Algorithms
---

# 範例資料

| Process | Arrival Time (ms) | Burst Time (ms) |
| --- | --- | --- |
| P1 | 0 | 7 |
| P2 | 2 | 4 |
| P3 | 4 | 1 |
| P4 | 5 | 4 |

接下來的 non-preemptive 與 preemptive SJF 都使用這組資料。

---
layout: figure
chapter: Ch 2 · Scheduling Algorithms
clicks: 4
takeaway: Waiting time = 完成 − arrival − burst，平均 (0 + 6 + 3 + 7) / 4 = 4 ms
---

# Non-preemptive SJF

<Gantt waiting
  :info="{ head: ['項目', 'P1', 'P2', 'P3', 'P4'], rows: [['Arrival (ms)', 0, 2, 4, 5], ['Burst (ms)', 7, 4, 1, 4]] }"
  :segs="[['P1', 0, 7], ['P3', 7, 8], ['P2', 8, 12], ['P4', 12, 16]]"
  :show="[0, 1, 2, 3, 4]"
  :captions="[
    'P1 0 / 7、P2 2 / 4、P3 4 / 1、P4 5 / 4 (arrival / burst，ms)。',
    't = 0 只有 P1，P1 執行到結束，7 ms。',
    't = 7 ready queue 有 P2 4、P3 1、P4 4，選最短的 P3。',
    't = 8 P2 與 P4 都是 4，先到的 P2 先執行。',
    't = 12 最後執行 P4，到 16 ms 完成。',
  ]"
/>

---
layout: figure
chapter: Ch 2 · Scheduling Algorithms
clicks: 6
takeaway: Waiting time = 完成 − arrival − burst，平均 (9 + 1 + 0 + 2) / 4 = 3 ms
---

# Preemptive SJF

<Gantt waiting
  :info="{ head: ['項目', 'P1', 'P2', 'P3', 'P4'], rows: [['Arrival (ms)', 0, 2, 4, 5], ['Burst (ms)', 7, 4, 1, 4]] }"
  :segs="[['P1', 0, 2], ['P2', 2, 4], ['P3', 4, 5], ['P2', 5, 7], ['P4', 7, 11], ['P1', 11, 16]]"
  :show="[0, 1, 2, 3, 4, 5, 6]"
  :state="{ label: 'Remaining (ms)', rows: ['P1', 'P2', 'P3', 'P4'], cols: [
    { t: 0, vals: [7, '', '', ''], pick: 0 },
    { t: 2, vals: [5, 4, '', ''], pick: 1 },
    { t: 4, vals: [5, 2, 1, ''], pick: 2 },
    { t: 5, vals: [5, 2, 'done', 4], pick: 1 },
    { t: 7, vals: [5, 'done', 'done', 4], pick: 3 },
    { t: 11, vals: [5, 'done', 'done', 'done'], pick: 0 },
  ] }"
  :captions="[
    '有新 process 到達或目前的 process 結束時，比較剩餘時間，選最短的執行。',
    't = 0 只有 P1 到達，P1 開始執行。',
    't = 2 P2 到達，P2 的 4 比 P1 剩下的 5 短，P2 搶走 CPU，多一次 context switch。',
    't = 4 P3 到達，P3 的 1 最短，P3 搶走 CPU。',
    't = 5 P3 完成，P4 同時到達，P2 剩下的 2 最短。',
    't = 7 P2 完成，P4 的 4 比 P1 的 5 短。',
    't = 11 P4 完成，只剩 P1，執行剩下的 5 ms。若短 process 不斷到達，P1 可能 starvation。',
  ]"
/>

---
layout: quiz
chapter: Ch 2 · Scheduling Algorithms
question: Q2．Preemptive SJF 只在哪些時間點重新選擇 process？
clicks: 1
answer: 1
options:
  - 每 1 ms 檢查一次
  - 有新 process 到達，或目前的 process 結束時
  - 只有目前的 process 結束時
  - 只有新 process 到達時
---

剩餘時間只會在這兩種時間點改變比較結果，所以只需在這些時間點重新比較，把每個時間點的 ready queue 寫下來就不會漏。

---
layout: textbook
chapter: Ch 2 · Scheduling Algorithms
clicks: 2
---

# 預測下一個 CPU Burst

<p class="formula">τ<sub>n+1</sub> = α t<sub>n</sub> + (1 − α) τ<sub>n</sub></p>

<RevealTable
  :head="['符號', '意義']"
  :rows="[
    ['t<sub>n</sub>', '第 n 個 burst 實際量到的長度'],
    ['τ<sub>n</sub>', '先前對第 n 個 burst 的預測，代表過去的歷史'],
  ]"
/>

::note::

<Note :notes="['SJF 無法事先知道下一個 burst 有多長，只能用過去量到的長度預測。', '', 'α 介於 0 到 1，通常取 1/2，越舊的 burst 權重越小。']" />

---
layout: textbook
chapter: Ch 2 · Scheduling Algorithms
clicks: 3
---

# Exponential Average：α = 1/2、τ<sub>0</sub> = 10 ms

<RevealTable
  :groups="[1, 1, 5]"
  :start="-1"
  :head="['n', '實際 t<sub>n</sub> (ms)', '預測 τ<sub>n</sub> (ms)', '計算']"
  :rows="[
    ['0', '6', '10', '初始值'],
    ['1', '4', '8', '0.5 × 6 + 0.5 × 10'],
    ['2', '6', '6', '0.5 × 4 + 0.5 × 8'],
    ['3', '4', '6', '0.5 × 6 + 0.5 × 6'],
    ['4', '13', '5', '0.5 × 4 + 0.5 × 6'],
    ['5', '13', '9', '0.5 × 13 + 0.5 × 5'],
    ['6', '13', '11', '0.5 × 13 + 0.5 × 9'],
  ]"
/>

---
layout: focus
chapter: Ch 2 · Scheduling Algorithms
clicks: 2
items:
  - label: 做法
    title: Priority Scheduling
    text: 每個 process 有一個 priority number，CPU 分給 priority 最高的 process，可以是 preemptive 或 non-preemptive。SJF 就是以預測 burst 長度當 priority。
  - label: 問題
    title: Starvation
    text: 低 priority 的 process 可能永遠輪不到。1973 年 IBM 7094 關機時，發現一個 1967 年送出的 process 從未執行。
  - label: 解法
    title: Aging
    text: 隨著等待時間增加，逐漸提高 process 的 priority，例如每 15 分鐘加 1。
---

# Priority Scheduling

---
layout: definition
chapter: Ch 2 · Scheduling Algorithms
term: Round-Robin
kind: RR
clicks: 1
---

每個 process 一次最多使用一個 time quantum (通常 10 到 100 ms)，用完就被搶走，排到 ready queue 的尾端。

::example::

像輪流發言：每人最多講 1 分鐘，沒講完就排回隊伍後面。

---
layout: textbook
chapter: Ch 2 · Scheduling Algorithms
clicks: 4
---

# Round-Robin：Time Quantum 20 ms

<MotionCanvas src="motion/index.html" scene="rr" :steps="4" />

::note::

<Note :notes="['四個 process 都在 0 ms 到達，依 FIFO 順序排在 ready queue，卡片上的數字是剩餘的 burst (ms)。', '第一輪由 ready queue 最前面的 process 依序執行，每人最多 20 ms，沒做完就回到尾端；P2 只需 17 ms，提早結束。', '第二輪 P1、P3 再各用 20 ms，P4 剩 4 ms 用完結束。', 'P1 剩 13 ms，在 134 ms 結束。', 'P3 再跑一個 quantum 到 154 ms，再用剩下的 8 ms，162 ms 全部完成。Waiting time：P1 81、P2 20、P3 94、P4 97 ms，平均 73 ms。']" />

---
layout: compare
chapter: Ch 2 · Scheduling Algorithms
corner: Time quantum
left: 很大
right: 很小
reveal: true
clicks: 2
rows:
  - [行為, 每個 process 一次就做完，等同 FCFS, 頻繁切換，每個 process 都很快得到回應]
  - [代價, 短的 process 要等長的做完, 切換 process 的次數變多，存取與載入狀態的 overhead 增加]
---

# Time Quantum 的大小

---
layout: definition
chapter: Ch 2 · Scheduling Algorithms
term: Multilevel Queue
kind: TERM
clicks: 1
---

把 ready queue 分成多個獨立的 queue，例如 foreground (interactive)與 background (batch)，每個 queue 有自己的 scheduling algorithm。

::example::

Queue 之間用 fixed priority (高的空了才輪到低的，可能 starvation)，或按比例分 CPU 時間，例如 80 % 與 20 %。

---
layout: textbook
chapter: Ch 2 · Scheduling Algorithms
clicks: 3
---

# Multilevel Feedback Queue

<RevealTable
  :head="['Queue', 'Algorithm', '沒做完時']"
  :rows="[
    ['Q0', 'FCFS，quantum 8 ms', '降到 Q1'],
    ['Q1', 'FCFS，quantum 16 ms', '降到 Q2'],
    ['Q2', 'FCFS', '留在 Q2'],
  ]"
/>

::note::

<Note :notes="['新的 job 一律進入 Q0。', '短 burst 的 I/O-bound process 在 Q0 就做完，維持高 priority。', '用完 quantum 仍沒做完的 CPU-bound process 逐漸往下沉。', 'Qi 只有在 Q0 到 Qi−1 都空時才執行；process 可以在 queue 之間移動，因此可以實作 aging。']" />

---
layout: reference
chapter: Ch 2 · Scheduling Algorithms
clicks: 1
---

# 定義 Multilevel Feedback Queue 的參數

<RevealTable
  :groups="[4]"
  :hl="false"
  :head="['參數', '範例']"
  :rows="[
    ['Queue 的數量', '3 個'],
    ['每個 queue 的 algorithm', 'Q0、Q1 為 RR，Q2 為 FCFS'],
    ['何時升級', '等太久時提高一層 (aging)'],
    ['何時降級', '用完 quantum 仍沒做完'],
  ]"
/>

---
layout: reference
chapter: Ch 2 · Scheduling Algorithms
clicks: 4
---

# Evaluation Methods

<RevealTable
  :head="['方法', '做法', '特性']"
  :rows="[
    ['Deterministic modeling', '以固定的 workload 計算每個演算法的表現', '結果無法推廣'],
    ['Queueing model', '數學分析', '需要假設分布'],
    ['Simulation', '以亂數或 trace 產生 workload', '成本較高'],
    ['Implementation', '實際實作在系統中', '唯一完全準確的方式'],
  ]"
/>

---
layout: quiz
chapter: Ch 2 · Scheduling Algorithms
question: Q3．RR 的 time quantum 設得非常大時，行為等同哪個演算法？
clicks: 1
answer: 0
options:
  - FCFS
  - SJF
  - Priority
  - Multilevel Queue
---

Quantum 比任何 burst 都長時，每個 process 一次就能做完，順序就是 ready queue 的到達順序。
