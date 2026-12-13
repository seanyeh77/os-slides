---
layout: section
number: 1
chapter: Ch 1 · Demand Paging
---

# Demand Paging

- **1.1** Virtual Memory
- **1.2** Page Fault
- **1.3** Effective Access Time

---
layout: definition
chapter: Ch 1 · Demand Paging
term: Virtual Memory
kind: TERM
clicks: 1
---

把使用者的 logical memory 與 physical memory 分開，程式不必全部放在記憶體中就能執行，logical address space 可以遠大於實體記憶體。

::example::

處理罕見錯誤的程式碼、很少用到的功能、配置了卻沒用的 array，都不必放進記憶體。

---
layout: definition
chapter: Ch 1 · Demand Paging
term: Demand Paging
kind: TERM
clicks: 1
---

Page 只在被參照時才搬進記憶體，而不是整個 process 一次搬進來，需要的 I/O 與記憶體都較少。Process 啟動時一個 page 都不載入，稱為 pure demand paging。

::example::

Page table 的 valid-invalid bit 為 1 表示 page 在記憶體中，為 0 表示不在或不合法，一開始全部是 0。

---
layout: compare
chapter: Ch 1 · Demand Paging
corner: 項目
left: Swapper
right: Pager
reveal: true
clicks: 2
rows:
  - [搬移單位, 整個 process, 一個 page]
  - [搬出期間, Process 無法執行, 只要部分 page 在記憶體中就能執行]
---

# Swapper 與 Pager

---
layout: figure
chapter: Ch 1 · Demand Paging
clicks: 5
takeaway: 處理完 page fault 後，重新執行的是引發 page fault 的那個指令。
---

# 處理 Page Fault 的步驟

<Dg :w="1640" :h="440" :steps="6" label="Steps in handling a page fault"
  gloss="reference 為參照，trap 為交給作業系統，find page 為找到 page，bring in 為讀入，reset 為更新 page table，restart 為重新執行"
  :captions="[
    'Process 執行 load M，參照的 page table entry 為 invalid。',
    '硬體 trap 到作業系統，作業系統確認這次參照合法，只是 page 不在記憶體中。',
    '作業系統在 backing store 找到這個 page，並取得一個空的 frame。',
    '把 page 從磁碟讀進 free frame。',
    '更新 page table，把 valid-invalid bit 設為 1。',
    '重新執行 load M，這次參照成功。',
  ]"
  :boxes="[
    { x: 0, y: 40, w: 260, h: 90, c: 'svc', t: 'load M', hl: [1, 6] },
    { x: 380, y: 40, w: 300, h: 90, c: 'node', t: 'Page table', hl: [1, 5] },
    { x: 380, y: 330, w: 300, h: 90, c: 'node', t: 'Operating system', from: 2, hl: [2] },
    { x: 860, y: 0, w: 380, h: 300, c: 'outer', t: 'Memory', at: 'top', from: 3 },
    { x: 880, y: 170, w: 340, h: 90, c: 'plain', t: { 3: 'free frame', 4: 'page M' }, from: 3, hl: [4] },
    { x: 1340, y: 330, w: 300, h: 90, c: 'bar', t: 'Backing store', from: 3, hl: [3] },
  ]"
  :lines="[
    { p: [[260, 85], [376, 85]], hl: [1, 6] },
    { p: [[530, 130], [530, 326]], from: 2, hl: [2] },
    { p: [[680, 375], [1336, 375]], from: 3, hl: [3] },
    { p: [[1490, 330], [1490, 215], [1224, 215]], from: 4, hl: [4] },
    { p: [[620, 326], [620, 134]], from: 5, hl: [5] },
    { p: [[376, 375], [130, 375], [130, 134]], from: 6, hl: [6] },
  ]"
  :labels="[
    { x: 318, y: 70, t: 'reference', a: 'middle', size: 22 },
    { x: 516, y: 240, t: 'trap', a: 'end', from: 2, size: 22 },
    { x: 1000, y: 360, t: 'find page', a: 'middle', from: 3, size: 22 },
    { x: 1506, y: 280, t: 'bring in', a: 'start', from: 4, size: 22 },
    { x: 636, y: 240, t: 'reset', a: 'start', from: 5, size: 22 },
    { x: 146, y: 260, t: 'restart', a: 'start', from: 6, size: 22 },
  ]"
/>

---
layout: textbook
chapter: Ch 1 · Demand Paging
clicks: 3
---

# Effective Access Time

<div class="deflist">
  <div v-click="1"><b>符號</b><span>p 是 page fault rate，memory 是記憶體存取時間 200 ns，fault 是處理 page fault 的時間 8 ms。</span></div>
</div>

<div v-click="2" class="formula">

$\text{EAT} = (1 - p) \times \text{memory} + p \times \text{fault} = 200 + 7{,}999{,}800 \times p\ \text{ns}$

</div>

<div v-click="3" class="formula">

$p = 0.001 \Rightarrow \text{EAT} \approx 8{,}200\ \text{ns}$

</div>

::note::

<Note :notes="['', '', '', '每 1,000 次存取 1 次 page fault，比沒有 page fault 的 200 ns 慢了約 40 倍，時間幾乎都花在從磁碟讀入 page。']" />

---
layout: statement
chapter: Ch 1 · Demand Paging
---

# 效能下降 10% 以內，每 399,990 次存取只能有 1 次 Page Fault

EAT 要小於 220 ns，p 必須小於 0.0000025。程式有 locality，一次 page fault 帶進 4 KB，實際上不常發生。

---
layout: quiz
chapter: Ch 1 · Demand Paging
question: Q1．Page fault 處理完之後，process 從哪裡繼續執行？
clicks: 1
answer: 1
options:
  - 引發 page fault 的下一個指令
  - 重新執行引發 page fault 的指令
  - Process 的第一個指令
  - Interrupt handler 的最後一個指令
---

引發 page fault 的指令當初沒有執行完成，page 讀入後要重新執行它，這次參照才會成功。
