---
layout: section
number: 3
chapter: Ch 3 · Deadlock Avoidance
---

# Deadlock Avoidance

- **3.1** Resource-Allocation Graph Algorithm
- **3.2** Safe State
- **3.3** Banker's Algorithm

---
layout: compare
chapter: Ch 3 · Deadlock Avoidance
corner: 每種資源
left: 只有 1 個 instance
right: 有多個 instance
reveal: true
clicks: 2
rows:
  - [演算法, Resource-allocation graph algorithm, Banker's algorithm]
  - [依據, Cycle detection, Safe sequence detection]
---

# 兩種 Avoidance 演算法

---
layout: textbook
chapter: Ch 3 · Deadlock Avoidance
clicks: 4
---

# Resource-Allocation Graph Algorithm

<MotionCanvas src="motion/index.html" scene="ragAvoid" :steps="4" />

::note::

<Note :notes="['每種資源只有 1 個 instance。P1 與 P2 事先宣告將來可能使用 R1 與 R2，以虛線的 claim edge 表示。', 'P1 要求 R1：claim edge 轉成 request edge。假設轉成 assignment edge 後沒有 cycle，因此分配。', 'P2 要求 R1：R1 已分配給 P1，P2 等待。', 'P2 要求 R2：R2 雖然空閒，但轉成 assignment edge 後，連同虛線形成 cycle P1、R2、P2、R1、P1，因此拒絕。', 'P2 繼續等待，R2 保持空閒。P1 之後取得 R2 並完成，釋放 R1 後 P2 即可繼續。檢查 cycle 需要 O(n²)。']" />

---
layout: textbook
chapter: Ch 3 · Deadlock Avoidance
clicks: 5
---

# Safe State：12 台 Tape Drive

<MotionCanvas src="motion/index.html" scene="safeState" :steps="5" />

::note::

<Note :notes="['空格是 process 將來最多還會要求的數量。Safe state 表示存在一個順序，能依序滿足每個 process 的最大需求。', 'P1 還需 2 台，空閒 3 台足夠。完成後歸還 4 台，空閒 5 台。', 'P0 還需 5 台，空閒 5 台足夠。完成後空閒 10 台。', 'P2 還需 7 台，空閒 10 台足夠。safe sequence 為 P1、P0、P2，因此是 safe state，一定沒有 deadlock。', '反例：若先多分配 1 台給 P2，空閒只剩 2 台。', 'P1 完成後空閒 4 台，P0 需 5 台、P2 需 6 台皆不足，找不到 safe sequence，是 unsafe state，只是可能 deadlock。Avoidance 因此拒絕這次分配。']" />

---
layout: reference
chapter: Ch 3 · Deadlock Avoidance
clicks: 2
---

# Banker's Algorithm 的資料

<RevealTable
  :groups="[3, 1]"
  :head="['名稱', '意義']"
  :rows="[
    ['Available', '每種資源目前可用的數量'],
    ['Max', '每個 process 對每種資源的最大需求'],
    ['Allocation', '每個 process 目前持有的數量'],
    ['Need', 'Max − Allocation，還可能再要的數量'],
  ]"
/>

X 小於等於 Y 表示每一個分量都滿足，例如 (1, 2, 2) 小於等於 (3, 3, 2)。

---
layout: focus
chapter: Ch 3 · Deadlock Avoidance
clicks: 3
items:
  - label: Step 1
    title: 假設要到最大需求
    text: Work 從 Available 開始，每個 process 都還需要 Need。
  - label: Step 2
    title: 找能完成的 Process
    text: 找一個 Need 小於等於 Work 的 process。
  - label: Step 3
    title: 歸還資源
    text: 假設它執行完成，把它的 Allocation 加回 Work。
  - label: Step 4
    title: 重複
    text: 全部完成就是 safe，找不到能完成的 process 就是 unsafe。
---

# Safety Algorithm

---
layout: reference
chapter: Ch 3 · Deadlock Avoidance
clicks: 2
---

