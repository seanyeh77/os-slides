---
layout: section
number: 1
chapter: Ch 1 · Thread Introduction
---

# Thread Introduction

- **1.1** Thread 的組成
- **1.2** Multithreading 的好處
- **1.3** Multicore Programming

---
layout: compare
chapter: Ch 1 · Thread Introduction
corner: 項目
left: 同一個 process 的 thread 共用
right: 每個 thread 獨有
reveal: true
clicks: 2
rows:
  - [程式與資料, Code section、data section, Stack]
  - [其他, 開啟的檔案、signal 等 OS resource, Thread ID、program counter、register set]
---

# Thread 的組成

---
layout: focus
chapter: Ch 1 · Thread Introduction
clicks: 2
items:
  - label: 例子 1
    title: Web Browser
    text: 一個 thread 顯示內容，另一個 thread 從網路接收資料。
  - label: 例子 2
    title: Web Server
    text: 每個 request 一個 thread，比每個 request 一個 process 快，因為程式碼與資源是共用的。
  - label: 例子 3
    title: RPC Server
    text: 每個 RPC request 進來時建立或喚醒一個 thread 處理。
---

# 為什麼需要 Thread

---
layout: reference
chapter: Ch 1 · Thread Introduction
clicks: 4
---

# Multithreading 的四個好處

<RevealTable
  :head="['好處', '說明']"
  :rows="[
    ['Responsiveness', '程式一部分被 block 時，其他部分仍能繼續執行'],
    ['Resource sharing', 'Thread 在同一個 address space 中工作，不需要額外的 IPC'],
    ['Multiprocessor', '多個 thread 可以在不同處理器上平行執行'],
    ['Economy', 'Solaris 中建立 process 約比建立 thread 慢 30 倍，context switch 約慢 5 倍'],
  ]"
/>

---
layout: reference
chapter: Ch 1 · Thread Introduction
clicks: 1
---

# 建立 Process 與 Thread 的時間

<RevealTable
  :groups="[4]"
  :hl="false"
  :head="['Platform', 'fork()（s）', 'pthread_create()（s）', 'Speedup（倍）']"
  :rows="[
    ['AMD 2.4 GHz Opteron', '17.6', '1.4', '15.6'],
    ['IBM 1.5 GHz POWER4', '104.5', '2.1', '49.8'],
    ['Intel 2.4 GHz Xeon', '54.9', '1.6', '34.3'],
    ['Intel 1.4 GHz Itanium2', '54.5', '2.0', '27.3'],
  ]"
  :keep="3"
  :num="[1, 2, 3]"
/>

建立同樣數量的 process 與 thread 所需的時間，資料來自原講義。

---
layout: statement
chapter: Ch 1 · Thread Introduction
---

# Thread 切換不必切換 Address Space

同一個 process 的 thread 共用 page table，只要換 register set 與 stack，TLB 也不必清空。

---
layout: reference
chapter: Ch 1 · Thread Introduction
clicks: 5
---

# Multicore Programming 的挑戰

<RevealTable
  :head="['挑戰', '說明']"
  :rows="[
    ['Dividing activities', '把程式切成可以同時執行的 task'],
    ['Balance', '把 task 平均分配到各個 core'],
    ['Data splitting', '把 task 處理的資料也切開'],
    ['Data dependency', 'Task 之間的資料相依時，必須同步存取'],
    ['Testing and debugging', '執行順序不固定，測試與除錯更困難'],
  ]"
/>

---
layout: compare
chapter: Ch 1 · Thread Introduction
corner: 項目
left: Concurrency
right: Parallelism
reveal: true
clicks: 2
rows:
  - [意義, 多個工作在同一段時間內都有進展, 多個工作在同一時刻真的同時執行]
  - [需要的核心, 單核心交錯執行即可, 多個核心]
---

# Concurrency 與 Parallelism
