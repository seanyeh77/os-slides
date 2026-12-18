---
layout: section
number: 1
chapter: Ch 1 · Deadlock Characterization
---

# Deadlock Characterization

- **1.1** System Model
- **1.2** Necessary Conditions
- **1.3** Resource-Allocation Graph

---
layout: definition
chapter: Ch 1 · Deadlock Characterization
term: Deadlock
kind: TERM
clicks: 1
---

一組被 block 的 process，每個都持有某些資源，並等待集合中另一個 process 持有的資源。

::example::

P1 持有 semaphore B、等待 A；P2 持有 A、等待 B。兩者都無法繼續，也都不會釋放手上的資源。

---
layout: definition
chapter: Ch 1 · Deadlock Characterization
term: Resource Type
kind: TERM
clicks: 1
---

資源分成多種 type，例如 CPU、memory page、I/O device，每種 type 有若干個可以互相替代的 instance。Process 依 request、use、release 的順序使用資源。

::example::

一台電腦有 2 顆 CPU：resource type 是 CPU，有 2 個 instance。

---
layout: focus
chapter: Ch 1 · Deadlock Characterization
clicks: 3
items:
  - label: 條件 1
    title: Mutual Exclusion
    text: 一個資源同一時間只能給一個 process 使用。
  - label: 條件 2
    title: Hold and Wait
    text: Process 持有一些資源，同時在等待其他資源。
  - label: 條件 3
    title: No Preemption
    text: 資源只能由持有的 process 自願釋放，不能被搶走。
  - label: 條件 4
    title: Circular Wait
    text: P0 等 P1、P1 等 P2、直到 Pn 等 P0，形成一個循環。
---

# Deadlock 的四個必要條件

---
layout: statement
chapter: Ch 1 · Deadlock Characterization
---

# 四個條件必須同時成立，才可能發生 Deadlock

只要破壞其中一個條件，就一定不會發生 deadlock。

---
layout: reference
chapter: Ch 1 · Deadlock Characterization
clicks: 2
---

# Resource-Allocation Graph

<RevealTable
  :groups="[2, 2]"
  :head="['元素', '畫法', '意義']"
  :rows="[
    ['Process', '圓形', 'P1、P2、P3'],
    ['Resource type', '方形，裡面的點是 instance', 'R2 有 2 個點代表 2 個 instance'],
    ['Request edge', 'Pi 指向 Rj', 'Pi 正在等待 Rj'],
    ['Assignment edge', 'Rj 指向 Pi', 'Rj 的一個 instance 已分配給 Pi'],
  ]"
/>

---
layout: figure
chapter: Ch 1 · Deadlock Characterization
takeaway: R2 雖然有 2 個 instance，但持有者 P1 與 P2 也都在 cycle 上等待：deadlock。
clicks: 3
---

# 有 Cycle 且 Deadlock

<DgRag kind="dead" :captions="[
  '圓形指向方形是 request，點指向圓形是 assignment。先找出 cycle。',
  'P1 等待 R1，R1 在 P2 手上。',
  'P2 等待 R3，R3 在 P3 手上。',
  'P3 等待 R2，兩個 instance 在 P1 與 P2 手上。P1、P2、P3 都在等待，沒有人能釋放資源。',
]" />

---
layout: figure
chapter: Ch 1 · Deadlock Characterization
takeaway: P2 與 P4 不在 cycle 上，也不等待任何資源，做完就會釋放 R1 與 R2：沒有 deadlock。
clicks: 3
---

# 有 Cycle 但沒有 Deadlock

<DgRag kind="safe" :captions="[
  'R1 與 R2 各有 2 個 instance。先在圖上找出 cycle。',
  'P1 等 R1，其中一個在 P3 手上。P3 等 R2，其中一個在 P1 手上：這是 cycle。',
  'P4 不等待任何資源，做完後釋放 R2 的一個 instance。',
  '這個 instance 分給 P3，cycle 消失。P3 做完後釋放 R1，P1 也能繼續。',
]" />

---
layout: reference
chapter: Ch 1 · Deadlock Characterization
clicks: 3
---

# 從 Graph 判斷 Deadlock

<RevealTable
  :head="['情況', '結論']"
  :rows="[
    ['沒有 cycle', '一定沒有 deadlock'],
    ['有 cycle，每種資源只有 1 個 instance', '一定 deadlock'],
    ['有 cycle，某些資源有多個 instance', '可能 deadlock'],
  ]"
/>

---
layout: reference
chapter: Ch 1 · Deadlock Characterization
clicks: 4
---

# 處理 Deadlock 的方式

<RevealTable
  :head="['方式', '做法']"
  :rows="[
    ['Prevention', '確保四個必要條件中至少一個不成立'],
    ['Avoidance', '分配前動態檢查，不讓系統進入 unsafe state'],
    ['Detection 與 recovery', '允許進入 deadlock，偵測到之後再復原'],
    ['忽略', '假裝 deadlock 不會發生，包括 UNIX 在內的大多數系統採用'],
  ]"
/>

---
layout: quiz
chapter: Ch 1 · Deadlock Characterization
question: Q1．Graph 有 cycle，且某些資源有多個 instance，結論為何？
clicks: 1
answer: 2
options:
  - 一定 deadlock
  - 一定沒有 deadlock
  - 可能 deadlock，要再檢查
  - 無法使用 graph 判斷
---

多個 instance 時，cycle 外的 process 可能做完並釋放資源，打破等待，所以只是可能 deadlock。

---
layout: compare
chapter: Ch 1 · Deadlock Characterization
corner: 每種資源
left: 只有 1 個 instance
right: 有多個 instance
reveal: true
clicks: 4
rows:
  - [四個必要條件, 同時成立才可能 deadlock，少一個就不會]
  - [沒有 cycle, 一定沒有 deadlock]
  - [有 cycle, 一定 deadlock, 可能 deadlock，要再檢查]
  - [處理方式, Prevention 不讓條件成立、Avoidance 分配前檢查、Detection 事後偵測再復原]
---

# 小結：Deadlock 的條件與判斷
