---
layout: section
number: 3
chapter: Ch 3 · Synchronization Tools
---

# Synchronization Tools

- **3.1** Pthread Mutex 與 Condition Variable
- **3.2** Synchronization Hardware
- **3.3** Semaphores

---
layout: textbook
chapter: Ch 3 · Synchronization Tools
clicks: 3
---

# Pthread Mutex

```c {all|2-3|4-6|7}
#include <pthread.h>
pthread_mutex_t mutex;
pthread_mutex_init(&mutex, NULL);   /* NULL: default attribute */
pthread_mutex_lock(&mutex);         /* enter critical section */
/* critical section */
pthread_mutex_unlock(&mutex);       /* leave critical section */
pthread_mutex_destroy(&mutex);
```

::note::

<Note :notes="['', '宣告並初始化 mutex。', 'lock 與 unlock 包住 CS。', '用完後銷毀。']" />

---
layout: definition
chapter: Ch 3 · Synchronization Tools
term: Condition Variable
kind: CV
clicks: 1
---

代表某個條件：thread 可以等待它發生 (wait)，或通知等待中的 thread 它已發生 (signal 叫醒一個、broadcast 叫醒全部)。

::example::

一個 thread 要在 x 等於 0 時行動，另一個 thread 負責遞減 x，前者在 CV 上 wait，後者把 x 減到 0 時 signal。

---
layout: textbook
chapter: Ch 3 · Synchronization Tools
clicks: 6
---

# CV 的操作都在 Mutex 鎖住時進行

<MotionCanvas src="motion/index.html" scene="condVar" :steps="6" />

::note::

<Note :notes="['T1 要等 x 為 0 才行動，T2 負責把 x 減 1。', 'T1 lock mutex，檢查 x：是 1，條件還不成立。', 'T1 呼叫 wait：釋放 mutex 並 sleep，兩件事不可分割。', 'Mutex 已釋放，T2 才能 lock，把 x 減為 0。', 'T2 呼叫 signal 叫醒 T1，但 mutex 仍在 T2 手上，T1 還不能繼續。', 'T2 unlock，T1 重新取得 mutex，wait 才 return。', 'T1 再檢查一次：x 為 0，執行動作，最後 unlock。']" />

---
layout: textbook
chapter: Ch 3 · Synchronization Tools
clicks: 4
---

# 以 CV 等待 x 等於 0

```c {all|1-2|4-6|10-13|7-8}
int x = 1;  pthread_cond_t cond = PTHREAD_COND_INITIALIZER;
pthread_mutex_t mutex = PTHREAD_MUTEX_INITIALIZER;
/* T1: wait until x is 0 */
pthread_mutex_lock(&mutex);
while (x != 0)
    pthread_cond_wait(&cond, &mutex);      /* unlock and sleep */
action();                                  /* x is 0 */
pthread_mutex_unlock(&mutex);
/* T2: change x */
pthread_mutex_lock(&mutex);
x--;
if (x == 0) pthread_cond_signal(&cond);
pthread_mutex_unlock(&mutex);
```

::note::

<Note :notes="['', 'CV 不記錄 x，只負責 sleep 與叫醒，條件用一般變數表示。', '用 while：醒來時 x 可能又被改過，也可能沒有 signal 就醒來，所以要再檢查。', '在 mutex 內修改 x 再 signal。沒有人等待時 signal 會消失，所以 T1 要先檢查 x。', 'wait return 時已重新取得 mutex，用完再 unlock。']" />

---
layout: focus
chapter: Ch 3 · Synchronization Tools
clicks: 2
items:
  - label: 原因
    title: 修改可能被中斷
    text: CS problem 的根源是修改 shared variable 的過程可能被 interrupt。
  - label: 不可行
    title: Disable Interrupt
    text: Multiprocessor 上其他 CPU 仍在執行，而且 clock interrupt 也無法發生，時鐘與 scheduling 都受影響。
  - label: 硬體解法
    title: Atomic Instruction
    text: 硬體提供以不可分割的單位執行的指令，例如 TestAndSet 與 Swap。
---

# Hardware Support

