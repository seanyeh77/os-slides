---
layout: section
number: 1
chapter: Ch 1 · Basic Concepts
---

# Basic Concepts

- **1.1** CPU Burst 與 I/O Burst
- **1.2** Scheduling 的時機
- **1.3** Scheduling Criteria

---
layout: statement
chapter: Ch 1 · Basic Concepts
---

# Process 等待時，把 CPU 交給另一個 process

Multiprogramming 讓多個 process 同時放在記憶體中，CPU 隨時都有工作可做。

---
layout: definition
chapter: Ch 1 · Basic Concepts
term: CPU Burst
kind: TERM
clicks: 1
---

Process 連續使用 CPU 計算的一段時間。相對地，等待 I/O 完成的一段時間稱為 I/O burst。

::example::

讀一個檔案再統計字數：統計字數是 CPU burst，等待磁碟讀出資料是 I/O burst。

---
layout: figure
chapter: Ch 1 · Basic Concepts
clicks: 3
takeaway: CPU burst 與 I/O burst 交替出現；實測 burst 多為短的，長度近似指數或 hyperexponential 分布。
---

# CPU-I/O Burst Cycle

<Gantt
  :segs="[['CPU', 0, 3], ['I/O', 3, 8], ['CPU', 8, 10], ['I/O', 10, 15], ['CPU', 15, 16]]"
  :show="[1, 2, 3, 5]"
  :colors="{ CPU: '#6eea9e', 'I/O': '#e7e7e7' }"
  :captions="[
    'Process 先使用 CPU 計算一段時間。',
    '發出 I/O request 後，I/O 完成前不需要 CPU；CPU 改給另一個 process，若沒有則閒置。',
    'I/O 完成後又回到 CPU 繼續計算。',
    '重複這個循環，直到 process 結束。',
  ]"
/>

---
layout: compare
chapter: Ch 1 · Basic Concepts
corner: 項目
left: I/O-bound
right: CPU-bound
reveal: true
clicks: 3
rows:
  - [CPU burst, 數量多、每次很短, 數量少、每次很長]
  - [大部分時間, 等待 I/O, 計算]
  - [例子, 文字編輯器、網頁伺服器, 影像轉檔、科學計算]
---

# 兩種 Process

---
layout: definition
chapter: Ch 1 · Basic Concepts
term: CPU Scheduler
kind: TERM
clicks: 1
---

從 ready queue 中挑選一個 process，把 CPU 分配給它，又稱 short-term scheduler。

::example::

Ready queue 中有 P1、P2、P3 在等 CPU，scheduler 決定接下來由誰執行。

---
layout: figure
chapter: Ch 1 · Basic Concepts
clicks: 4
takeaway: 只在 running 轉 waiting 與 process 結束時排程為 non-preemptive；轉回 ready 時也排程則為 preemptive。
---

# Scheduling 的四個時機

<DgStates :steps="5"
  :captions="[
    'P1 正在 running，其他 process 在 ready 等待。Scheduler 負責 ready 到 running 的選擇，有四個時機會執行。',
    '時機 1：Running 轉為 waiting，例如 P1 要等 I/O。CPU 空出來，必須選下一個。',
    '時機 2：Running 轉為 ready。接手的 P2 用完系統每次分給它的 CPU 時間，timer interrupt 把它換下來。',
    '時機 3：Waiting 轉為 ready，例如 P1 的 I/O 完成。CPU 可能還有人在用，要不要換成 P1 由 scheduler 決定。',
    '時機 4：Process 結束，例如 P2 再次拿到 CPU 並做完。CPU 空出來，必須選下一個。',
  ]"
  :lines="{ 'I/O wait': [2, 0], interrupt: [3, 2], 'I/O done': [4, 1], exit: [5, 2] }"
  :marks="[
    { t: 'P1', at: { 1: 'running', 2: { 1: 'waiting' } }, until: 2 },
    { t: 'P2', at: { 3: { 1: 'running', 3: 'ready' } }, until: 3 },
    { t: 'P1', at: { 4: { 0: 'waiting', 2: 'ready' } }, until: 4 },
    { t: 'P2', at: { 5: { 1: 'running', 3: 'terminated' } } },
  ]"
/>

---
layout: compare
chapter: Ch 1 · Basic Concepts
corner: 項目
left: Non-preemptive
right: Preemptive
reveal: true
clicks: 3
rows:
  - [何時換 process, 只在 process 進入 waiting 或結束時, 進入 waiting、結束、發生 interrupt 或 I/O 完成時都可以換]
  - [CPU 被拿走, 不會，process 自己結束或進入 waiting, 可以在 burst 中途被拿走]
  - [例子, Windows 3.x, Windows 95 之後、Mac OS X]
---

# Non-preemptive 與 Preemptive

---
layout: focus
chapter: Ch 1 · Basic Concepts
clicks: 1
items:
  - label: 問題 1
    title: Shared Data 不一致
    text: Process 修改 shared data 到一半被搶走，另一個 process 讀到改了一半的資料，因此需要 process synchronization。
  - label: 問題 2
    title: Kernel 的設計
    text: Kernel 修改 I/O queue 等資料結構到一半被搶走，新的 process 又要使用同一個結構。UNIX 等 system call 完成或 I/O block 後才切換。
---

# Preemptive Scheduling 的問題

---
layout: definition
chapter: Ch 1 · Basic Concepts
term: Dispatcher
kind: TERM
clicks: 1
---

把 CPU 交給 scheduler 選中的 process：先做 context switch，把舊 process 的 register 等執行狀態存起來、載入新 process 的狀態，再切換到 user mode，跳到該程式應繼續執行的位置。

::example::

Dispatch latency 是停掉一個 process、啟動另一個 process 所花的時間，不含 scheduler 選擇 process 的時間。

---
layout: reference
chapter: Ch 1 · Basic Concepts
clicks: 5
---

# Scheduling Criteria

<RevealTable
  :head="['指標', '定義', '目標']"
  :rows="[
    ['CPU utilization', 'CPU 忙碌的比例，實際系統約 40 % 到 90 %', '越高越好'],
    ['Throughput', '每單位時間完成的 process 數', '越高越好'],
    ['Turnaround time', '從送出到完成的時間', '越短越好'],
    ['Waiting time', '在 ready queue 中等待的總時間', '越短越好'],
    ['Response time', '從送出到第一次回應的時間', '越短越好'],
  ]"
/>

---
layout: textbook
chapter: Ch 1 · Basic Concepts
clicks: 3
---

# 三種時間的計算方式

<RevealTable
  :head="['時間', '計算方式']"
  :rows="[
    ['Turnaround time', 'completion time − arrival time'],
    ['Waiting time', 'turnaround time − burst time'],
    ['Response time', '第一次拿到 CPU 的時間 − arrival time'],
  ]"
/>

::note::

<Note :notes="['', 'Process 從到達到完成經過的時間。', '扣掉真正在用 CPU 的時間，剩下的就是在 ready queue 等待的時間。', '只看第一次拿到 CPU 之前等了多久。']" />

---
layout: quiz
chapter: Ch 1 · Basic Concepts
question: Q1．哪一個時機只有 preemptive scheduler 才會換 process？
clicks: 1
answer: 2
options:
  - Running 的 process 發出 I/O request
  - Running 的 process 執行結束
  - Waiting 的 process 的 I/O 完成
  - 以上皆是
---

Waiting 的 process 的 I/O 完成時，目前 running 的 process 仍可以繼續執行，只有 preemptive scheduler 會在這時讓剛回到 ready 的 process 搶走 CPU。
