---
layout: section
number: 4
chapter: Ch 4 · Frames and Thrashing
---

# Allocation of Frames 與 Thrashing

- **4.1** Frame 的分配
- **4.2** Thrashing
- **4.3** Working Set 與 Page-Fault Frequency

---
layout: definition
chapter: Ch 4 · Frames and Thrashing
term: Minimum Frames
kind: TERM
clicks: 1
---

每個 process 至少要有的 frame 數，由指令集決定：一個指令執行時碰到的 page 必須同時在記憶體中，否則永遠無法完成。

::example::

IBM System/370 的 MOVE 指令本身、目的 operand、來源 operand 都可能跨越 page 邊界，最多涉及 6 個 page。

---
layout: reference
chapter: Ch 4 · Frames and Thrashing
clicks: 3
---

# Frame 的分配方式

<RevealTable
  :head="['方式', '做法', '例子']"
  :rows="[
    ['Equal', '平均分配', '100 個 frame、5 個 process，每個 20 個'],
    ['Proportional', '依 process 大小分配', '62 個 frame，大小 10 與 127 個 page 的 process 分到約 4 與 57 個'],
    ['Priority', '依 priority 分配，page fault 時可以拿走 priority 較低的 process 的 frame', '前景程式優先'],
  ]"
/>

---
layout: compare
chapter: Ch 4 · Frames and Thrashing
corner: 項目
left: Local allocation
right: Global allocation
reveal: true
clicks: 2
rows:
  - [替換對象, 只從自己的 frame 中選, 從所有的 frame 中選，可以拿走其他 process 的]
  - [特性, 每個 process 的 frame 數固定, 系統效能較好，較常用]
---

# Local 與 Global Allocation

---
layout: definition
chapter: Ch 4 · Frames and Thrashing
term: Thrashing
kind: TERM
clicks: 1
---

Process 的 frame 不足以放下它正在使用的 page，造成非常頻繁的 paging，花在 paging 的時間比執行的時間還多。

::example::

Degree of multiprogramming 增加時 CPU utilization 先上升，超過某個點後急劇下降，下降的區域就是 thrashing。

---
layout: focus
chapter: Ch 4 · Frames and Thrashing
clicks: 5
items:
  - label: 1
    title: 等待 Paging
    text: Process 在 queue 中等 page fault 的 I/O。
  - label: 2
    title: CPU 變閒
    text: CPU utilization 變低。
  - label: 3
    title: 誤判
    text: 作業系統以為 CPU 太閒，提高 degree of multiprogramming。
  - label: 4
    title: 搶 Frame
    text: 新的 process 從舊的 process 拿走 frame。
  - label: 5
    title: 更多 Page Fault
    text: Page fault 與 I/O 變多。
  - label: 6
    title: 更閒
    text: CPU utilization 降得更低，回到第 2 步。
---

# Thrashing 的惡性循環

---
layout: definition
chapter: Ch 4 · Frames and Thrashing
term: Working Set
kind: TERM
clicks: 1
---

最近 Δ 次存取中用到的 page 集合，重複的只算一次，用來估計 process 目前的 locality。Working-set size（WSS）是集合中的 page 數，也就是它現在大約需要的 frame 數。

::example::

Δ = 10，最近 10 次存取為 2, 6, 1, 5, 7, 7, 7, 7, 5, 1，working set 為 1、2、5、6、7，WSS = 5。

---
layout: reference
chapter: Ch 4 · Frames and Thrashing
clicks: 2
---

# 用 Working Set 防止 Thrashing

<RevealTable
  :head="['情況', '意義', '作業系統的處理']"
  :rows="[
    ['D 遠小於 m', '記憶體還有剩', '放更多 process 進來'],
    ['D 大於 m', '放不下每個 process 的 locality', 'Suspend 一個 process，讓出它的 frame'],
  ]"
/>

D 是所有 process 的 WSS 總和，m 是實體記憶體的 frame 數。三個 process 的 WSS 為 20、30、40 個 page 時 D = 90：m = 100 放得下，m = 80 要 suspend 一個 process。

---
layout: compare
chapter: Ch 4 · Frames and Thrashing
corner: 項目
left: Working-set model
right: Page-fault frequency
reveal: true
clicks: 2
rows:
  - [做法, 計算每個 process 最近 Δ 次存取的 page, 為 page fault rate 設上下限，超過上限給更多 frame，低於下限拿走 frame]
  - [成本, 每次存取都要記錄，成本高, 只需要監控 page fault，較便宜]
---

# 兩種防止 Thrashing 的方法

---
layout: quiz
chapter: Ch 4 · Frames and Thrashing
question: Q3．WSS 為 20、30、40 個 page，記憶體只有 80 個 frame，該怎麼做？
clicks: 1
answer: 2
options:
  - 再放一個 process 進來
  - 不必處理
  - Suspend 一個 process
  - 減少 Δ
---

D = 20 + 30 + 40 = 90，大於 m = 80，放不下每個 process 的 locality，會發生 thrashing。作業系統要 suspend 一個 process，把它的 frame 讓給其他 process。