---
layout: textbook
chapter: Ch 3 · Synchronization Tools
clicks: 4
---

# TestAndSet：P0 先拿到 lock

<MotionCanvas src="motion/index.html" scene="testAndSet" :steps="4" />

::note::

<Note :notes="['TestAndSet 取回 lock 的舊值，同時把 lock 設為 TRUE，整個動作不可分割。', 'P0 取回 FALSE，表示原本沒人上鎖；lock 變 TRUE，P0 進入 CS。', 'P1 取回 TRUE，表示有人在 CS；lock 仍是 TRUE，P1 在迴圈中重試。', 'P0 離開 CS，把 lock 設回 FALSE。', 'P1 再試一次，這次取回 FALSE，P1 進入 CS，lock 又變 TRUE。']" />

---
layout: textbook
chapter: Ch 3 · Synchronization Tools
clicks: 3
---

# TestAndSet

```c {all|1-5|8|10}
bool TestAndSet(bool &lock) {     /* executed atomically */
    bool value = lock;
    lock = TRUE;
    return value;
}
/* shared: bool lock = FALSE */
do {
    while (TestAndSet(lock)) ;    /* obtain lock */
        critical section;
    lock = FALSE;                 /* release lock */
        remainder section;
} while (1);
```

::note::

<Note :notes="['', '回傳 lock 原本的值，並把 lock 設為 TRUE，整個動作不可分割。', '拿到 FALSE 表示原本沒人用，自己成功上鎖。', '離開時把 lock 設回 FALSE。']" />

---
layout: textbook
chapter: Ch 3 · Synchronization Tools
clicks: 4
---

# Swap：P0 先拿到 lock

<MotionCanvas src="motion/index.html" scene="swapLock" :steps="4" />

::note::

<Note :notes="['每個 process 有自己的 key，先設為 TRUE，再與共用的 lock 交換，整個動作不可分割。lock 為 FALSE 表示沒人上鎖。', 'P0 的 key 與 lock 交換：key 變 FALSE，lock 變 TRUE，P0 進入 CS。', 'P1 交換後 key 仍是 TRUE，表示有人在 CS，留在迴圈中重試。', 'P0 離開 CS，把 lock 設回 FALSE。', 'P1 再交換一次，key 變 FALSE，P1 進入 CS，lock 又變 TRUE。']" />

---
layout: textbook
chapter: Ch 3 · Synchronization Tools
clicks: 2
---

# Swap

```c {all|3-5|7}
/* shared: bool lock = FALSE; each process has a local key */
do {
    key = TRUE;
    while (key == TRUE)
        Swap(lock, key);          /* executed atomically */
        critical section;
    lock = FALSE;
        remainder section;
} while (1);
```

::note::

<Note :notes="['', 'lock 為 FALSE 時，交換後 key 變 FALSE、lock 變 TRUE，跳出迴圈。', '離開時把 lock 設回 FALSE。']" />

---
layout: compare
chapter: Ch 3 · Synchronization Tools
corner: Requirement
left: TestAndSet
right: Swap
reveal: true
clicks: 3
rows:
  - [Mutual Exclusion, 成立]
  - [Progress, 成立]
  - [Bounded Waiting, 不成立：lock 釋放時誰搶到是隨機的]
---

# Hardware 解法的分析

---
layout: definition
chapter: Ch 3 · Synchronization Tools
term: Semaphore
kind: TERM
clicks: 1
---

記錄某種資源還有幾個可用的整數，只能透過兩個 atomic 操作存取：`wait` 與 `signal`。只有 1 個時稱為 binary semaphore (mutex lock)，多於 1 個稱為 counting semaphore。

::example::

3 台印表機用 counting semaphore，初始值 3：每借一台 wait 一次，歸還時 signal 一次。

---
layout: textbook
chapter: Ch 3 · Synchronization Tools
clicks: 5
---

# Spinlock：S 初始為 2，三個 Process

<MotionCanvas src="motion/index.html" scene="spinlock" :steps="5" />

::note::