# 範例：Total A 10、B 5、C 7，Available (3, 3, 2)

<RevealTable
  :groups="[1, 4]"
  :head="['Process', 'Max (A B C)', 'Allocation (A B C)', 'Need (A B C)']"
  :rows="[
    ['P0', '7 5 3', '0 1 0', '7 4 3'],
    ['P1', '3 2 2', '2 0 0', '1 2 2'],
    ['P2', '9 0 2', '3 0 2', '6 0 0'],
    ['P3', '2 2 2', '2 1 1', '0 1 1'],
    ['P4', '4 3 3', '0 0 2', '4 3 1'],
  ]"
  :keep="3"
/>

---
layout: textbook
chapter: Ch 3 · Deadlock Avoidance
clicks: 6
---

# 執行 Safety Algorithm

<MotionCanvas src="motion/index.html" scene="banker" :steps="6" />

::note::

<Note :notes="['Work 從 Available (3, 3, 2) 開始，每一輪找一個 Need ≤ Work 的 process，有多個符合時任選一個。', 'P1：(1, 2, 2) ≤ (3, 3, 2)，歸還 (2, 0, 0)，Work 為 (5, 3, 2)。', 'P3：(0, 1, 1) ≤ (5, 3, 2)，歸還 (2, 1, 1)，Work 為 (7, 4, 3)。', 'P4：(4, 3, 1) ≤ (7, 4, 3)，歸還 (0, 0, 2)，Work 為 (7, 4, 5)。', 'P2：(6, 0, 0) ≤ (7, 4, 5)，歸還 (3, 0, 2)，Work 為 (10, 4, 7)。', 'P0：(7, 4, 3) ≤ (10, 4, 7)，歸還 (0, 1, 0)，Work 為 (10, 5, 7)。', '全部完成，safe sequence 為 P1、P3、P4、P2、P0，系統是 safe state。']" />
---
layout: focus
chapter: Ch 3 · Deadlock Avoidance
clicks: 3
items:
  - label: 定義
    title: Request
    text: Process 這一次要求的各種資源數量。<br>P1 要求 (1, 0, 2)：資源 A 1 個、B 0 個、C 2 個。
  - label: 檢查 1
    title: Request ≤ Need
    text: 超過宣告的最大需求就是錯誤。
  - label: 檢查 2
    title: Request ≤ Available
    text: 資源不夠，process 必須等待。
  - label: 檢查 3
    title: 假裝分配再檢查
    text: Available 減去 Request、Allocation 加上、Need 減去，再執行 safety algorithm，safe 才真的分配，否則還原並等待。
---

# Resource-Request Algorithm

---
layout: textbook
chapter: Ch 3 · Deadlock Avoidance
clicks: 3
---

# Available (3, 3, 2) 時 P1 要求 (1, 0, 2)

<table class="rt given">
  <thead><tr><th>Process</th><th class="num">P0</th><th class="num">P1</th><th class="num">P2</th><th class="num">P3</th><th class="num">P4</th></tr></thead>
  <tbody>
    <tr><td>Allocation (A B C)</td><td class="num">0 1 0</td><td class="num"><span class="mv-stack"><span v-click.hide="3">2 0 0</span><span v-click="3" style="color: var(--accent-text)">3 0 2</span></span></td><td class="num">3 0 2</td><td class="num">2 1 1</td><td class="num">0 0 2</td></tr>
    <tr><td>Need (A B C)</td><td class="num">7 4 3</td><td class="num"><span class="mv-stack"><span v-click.hide="3">1 2 2</span><span v-click="3" style="color: var(--accent-text)">0 2 0</span></span></td><td class="num">6 0 0</td><td class="num">0 1 1</td><td class="num">4 3 1</td></tr>
  </tbody>
</table>

