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
clicks: 10
---

# 處理 Page Fault 的步驟

<PageFault
  :captions="[
    'data.txt 有 4 個 page，對應到 load 的位址 0x10000000 到 0x10003fff，內容還在磁碟上。',
    'load 依序讀取三個位址，顯示內容與 page fault 次數。',
    'Page 0x10002 的 valid bit 為 0，硬體無法完成這個 load 指令，trap 到 OS。',
    'OS 查詢 process 可以使用的位址範圍。位址在範圍內而且允許讀取，表示 page 只是不在記憶體中。',
    'OS 取得一個空的 frame。沒有空的 frame 時，要先執行 page replacement。',
    '把 page 2 從磁碟讀進 frame f。讀取期間 process 等待，CPU 可以執行其他 process。',
    'OS 把 frame number 寫進 page table，再把 valid bit 改成 1。',
    '重新執行引發 page fault 的同一個 load 指令，這次 valid bit 為 1，讀到 C。',
    'Major 表示需要從磁碟讀取。第二次讀取同一個位址時，page 已經在記憶體中，沒有 page fault。',
    'Page 0x10005 的 valid bit 也是 0，但是 0x10005010 不在任何範圍內，這次參照不合法。',
    'OS 終止 load，不會讀取磁碟。範圍不符或 access 不允許時，結果都是 Segmentation fault。',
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

# 每 399,990 次存取最多 1 次 Page Fault

要讓效能下降 10% 以內，EAT 要小於 220 ns，p 必須小於 0.0000025。程式有 locality，一次 page fault 帶進 4 KB，實際上不常發生。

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