<Note :notes="['S 是可用資源的數量，初始為 2。', 'P0 wait：S 大於 0，減為 1，取得資源。', 'P1 wait：S 仍大於 0，減為 0，也取得資源。', 'P2 wait：S 為 0，在迴圈中反覆檢查 S，一直佔用 CPU，這就是 busy waiting。', 'P0 歸還資源，signal 把 S 加為 1。', 'P2 發現 S 大於 0，離開迴圈，把 S 減為 0，取得資源。']" />

---
layout: textbook
chapter: Ch 3 · Synchronization Tools
clicks: 2
---

# Spinlock 實作

```c {all|1-4|6-8}
wait(S) {
    while (S <= 0) ;    /* busy waiting */
    S--;
}

signal(S) {
    S++;
}
```

::note::

<Note :notes="['', 'S 小於等於 0 時在迴圈中空轉，一直佔用 CPU，稱為 busy waiting。', 'signal 把可用數量加 1。']" />

---
layout: reference
chapter: Ch 3 · Synchronization Tools
clicks: 1
---

# POSIX Semaphore

<RevealTable
  :groups="[5]"
  :hl="false"
  :head="['Routine', '功能']"
  :rows="[
    ['<code>sem_init(sem, pshared, value)</code>', '初始化，value 是初始值'],
    ['<code>sem_wait(sem)</code>', 'wait'],
    ['<code>sem_post(sem)</code>', 'signal'],
    ['<code>sem_getvalue(sem, valptr)</code>', '取得目前的值'],
    ['<code>sem_destroy(sem)</code>', '銷毀'],
  ]"
/>

Semaphore 屬於 POSIX 標準，但不屬於 Pthread，沒有 thread 也能使用。

---
layout: textbook
chapter: Ch 3 · Synchronization Tools
clicks: 2
---

# 以 Semaphore 解 n 個 Process 的 CS

```c {all|3|5}
/* shared: semaphore mutex = 1 */
do {
    wait(mutex);       /* pthread_mutex_lock(&mutex) */
        critical section;
    signal(mutex);     /* pthread_mutex_unlock(&mutex) */
        remainder section;
} while (1);
```

::note::

<Note :notes="['', '初始值 1：第一個 process 把它減為 0 進入，其他人等待。', 'Progress 成立，bounded waiting 則取決於先等待的 process 是否先被放行。']" />

---
layout: textbook
chapter: Ch 3 · Synchronization Tools
clicks: 5
---

# S.value 初始為 1，FIFO Queue

<MotionCanvas src="motion/index.html" scene="semaphore" :steps="5" />

::note::

<Note :notes="['wait：value 減 1，小於 0 就 block。signal：value 加 1，小於等於 0 就叫醒一個。', 'P0 wait：value 為 0，進入 CS。', 'P1 wait：value 為 -1，P1 進入 S.L 並 block。', 'P2 wait：value 為 -2，P2 排在 P1 後面，絕對值 2 是等待中的 process 數。', 'P0 signal：value 為 -1，叫醒 S.L 的第一個 P1。', 'P1 signal：value 為 0，叫醒 P2，S.L 已空。']" />

---
layout: textbook
chapter: Ch 3 · Synchronization Tools
clicks: 2
---

# Busy 與 Non-busy Waiting 的實作

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px">

```c {all|2-5|7-9}{at:1}
/* busy waiting */
wait(S) {
  while (S <= 0) ;
  S--;
}

signal(S) {
  S++;
}
```

```c {all|2-6|7-11}{at:1}
/* non-busy waiting */
wait(S) {
  S.value--;
  if (S.value < 0)
    { add to S.L; sleep(); }
}
signal(S) {
  S.value++;
  if (S.value <= 0)
    { remove P; wakeup(P); }
}
```

</div>

::note::

<Note :notes="['Non-busy 版的 semaphore 是 value 加上一個 process queue S.L。', 'Busy 版先檢查再減，value 不會小於 0；non-busy 版先減再檢查，小於 0 就加入 queue 並 sleep，不佔用 CPU。', '先加 1；加完仍小於等於 0 表示有人在等，叫醒一個。value 為負時，絕對值就是等待的 process 數。']" />

