---
layout: section
number: 2
chapter: Ch 2 · Multithreading Models
---

# Multithreading Models

- **2.1** User-level 與 Kernel-level Thread
- **2.2** 三種對應方式

---
layout: compare
chapter: Ch 2 · Multithreading Models
corner: 項目
left: User-level thread
right: Kernel-level thread
reveal: true
clicks: 4
rows:
  - [管理者, Process 內的 thread library, Kernel]
  - [Kernel 看到的, 整個 process 只有一筆, 每個 thread 各一筆，可以分到不同核心]
  - [一個 thread block, Kernel 是 single-threaded 時整個 process block, Kernel 可以排程其他 thread]
  - [例子, POSIX Pthreads、Java threads 的 library, Linux、Windows、Solaris]
---

# User-level 與 Kernel-level Thread

---
layout: definition
chapter: Ch 2 · Multithreading Models
term: Kernel Thread
kind: TERM
clicks: 1
---

屬於 kernel 本身的 thread，沒有 user space 的程式碼，只在 kernel mode 執行背景工作。和 kernel-level thread 不同：後者屬於 user process，只是由 kernel 排程。

::example::

Linux 的 kswapd 負責把 page 換出到磁碟。課本的 multithreading model 圖中，kernel thread 指的是 kernel 能排程的單位。

---
layout: figure
chapter: Ch 2 · Multithreading Models
clicks: 2
takeaway: 三種 model 的差別在於 user thread 對應到幾個 kernel 能排程的單位。
---

# 三種 Multithreading Model

<Dg :w="1400" :h="420" :steps="3" label="Many-to-one, one-to-one and many-to-many models"
  gloss="User thread 為 user space 的 thread，Kernel thread 為 kernel 能排程的單位，虛線表示可以對應到任一個"
  :captions="[
    'Many-to-one：三個 user thread 共用一個 kernel thread，一個 block 全部停下，也無法平行執行。',
    'One-to-one：每個 user thread 對應一個 kernel thread，可以平行執行，代價是每次都要建 kernel thread。',
    'Many-to-many：三個 user thread 多工對應到兩個 kernel thread，可以平行，user thread 數量也不受限制。',
  ]"
  :boxes="[
    { x: 0, y: 0, w: 1400, h: 170, c: 'outer', t: 'User space', at: 'top' },
    { x: 200, y: 60, w: 240, h: 80, c: 'svc', t: 'User thread' },
    { x: 580, y: 60, w: 240, h: 80, c: 'svc', t: 'User thread' },
    { x: 960, y: 60, w: 240, h: 80, c: 'svc', t: 'User thread' },
    { x: 0, y: 250, w: 1400, h: 170, c: 'outer', t: 'Kernel', at: 'top' },
    { x: 580, y: 310, w: 240, h: 80, c: 'bar', t: 'Kernel thread', until: 1 },
    { x: 200, y: 310, w: 240, h: 80, c: 'bar', t: 'Kernel thread', from: 2, until: 2 },
    { x: 580, y: 310, w: 240, h: 80, c: 'bar', t: 'Kernel thread', from: 2, until: 2 },
    { x: 960, y: 310, w: 240, h: 80, c: 'bar', t: 'Kernel thread', from: 2, until: 2 },
    { x: 390, y: 310, w: 240, h: 80, c: 'bar', t: 'Kernel thread', from: 3 },
    { x: 770, y: 310, w: 240, h: 80, c: 'bar', t: 'Kernel thread', from: 3 },
  ]"
  :lines="[
    { p: [[320, 140], [320, 225], [700, 225], [700, 306]], until: 1 },
    { p: [[700, 140], [700, 306]], until: 1 },
    { p: [[1080, 140], [1080, 225], [700, 225], [700, 306]], until: 1 },
    { p: [[320, 140], [320, 306]], from: 2, until: 2, hl: [2] },
    { p: [[700, 140], [700, 306]], from: 2, until: 2, hl: [2] },
    { p: [[1080, 140], [1080, 306]], from: 2, until: 2, hl: [2] },
    { p: [[320, 140], [320, 225], [510, 225], [510, 306]], from: 3 },
    { p: [[700, 140], [700, 225], [510, 225], [510, 306]], from: 3, dash: true },
    { p: [[700, 140], [700, 225], [890, 225], [890, 306]], from: 3, dash: true },
    { p: [[1080, 140], [1080, 225], [890, 225], [890, 306]], from: 3 },
  ]"
/>

---
layout: reference
chapter: Ch 2 · Multithreading Models
clicks: 5
---

# 三種 Model 的比較

<RevealTable
  :head="['項目', 'Many-to-one', 'One-to-one', 'Many-to-many']"
  :rows="[
    ['一個 thread block', '整個 process block', '其他 thread 繼續', '其他 thread 繼續'],
    ['在多核心上平行', '不行', '可以', '可以'],
    ['建立 thread 的成本', '低', '高，每次都要建 kernel thread', '低'],
    ['User thread 數量', '不限', '受 kernel thread 上限限制', '不限'],
    ['例子', 'Green threads', 'Linux、Windows', 'Go 的 goroutine'],
  ]"
/>

---
layout: quiz
chapter: Ch 2 · Multithreading Models
question: Q1．一個 thread 呼叫 blocking system call，整個 process 都停下，是哪一種 model？
clicks: 1
answer: 0
options:
  - Many-to-one
  - One-to-one
  - Many-to-many
  - Kernel-level thread
---

Many-to-one 只有一個 kernel thread，它被 block 後其他 user thread 也沒有 kernel thread 可用。One-to-one 與 many-to-many 都還有其他 kernel thread 可以執行。
