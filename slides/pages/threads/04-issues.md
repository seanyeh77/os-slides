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
layout: figure
chapter: Ch 4 · Threading Issues
clicks: 8
---

# Signal 要送給哪個 Thread

<Dg :w="1400" :h="500" :steps="9" label="How the kernel delivers four signals to the threads of one process"
  :captions="[
    '每個 thread 有自己的 signal mask，方框中的 blocks 是它遮蔽的 signal。送給整個 process 的 signal 先放進 process pending。',
    'SIGSEGV 由 T2 自己的指令引起，是 synchronous signal，kernel 直接把它交給 T2，不經過 process pending。',
    'T2 沒有遮蔽 SIGSEGV，kernel 讓 T2 中斷目前的工作去執行 handler：Segmentation fault handled in T2。',
    'kill(pid, SIGINT) 指定的是 process，不是某個 thread，所以 SIGINT 先放進 process pending。',
    'Kernel 逐一檢查 mask：main 與 T1 遮蔽 SIGINT（虛線），交給沒有遮蔽的 T2 執行 handler。',
    'kill(pid, SIGUSR2) 同樣指定 process，SIGUSR2 先放進 process pending。',
    '四個 thread 都遮蔽 SIGUSR2，但 S 正在 sigwait() 等它，kernel 讓 sigwait() 回傳 SIGUSR2，不執行 handler。',
    'kill(pid, SIGTERM) 放進 process pending，這個程式沒有為 SIGTERM 設定 handler。',
    '沒有 handler 就執行預設動作：結束 process。結束作用在所有 thread，四個一起結束，exit status 為 143。',
  ]"
  :boxes="[
    { x: 0, y: 120, w: 1400, h: 380, c: 'outer', t: 'Process, pid 3971789', at: 'top' },
    { x: 1025, y: 160, w: 340, h: 70, c: 'node', t: 'Process pending' },
    { x: 55, y: 300, w: 300, h: 130, c: 'svc', t: 'main, tid 3971789\nblocks SIGINT\nblocks SIGUSR2', hl: [9] },
    { x: 385, y: 300, w: 300, h: 130, c: 'svc', t: 'T1, tid 3971790\nblocks SIGINT\nblocks SIGUSR2', hl: [9] },
    { x: 715, y: 300, w: 300, h: 130, c: 'svc', t: 'T2, tid 3971791\nblocks SIGUSR2', hl: [3, 5, 9] },
    { x: 1045, y: 300, w: 300, h: 130, c: 'svc', t: 'S, tid 3971792\nblocks SIGUSR2\nwaits in sigwait()', hl: [7, 9] },
    { x: 450, y: 0, w: 500, h: 80, c: 'bar', t: 'SIGSEGV\nT2 writes to address 0', from: 2, until: 3 },
    { x: 450, y: 0, w: 500, h: 80, c: 'bar', t: 'SIGINT\nkill(pid, SIGINT)', from: 4, until: 5 },
    { x: 450, y: 0, w: 500, h: 80, c: 'bar', t: 'SIGUSR2\nkill(pid, SIGUSR2)', from: 6, until: 7 },
    { x: 450, y: 0, w: 500, h: 80, c: 'bar', t: 'SIGTERM\nkill(pid, SIGTERM)', from: 8, until: 9 },
  ]"
  :lines="[
    { p: [[700, 80], [700, 270], [865, 270], [865, 296]], from: 2, until: 3, hl: [2] },
    { p: [[700, 80], [700, 100], [1195, 100], [1195, 156]], from: 4, until: 5, hl: [4] },
    { p: [[700, 80], [700, 100], [1195, 100], [1195, 156]], from: 6, until: 7, hl: [6] },
    { p: [[700, 80], [700, 100], [1195, 100], [1195, 156]], from: 8, until: 9, hl: [8] },
    { p: [[1195, 230], [1195, 270], [205, 270], [205, 296]], from: 5, until: 5, dash: true },
    { p: [[1195, 230], [1195, 270], [535, 270], [535, 296]], from: 5, until: 5, dash: true },
    { p: [[1195, 230], [1195, 270], [865, 270], [865, 296]], from: 5, until: 5, hl: [5] },
    { p: [[1195, 230], [1195, 270], [205, 270], [205, 296]], from: 7, until: 7, dash: true },
    { p: [[1195, 230], [1195, 270], [535, 270], [535, 296]], from: 7, until: 7, dash: true },
    { p: [[1195, 230], [1195, 270], [865, 270], [865, 296]], from: 7, until: 7, dash: true },
    { p: [[1195, 230], [1195, 296]], from: 7, until: 7, hl: [7] },
    { p: [[1195, 230], [1195, 270], [205, 270], [205, 296]], from: 9, until: 9, hl: [9] },
    { p: [[1195, 230], [1195, 270], [535, 270], [535, 296]], from: 9, until: 9, hl: [9] },
    { p: [[1195, 230], [1195, 270], [865, 270], [865, 296]], from: 9, until: 9, hl: [9] },
    { p: [[1195, 230], [1195, 296]], from: 9, until: 9, hl: [9] },
  ]"
/>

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
question: Q3．哪一種 cancellation 可能在 thread 更新共用資料到一半時把它終止？
clicks: 1
answer: 0
options:
  - Asynchronous cancellation
  - Deferred cancellation
  - pthread_join
  - pthread_detach
---

Asynchronous cancellation 立即終止 target thread，不管它正在做什麼。Deferred cancellation 讓 thread 在 cancellation point 自己檢查，能安全地結束。