<RevealTable
  style="margin-left: 0"
  :head="['步驟', '結果']"
  :rows="[
    ['Request ≤ Need', '(1, 0, 2) ≤ P1 的 Need (1, 2, 2)，成立'],
    ['Request ≤ Available', '(1, 0, 2) ≤ (3, 3, 2)，成立'],
    ['假裝分配', 'Available (3, 3, 2) − (1, 0, 2) = (2, 3, 0)'],
  ]"
/>

::note::

<Note :notes="['P1 要求 A 1 個、B 0 個、C 2 個，目前 Available (3, 3, 2)。', '', '', 'P1 的 Allocation 加上 (1, 0, 2)，Need 減去 (1, 0, 2)，表中標色的兩格。接著檢查這個狀態是否 safe。']" />

---
layout: figure
chapter: Ch 3 · Deadlock Avoidance
clicks: 5
---

# 假裝分配後執行 Safety Algorithm：Work 從 (2, 3, 0) 開始

<RevealTable
  :keep="3"
  :head="['Process', 'Allocation (A B C)', 'Need (A B C)', 'Need ≤ Work', 'Work 加上 Allocation']"
  :rows="[
    ['P1', '3 0 2', '0 2 0', '(0, 2, 0) ≤ (2, 3, 0)', '(5, 3, 2)'],
    ['P3', '2 1 1', '0 1 1', '(0, 1, 1) ≤ (5, 3, 2)', '(7, 4, 3)'],
    ['P4', '0 0 2', '4 3 1', '(4, 3, 1) ≤ (7, 4, 3)', '(7, 4, 5)'],
    ['P0', '0 1 0', '7 4 3', '(7, 4, 3) ≤ (7, 4, 5)', '(7, 5, 5)'],
    ['P2', '3 0 2', '6 0 0', '(6, 0, 0) ≤ (7, 5, 5)', '(10, 5, 7)'],
  ]"
/>

<div v-click="5" class="fig-take">全部完成，safe sequence P1、P3、P4、P0、P2：可以立即分配給 P1。</div>

---
layout: quiz
chapter: Ch 3 · Deadlock Avoidance
question: Q3．Available 為 (3, 3, 2) 時，P4 要求 (3, 3, 0)，能立即分配嗎？
clicks: 1
answer: 2
options:
  - 可以，Request 小於 Need 也小於 Available
  - 不行，Request 超過 Need
  - 不行，分配後 Available (0, 0, 2) 無人能完成
  - 不行，Request 超過 Available
---

P4 的 Need 為 (4, 3, 1)、Available 為 (3, 3, 2)，雖然前兩項檢查都符合，但假裝分配後 Available 剩 (0, 0, 2)，P0 到 P4 的 Need 都不小於等於它，會進入 unsafe state，所以 P4 必須等待。

::given::

<table class="rt">
  <thead><tr><th>Process</th><th class="num">P0</th><th class="num">P1</th><th class="num">P2</th><th class="num">P3</th><th class="num">P4</th></tr></thead>
  <tbody>
    <tr><td>Allocation (A B C)</td><td class="num">0 1 0</td><td class="num">2 0 0</td><td class="num">3 0 2</td><td class="num">2 1 1</td><td class="num">0 0 2</td></tr>
    <tr><td>Need (A B C)</td><td class="num">7 4 3</td><td class="num">1 2 2</td><td class="num">6 0 0</td><td class="num">0 1 1</td><td class="num">4 3 1</td></tr>
  </tbody>
</table>

---
layout: compare
chapter: Ch 3 · Deadlock Avoidance
left: Resource-allocation graph algorithm
right: Banker's algorithm
reveal: true
clicks: 4
rows:
  - [適用, 每種資源只有 1 個 instance, 有多個 instance]
  - [事先要知道, Claim edge：將來可能要求哪些資源, Max：每種資源最多要幾個]
  - [怎麼檢查, 改成 assignment edge 後沒有 cycle, 假裝分配後找得到 safe sequence]
  - [相同, 分配後仍是 safe state 才分配，否則 process 等待]
---

# 小結：兩種 Avoidance 演算法的異同
