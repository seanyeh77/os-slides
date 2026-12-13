---
layout: section
number: 4
chapter: Ch 4 · Threading Issues
---

# Threading Issues

- **4.1** fork 與 exec
- **4.2** Cancellation 與 Signal
- **4.3** Thread Pool 與 Scheduler Activation

---
layout: textbook
chapter: Ch 4 · Threading Issues
clicks: 3
---

# 一個 Thread 呼叫 fork()

<div class="deflist">
  <div v-click="1"><b>問題</b><span>P0 有 T1、T2 兩個 thread，T2 呼叫 fork()，新的 process 要複製 T1 與 T2，還是只複製 T2？</span></div>
  <div v-click="2"><b>兩種版本</b><span>有些 UNIX 系統提供兩種 fork()：複製所有 thread，或只複製呼叫的 thread。</span></div>
  <div v-click="3"><b>接著 exec</b><span>exec() 會取代整個 process，fork 後馬上 exec 時只要複製呼叫的 thread。</span></div>
</div>

---
layout: compare
chapter: Ch 4 · Threading Issues
corner: 項目
left: Asynchronous cancellation
right: Deferred cancellation
reveal: true
clicks: 2
rows:
  - [做法, 立即終止 target thread, Target thread 定期在 cancellation point 檢查自己是否該結束]
  - [風險, 可能在更新共用資料到一半時被終止，資源也未必回收, 能安全地結束自己，是預設的方式]
---

# Thread Cancellation

---
layout: focus
chapter: Ch 4 · Threading Issues
clicks: 3
items:
  - label: 選項 1
    title: 送給對應的 Thread
    text: 適合 synchronous signal，例如某個 thread 非法存取記憶體。
  - label: 選項 2
    title: 送給每個 Thread
    text: 例如按下 Ctrl-C 送出的 SIGINT。
  - label: 選項 3
    title: 送給某些 Thread
    text: 只送給沒有遮蔽這個 signal 的 thread。
  - label: 選項 4
    title: 指定一個 Thread
    text: 由一個 thread 接收 process 的所有 signal。
---

# Signal 要送給哪個 Thread

---
layout: definition
chapter: Ch 4 · Threading Issues
term: Thread Pool
kind: TERM
clicks: 1
---

Process 啟動時先建立一組 thread 放在 pool 中等待，request 進來時從 pool 拿一個 thread 處理，完成後放回 pool。用現有的 thread 比新建快，也能限制 thread 的總數。

::example::

Web server 的 pool 有 8 個 thread，同時湧入 1,000 個 request 時，最多只用 8 個 thread，其他 request 在 queue 中等待。

---
layout: definition
chapter: Ch 4 · Threading Issues
term: Thread-Specific Data
kind: TERM
clicks: 1
---

同一個 process 的 thread 共用資料，有時每個 thread 卻需要自己的一份。使用 thread pool 等無法控制 thread 建立過程的情況特別需要。

::example::

Transaction-processing system 中，每筆 transaction 的編號由處理它的 thread 自己保存。

---
layout: definition
chapter: Ch 4 · Threading Issues
term: Scheduler Activation
kind: TERM
clicks: 1
---

Many-to-many model 需要 kernel 與 thread library 溝通，維持分配給應用程式的 kernel thread 數量。Kernel 透過 upcall 通知 thread library，例如某個 thread 即將 block。

::example::

一般的 system call 是 user 向下呼叫 kernel，upcall 則是 kernel 向上呼叫 thread library 中的 handler。

---
layout: quiz
chapter: Ch 4 · Threading Issues
question: Q2．哪一種 cancellation 可能在 thread 更新共用資料到一半時把它終止？
clicks: 1
answer: 0
options:
  - Asynchronous cancellation
  - Deferred cancellation
  - pthread_join
  - pthread_detach
---

Asynchronous cancellation 立即終止 target thread，不管它正在做什麼。Deferred cancellation 讓 thread 在 cancellation point 自己檢查，能安全地結束。