---
layout: focus
chapter: Ch 3 · Synchronization Tools
clicks: 2
items:
  - label: Single-processor
    title: Disable Interrupt
    text: 執行 wait 與 signal 期間關閉 interrupt。
  - label: Multi-processor
    title: Hardware 或 Software 解法
    text: 用 TestAndSet、Swap，或 Peterson、Bakery 保護 wait 與 signal 本身，在 sleep 或 wakeup 之前先離開。
  - label: 代價
    title: 極短的 Busy Waiting
    text: Entry section 仍會 busy waiting，但只限於 wait 與 signal 的約 10 個指令。
---

# 如何讓 wait 與 signal 成為 Atomic

---
layout: textbook
chapter: Ch 3 · Synchronization Tools
clicks: 4
---

# sync 初始為 0，P2 先執行

<MotionCanvas src="motion/index.html" scene="semOrder" :steps="4" />

::note::

<Note :notes="['目標是 S1 先執行，S2 後執行。sync 初始為 0，這裡用 busy waiting 版，值不會小於 0。', 'P2 先執行 wait(sync)，但 sync 為 0，所以 P2 等待，S2 還沒執行。', 'P1 不用等待，直接執行 S1。', 'P1 做完 S1 後執行 signal(sync)，sync 加為 1。', 'P2 的 wait 通過，sync 減回 0，開始執行 S2。']" />

---
layout: textbook
chapter: Ch 3 · Synchronization Tools
clicks: 2
---

# 以 Semaphore 控制執行順序

```c {all|3|4}
/* shared: semaphore sync = 0; S2 must run after S1 */
/* P1 */              /* P2 */
S1;                   wait(sync);
signal(sync);         S2;
```

::note::

<Note :notes="['', '初始值 0：P2 先執行到 wait 也會等待。', 'P1 做完 S1 才 signal，P2 才能執行 S2。']" />

---
layout: figure
chapter: Ch 3 · Synchronization Tools
takeaway: 每條邊一個初始為 0 的 semaphore：入邊是 wait，出邊是 signal。
clicks: 4
---

# Precedence Graph 與對應的程式

<DgPrec :captions="['P1 沒有入邊，不用 wait；出邊 a 與 b 各 signal 一次。', '入邊 a 對應 P2 的 wait(a)，入邊 b 對應 P3 的 wait(b)；P2 與 P3 可以同時執行。', 'P4 等 P2：wait(c)。它有兩條出邊，所以 signal 兩次。', 'P5 與 P6 都等 P4；P6 另外要等 P3，兩條入邊就有兩個 wait。', 'P7 等 P5 與 P6 都完成才執行 S7。']">

```c {1|2-3|4|5-6|7}
P1: S1; signal(a); signal(b);
P2: wait(a); S2; signal(c);
P3: wait(b); S3; signal(d);
P4: wait(c); S4; signal(e); signal(f);
P5: wait(e); S5; signal(g);
P6: wait(f); wait(d); S6; signal(h);
P7: wait(g); wait(h); S7;
```

</DgPrec>

---
layout: compare
chapter: Ch 3 · Synchronization Tools
corner: 項目
left: Deadlock
right: Starvation
reveal: true
clicks: 2
rows:
  - [意義, 兩個以上 process 無限期等待對方釋放資源, 某個 process 無限期等不到資源，其他 process 仍在前進]
  - [例子, S 與 Q 初始為 1，P0 wait(S) 後等 Q，P1 wait(Q) 後等 S, Semaphore 的 queue 使用 LIFO，後到的先被叫醒，先到的可能一直等]
---

# Deadlock 與 Starvation

---
layout: quiz
chapter: Ch 3 · Synchronization Tools
question: Q4．Non-busy waiting semaphore 的 S.value 為 −3，代表什麼？
clicks: 1
answer: 1
options:
  - 還有 3 個資源可用
  - 有 3 個 process 在 queue 中等待
  - Semaphore 已損壞
  - 有 3 個 process 在 CS 中
---

wait 先減 1 再判斷，所以每多一個等待的 process，value 就再減 1，因此負值的絕對值就是 queue 中的 process 數。
