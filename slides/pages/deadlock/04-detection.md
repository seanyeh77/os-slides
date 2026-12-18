---
layout: section
number: 4
chapter: Ch 4 · Detection and Recovery
---

# Detection and Recovery

- **4.1** Wait-for Graph
- **4.2** Multiple Instances
- **4.3** Recovery

---
layout: definition
chapter: Ch 4 · Detection and Recovery
term: Wait-for Graph
kind: single instance
clicks: 1
---

每種資源只有 1 個 instance 時，把 Pi 指向 Rq、Rq 指向 Pj 合併成 Pi 指向 Pj，表示 Pi 在等 Pj。Wait-for graph 有 cycle 就有 deadlock。

::example::

P1 等 R1，而 R1 在 P2 手上，就畫成 P1 指向 P2。

---
layout: statement
chapter: Ch 4 · Detection and Recovery
---

# Multiple Instances：以 Request 取代 Need

執行 safety algorithm，最後無法完成的 process 就是 deadlock 的成員。

---
layout: textbook
chapter: Ch 4 · Detection and Recovery
clicks: 5
---

# 範例：Total A 7、B 2、C 6，Available (0, 0, 0)

<RevealTable
  :keep="3"
  :head="['Process', 'Allocation (A B C)', 'Request (A B C)', 'Request ≤ Work', '完成後 Work (A B C)']"
  :rows="[
    ['P0', '0 1 0', '0 0 0', '0 0 0 ≤ 0 0 0', '0 1 0'],
    ['P2', '3 0 3', '0 0 0', '0 0 0 ≤ 0 1 0', '3 1 3'],
    ['P3', '2 1 1', '1 0 0', '1 0 0 ≤ 3 1 3', '5 2 4'],
    ['P1', '2 0 0', '2 0 2', '2 0 2 ≤ 5 2 4', '7 2 4'],
    ['P4', '0 0 2', '0 0 2', '0 0 2 ≤ 7 2 4', '7 2 6'],
  ]"
/>

::note::

<Note :notes="['列依完成順序排列。Work 從 Available (0, 0, 0) 開始，找 Request ≤ Work 的 process。', 'P0 不需要資源，完成後歸還 (0, 1, 0)。', 'P2 完成，歸還 (3, 0, 3)。', 'P3 完成，歸還 (2, 1, 1)。', 'P1 完成，歸還 (2, 0, 0)。', '全部可以完成，沒有 deadlock。']" />

---
layout: textbook
chapter: Ch 4 · Detection and Recovery
clicks: 2
---

# Available (0, 0, 0) 時 P2 再要求 (0, 0, 1)

<RevealTable
  :groups="[1, 4]"
  :keep="3"
  :head="['Process', 'Allocation (A B C)', 'Request (A B C)', '結果']"
  :rows="[
    ['P0', '0 1 0', '0 0 0', '可以完成，Work 變為 (0, 1, 0)'],
    ['P1', '2 0 0', '2 0 2', '不小於等於 (0, 1, 0)，無法完成'],
    ['P2', '3 0 3', '0 0 1', '不小於等於 (0, 1, 0)，無法完成'],
    ['P3', '2 1 1', '1 0 0', '不小於等於 (0, 1, 0)，無法完成'],
    ['P4', '0 0 2', '0 0 2', '不小於等於 (0, 1, 0)，無法完成'],
  ]"
/>

::note::

<Note :notes="['P2 的 Request 由 (0, 0, 0) 變為 (0, 0, 1)，其餘不變。', '', 'P0 完成後 Work 只有 (0, 1, 0)，其他 process 都無法完成：P1、P2、P3、P4 deadlock。']" />

---
layout: compare
chapter: Ch 4 · Detection and Recovery
corner: 項目
left: Process termination
right: Resource preemption
reveal: true
clicks: 2
rows:
  - [做法, 終止所有 deadlock 的 process，或一次終止一個直到 cycle 消失, 從某些 process 搶走資源交給其他 process]
  - [要決定的事, 先終止哪一個, 選哪個 victim、rollback 多少、同一個 process 會不會一直被選中而 starvation]
---

# Deadlock Recovery

---
layout: quiz
chapter: Ch 4 · Detection and Recovery
question: Q4．Detection algorithm 用哪個量取代 safety algorithm 的 Need？
clicks: 1
answer: 1
options:
  - Max
  - Request
  - Allocation
  - Available
---

Detection 只看 process 目前正在要求的量，只要把 Max 定義為 Request 加上 Allocation，Need 就等於 Request，所以可以重用 safety algorithm。

---
layout: reference
chapter: Ch 4 · Detection and Recovery
clicks: 3
---

# 小結：Prevention、Avoidance、Detection 的異同

<RevealTable
  :head="['方式', '何時處理', '方法', '結果']"
  :rows="[
    ['Prevention', '事先限制要求方式', '破壞一個必要條件', '不會發生 deadlock'],
    ['Avoidance', '每次要求資源時檢查', 'Graph algorithm，或 safety algorithm 比 Need', '不 safe 就讓 process 等待'],
    ['Detection', '允許發生，事後偵測', 'Wait-for graph，或 safety algorithm 比 Request', '找到後終止 process 或搶走資源'],
  ]"
/>

---
layout: bento
chapter: Summary
---

# 重點整理

<Tile label="四個條件" value="同時成立" variant="hero">
Mutual exclusion、hold and wait、no preemption、circular wait。
</Tile>
<Tile label="Graph" value="Cycle">
單一 instance 一定 deadlock，多個 instance 可能。
</Tile>
<Tile label="Prevention" value="破壞條件">
例如資源編號、依遞增順序要求。
</Tile>
<Tile label="Avoidance" value="Banker">
假裝分配後仍 safe 才分配。
</Tile>
<Tile label="Detection" value="Request">
以 Request 取代 Need 執行 safety algorithm。
</Tile>

---
layout: end
chapter: End
next: File System Interface
nextNumber: 10
---

# Deadlocks

- 四個必要條件與 resource-allocation graph
- Prevention、avoidance 與 banker's algorithm
- Detection、wait-for graph 與 recovery
