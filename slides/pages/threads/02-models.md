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
  - [例子, Green threads、GNU Portable Threads, Linux、Windows、Solaris]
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
clicks: 1
takeaway: 一個 thread block 會讓整個 process 停下，也無法用到多個核心。
---

# Many-to-one Model

<Dg :w="1400" :h="420" :steps="2" label="Many-to-one model: three user threads share one kernel thread"
  :captions="[
    '一個 process 有三個 user thread，kernel 只有一個能排程的 kernel thread。',
    '三個 user thread 都對應到同一個 kernel thread：一個 block 全部停下，也無法平行執行。',
  ]"
  :boxes="[
    { x: 0, y: 0, w: 1400, h: 170, c: 'outer', t: 'User space', at: 'top' },
    { x: 200, y: 60, w: 240, h: 80, c: 'svc', t: 'User thread' },
    { x: 580, y: 60, w: 240, h: 80, c: 'svc', t: 'User thread' },
    { x: 960, y: 60, w: 240, h: 80, c: 'svc', t: 'User thread' },
    { x: 0, y: 250, w: 1400, h: 170, c: 'outer', t: 'Kernel', at: 'top' },
    { x: 580, y: 310, w: 240, h: 80, c: 'bar', t: 'Kernel thread' },
  ]"
  :lines="[
    { p: [[320, 140], [320, 225], [700, 225], [700, 306]], from: 2 },
    { p: [[700, 140], [700, 306]], from: 2 },
    { p: [[1080, 140], [1080, 225], [700, 225], [700, 306]], from: 2 },
  ]"
/>

---
layout: figure
chapter: Ch 2 · Multithreading Models
clicks: 1
takeaway: Linux 與 Windows 採用 one-to-one，代價是每建一個 thread 都要建一個 kernel thread。
---

# One-to-one Model

<Dg :w="1400" :h="420" :steps="2" label="One-to-one model: each user thread has its own kernel thread"
  :captions="[
    '三個 user thread，kernel 也有三個 kernel thread。',
    '每個 user thread 對應一個 kernel thread：一個 block 不影響其他，也可以平行執行。',
  ]"
  :boxes="[
    { x: 0, y: 0, w: 1400, h: 170, c: 'outer', t: 'User space', at: 'top' },
    { x: 200, y: 60, w: 240, h: 80, c: 'svc', t: 'User thread' },
    { x: 580, y: 60, w: 240, h: 80, c: 'svc', t: 'User thread' },
    { x: 960, y: 60, w: 240, h: 80, c: 'svc', t: 'User thread' },
    { x: 0, y: 250, w: 1400, h: 170, c: 'outer', t: 'Kernel', at: 'top' },
    { x: 200, y: 310, w: 240, h: 80, c: 'bar', t: 'Kernel thread' },
    { x: 580, y: 310, w: 240, h: 80, c: 'bar', t: 'Kernel thread' },
    { x: 960, y: 310, w: 240, h: 80, c: 'bar', t: 'Kernel thread' },
  ]"
  :lines="[
    { p: [[320, 140], [320, 306]], from: 2 },
    { p: [[700, 140], [700, 306]], from: 2 },
    { p: [[1080, 140], [1080, 306]], from: 2 },
  ]"
/>

---
layout: figure
chapter: Ch 2 · Multithreading Models
clicks: 1
takeaway: 可以平行，數量也不受限制，但 user space 要自己決定 thread 跑在哪個 kernel thread。
---

# Many-to-many Model

<Dg :w="1400" :h="420" :steps="2" label="Many-to-many model: three user threads on two kernel threads"
  :captions="[
    '三個 user thread，kernel 只有兩個 kernel thread。',
    '每個 user thread 可以對應到兩個 kernel thread 中的任一個（虛線為另一種可能）。',
  ]"
  :boxes="[
    { x: 0, y: 0, w: 1400, h: 170, c: 'outer', t: 'User space', at: 'top' },
    { x: 200, y: 60, w: 240, h: 80, c: 'svc', t: 'User thread' },
    { x: 580, y: 60, w: 240, h: 80, c: 'svc', t: 'User thread' },
    { x: 960, y: 60, w: 240, h: 80, c: 'svc', t: 'User thread' },
    { x: 0, y: 250, w: 1400, h: 170, c: 'outer', t: 'Kernel', at: 'top' },
    { x: 390, y: 310, w: 240, h: 80, c: 'bar', t: 'Kernel thread' },
    { x: 770, y: 310, w: 240, h: 80, c: 'bar', t: 'Kernel thread' },
  ]"
  :lines="[
    { p: [[320, 140], [320, 225], [510, 225], [510, 306]], from: 2 },
    { p: [[700, 140], [700, 225], [510, 225], [510, 306]], from: 2, dash: true },
    { p: [[700, 140], [700, 225], [890, 225], [890, 306]], from: 2, dash: true },
    { p: [[1080, 140], [1080, 225], [890, 225], [890, 306]], from: 2 },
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
question: Q2．一個 thread 呼叫 blocking system call，整個 process 都停下，是哪一種 model？
clicks: 1
answer: 0
options:
  - Many-to-one
  - One-to-one
  - Many-to-many
  - Kernel-level thread
---

Many-to-one 只有一個 kernel thread，它被 block 後其他 user thread 也沒有 kernel thread 可用。One-to-one 與 many-to-many 都還有其他 kernel thread 可以執行。
