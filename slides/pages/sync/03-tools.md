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
layout: figure
chapter: Ch 3 · Synchronization Tools
clicks: 6
---

# CV 的操作都在 Mutex 鎖住時進行

<SyncCode
  :vars="[{ name: 'x', at: ['1', '1', '1', '0', '0', '0', '0'] }, { name: 'mutex', at: ['free', 'T1', 'free', 'T2', 'T2', 'T1', 'free'] }, { name: 'cond', at: ['empty', 'empty', 'T1', 'T1', 'empty', 'empty', 'empty'] }]"
  :areas="['Without mutex', 'Holding mutex', 'Waiting on cond']"
  :procs="[
    { name: 'T1', place: [0, 1, 2, 2, 0, 1, 0], info: ['', 'x is 1', 'asleep', 'asleep', 'awake', 'awake', 'x is 0'], late: [5] },
    { name: 'T2', place: [0, 0, 0, 1, 1, 0, 0], info: ['', '', '', 'x--', 'signal', '', ''] },
  ]"
  :acts="['', 'T1', 'T1', 'T2', 'T2', 'T1', 'T1']"
  :captions="['T1 要等 x 為 0 才行動，T2 負責把 x 減 1。CV 不記錄 x，只記錄有哪些 thread 在 cond 上等待（cond 的 queue），負責 sleep 與叫醒。', 'T1 lock mutex，檢查 x：是 1，要等待。先檢查是因為沒有人等待時 signal 會消失。', 'T1 呼叫 wait：釋放 mutex，並進入 cond 的 queue sleep，兩件事不可分割。', 'Mutex 已釋放，T2 才能 lock，把 x 減為 0。', 'T2 呼叫 signal：從 cond 的 queue 取出 T1 並叫醒；T1 改等 mutex，mutex 仍在 T2 手上，T1 還不能繼續。', 'T2 unlock，T1 取回 mutex，wait 才 return。wait 共三步：釋放 mutex 並 sleep、被叫醒、重新取得 mutex。', '用 while 再檢查：醒來時 x 可能又被改過，或沒有 signal 就醒來。x 為 0，執行 action 後 unlock。']"
>

```c {1-2|4-5|6|10-11|12|13,6|5,7-8}
int x = 1;  /* mutex is initialized */
pthread_cond_t cond = PTHREAD_COND_INITIALIZER;
/* T1: wait until x is 0 */
pthread_mutex_lock(&mutex);
while (x != 0)
    pthread_cond_wait(&cond, &mutex);
action();
pthread_mutex_unlock(&mutex);
/* T2: change x */
pthread_mutex_lock(&mutex);
x--;
if (x == 0) pthread_cond_signal(&cond);
pthread_mutex_unlock(&mutex);
```

</SyncCode>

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
layout: figure
chapter: Ch 3 · Synchronization Tools
clicks: 4
---

# TestAndSet：P0 先拿到 lock

<SyncCode
  :vars="[{name: 'lock', at: ['FALSE', 'TRUE', 'TRUE', 'FALSE', 'TRUE']}]"
  :areas="['Remainder section', 'Entry section', 'Critical section']"
  :procs="[
    {name: 'P0', place: [0, 2, 2, 0, 0], info: ['', 'got FALSE', 'got FALSE', '', '']},
    {name: 'P1', place: [0, 0, 1, 1, 2], info: ['', '', 'got TRUE', 'got TRUE', 'got FALSE']},
  ]"
  :acts="['', 'P0', 'P1', 'P0', 'P1']"
  :captions="['TestAndSet 取回 lock 的舊值，同時把 lock 設為 TRUE，整個動作不可分割。', 'P0 取回 FALSE，表示原本沒人上鎖；lock 變 TRUE，P0 進入 CS。', 'P1 取回 TRUE，表示有人在 CS；lock 仍是 TRUE，P1 在迴圈中重試。', 'P0 離開 CS，把 lock 設回 FALSE。', 'P1 再試一次，這次取回 FALSE，P1 進入 CS，lock 又變 TRUE。']"
>

```c {1-6|8-9|8|10|8-9}
bool TestAndSet(bool &lock) {  /* atomic */
    bool value = lock;
    lock = TRUE;
    return value;
}
/* shared: bool lock = FALSE */
do {
    while (TestAndSet(lock)) ;
        critical section;
    lock = FALSE;
        remainder section;
} while (1);
```

</SyncCode>

---
layout: figure
chapter: Ch 3 · Synchronization Tools
clicks: 4
---

# Swap：P0 先拿到 lock

<SyncCode
  :vars="[{name: 'lock', at: ['FALSE', 'TRUE', 'TRUE', 'FALSE', 'TRUE']}]"
  :areas="['Remainder section', 'Entry section', 'Critical section']"
  :procs="[
    {name: 'P0', place: [0, 2, 2, 0, 0], info: ['key TRUE', 'key FALSE', 'key FALSE', 'key FALSE', 'key FALSE']},
    {name: 'P1', place: [0, 0, 1, 1, 2], info: ['key TRUE', 'key TRUE', 'key TRUE', 'key TRUE', 'key FALSE']},
  ]"
  :acts="['', 'P0', 'P1', 'P0', 'P1']"
  :captions="['每個 process 把自己的 key 設為 TRUE，再與共用的 lock 交換，交換不可分割。', 'P0 的 key 與 lock 交換：key 變 FALSE，lock 變 TRUE，P0 進入 CS。', 'P1 交換後 key 仍是 TRUE，表示有人在 CS，留在迴圈中重試。', 'P0 離開 CS，把 lock 設回 FALSE，表示沒人上鎖。', 'P1 再交換一次，key 變 FALSE，P1 進入 CS，lock 又變 TRUE。']"
>

```c {1-2,4|5-7|5-6|8|5-7}
/* shared: bool lock = FALSE */
/* each process: bool key */
do {
    key = TRUE;
    while (key == TRUE)
        Swap(lock, key);    /* atomic */
        critical section;
    lock = FALSE;
        remainder section;
} while (1);
```

</SyncCode>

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
layout: figure
chapter: Ch 3 · Synchronization Tools
clicks: 5
---

# Spinlock：S 初始為 2，三個 Process

<SyncCode
  :vars="[{name: 'S', at: ['2', '1', '0', '0', '1', '0']}]"
  :areas="['Not using', 'Spinning in wait', 'Using a resource']"
  :procs="[
    {name: 'P0', place: [0, 2, 2, 2, 0, 0], info: ['', '', '', '', '', '']},
    {name: 'P1', place: [0, 0, 2, 2, 2, 2], info: ['', '', '', '', '', '']},
    {name: 'P2', place: [0, 0, 0, 1, 1, 2], info: ['', '', '', '', '', '']},
  ]"
  :acts="['', 'P0', 'P1', 'P2', 'P0', 'P2']"
  :captions="['S 是可用資源的數量，初始為 2。', 'P0 wait：S 大於 0，減為 1，取得資源。', 'P1 wait：S 仍大於 0，減為 0，也取得資源。', 'P2 wait：S 為 0，在迴圈中反覆檢查 S，一直佔用 CPU，這就是 busy waiting。', 'P0 歸還資源，signal 把 S 加為 1。', 'P2 發現 S 大於 0，離開迴圈，把 S 減為 0，取得資源。']"
>

```c {all|1-4|1-4|2|6-8|2-3}
wait(S) {
    while (S <= 0) ;    /* busy waiting */
    S--;
}

signal(S) {
    S++;
}
```

</SyncCode>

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
layout: figure
chapter: Ch 3 · Synchronization Tools
clicks: 5
---

# S.value 初始為 1，FIFO Queue

<SyncCode
  :vars="[{name: 'S.value', at: ['1', '0', '-1', '-2', '-1', '0']}, {name: 'S.L', at: ['empty', 'empty', 'P1', 'P1 P2', 'P2', 'empty']}]"
  :areas="['Remainder section', 'Asleep in S.L', 'Critical section']"
  :procs="[
    {name: 'P0', place: [0, 2, 2, 2, 0, 0], info: ['', '', '', '', '', '']},
    {name: 'P1', place: [0, 0, 1, 1, 2, 0], info: ['', '', '', '', '', ''], late: [4]},
    {name: 'P2', place: [0, 0, 0, 1, 1, 2], info: ['', '', '', '', '', ''], late: [5]},
  ]"
  :acts="['', 'P0', 'P1', 'P2', ['P0', 'P1'], ['P1', 'P2']]"
  :captions="['S.value 加上一個 process queue S.L：等待的 process 進入 S.L，不佔用 CPU。', 'P0 wait：value 為 0，進入 CS。', 'P1 wait：value 為 -1，P1 進入 S.L 並 block。', 'P2 wait：value 為 -2，P2 排在 P1 後面，絕對值 2 是等待中的 process 數。', 'P0 signal：value 為 -1，仍小於等於 0，S.L.pop() 取出最前面的 P1 並叫醒。', 'P1 signal：value 為 0，叫醒 P2，S.L 已空。']"
>

```c {all|1-3|1-5|1-5|7-11|7-11}
wait(S) {
    S.value--;
    if (S.value < 0)
        { add to S.L;  sleep(); }
}

signal(S) {
    S.value++;
    if (S.value <= 0)
        wakeup(S.L.pop());
}
```

</SyncCode>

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
    wakeup(S.L.pop());
}
```

</div>

::note::

<Note :notes="['Non-busy 版的 semaphore 是 value 加上一個 process queue S.L。', 'Busy 版先檢查再減，value 不會小於 0；non-busy 版先減再檢查，小於 0 就加入 queue 並 sleep，不佔用 CPU。', '先加 1；加完仍小於等於 0 表示有人在等，S.L.pop() 取出最前面的 process 並叫醒。value 為負時，絕對值就是等待的 process 數。']" />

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
layout: figure
chapter: Ch 3 · Synchronization Tools
clicks: 4
---

# 以 Semaphore 控制執行順序

<SyncCode
  :vars="[{name: 'sync', at: ['0', '0', '0', '1', '0']}]"
  :areas="['Not running', 'Waiting on sync', 'Running']"
  :procs="[
    {name: 'P1', place: [0, 0, 2, 2, 0], info: ['S1', 'S1', 'S1', 'S1 done', 'S1 done']},
    {name: 'P2', place: [0, 1, 1, 1, 2], info: ['S2', 'S2', 'S2', 'S2', 'S2'], late: [4]},
  ]"
  :acts="['', 'P2', 'P1', 'P1', 'P2']"
  :captions="['目標是 S1 先執行，S2 後執行。sync 初始為 0，這裡用 busy waiting 版。', 'P2 先執行 wait(sync)，但 sync 為 0，所以 P2 等待，S2 還沒執行。', 'P1 不用等待，直接執行 S1。', 'P1 做完 S1 後執行 signal(sync)，sync 加為 1。', 'P2 的 wait 通過，sync 減回 0，開始執行 S2。']"
>

```c {1|7|3|4|7-8}
/* shared: semaphore sync = 0 */
/* P1 */
S1;
signal(sync);

/* P2 */
wait(sync);
S2;
```

</SyncCode>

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
layout: figure
chapter: Ch 3 · Synchronization Tools
clicks: 4
---

# 以相反順序取得 S 與 Q

<SyncCode
  :vars="[{name: 'S', at: ['1', '0', '0', '0', '-1']}, {name: 'Q', at: ['1', '1', '0', '-1', '-1']}]"
  :areas="['Running', 'Asleep in wait', 'Using both']"
  :procs="[
    {name: 'P0', place: [0, 0, 0, 1, 1], info: ['', 'holds S', 'holds S', 'holds S', 'holds S']},
    {name: 'P1', place: [0, 0, 0, 0, 1], info: ['', '', 'holds Q', 'holds Q', 'holds Q']},
  ]"
  :acts="['', 'P0', 'P1', 'P0', ['P0', 'P1']]"
  :captions="['兩個 process 都要同時使用 S 與 Q，但 wait 的順序相反。wait 先減 1，小於 0 就 sleep。', 'P0 執行 wait(S)：S 減為 0，P0 取得 S。', '切換到 P1，執行 wait(Q)：Q 減為 0，P1 取得 Q。', 'P0 執行 wait(Q)：Q 為 0 - 1 = -1，P0 拿著 S sleep，等 P1 執行 signal(Q)。', 'P1 執行 wait(S)：S 為 0 - 1 = -1，P1 拿著 Q sleep，等 P0 執行 signal(S)。兩者互相等待：deadlock。']"
>

```c {1|3|9|4|4,10}
/* shared: semaphore S = 1, Q = 1 */
/* P0 */
wait(S);
wait(Q);
/* use both */
signal(Q);
signal(S);
/* P1 */
wait(Q);
wait(S);
/* use both */
signal(S);
signal(Q);
```

</SyncCode>

---
layout: figure
chapter: Ch 3 · Synchronization Tools
clicks: 5
---

# 以相同順序取得 S 與 Q

<SyncCode
  :vars="[{name: 'S', at: ['1', '0', '-1', '-1', '0', '0']}, {name: 'Q', at: ['1', '1', '1', '0', '1', '0']}]"
  :areas="['Running', 'Asleep in wait', 'Using both']"
  :procs="[
    {name: 'P0', place: [0, 0, 0, 2, 0, 0], info: ['', 'holds S', 'holds S', 'S and Q', '', '']},
    {name: 'P1', place: [0, 0, 1, 1, 0, 2], info: ['', '', 'none', 'none', 'holds S', 'S and Q'], late: [4]},
  ]"
  :acts="['', 'P0', 'P1', 'P0', ['P0', 'P1'], 'P1']"
  :captions="['把 P1 改成和 P0 一樣，先 wait(S) 再 wait(Q)。', 'P0 執行 wait(S)：S 減為 0，P0 取得 S。', 'P1 執行 wait(S)：S 為 0 - 1 = -1，P1 sleep。它還沒取得任何 semaphore，不會擋住 P0。', 'P0 執行 wait(Q)：Q 沒有人拿，減為 0，P0 開始使用兩者。', 'P0 執行 signal(Q) 與 signal(S)：Q 為 1，S 為 0，叫醒 P1，P1 取得 S。', 'P1 執行 wait(Q)：Q 減為 0，P1 開始使用兩者。拿到 S 的 process 一定能往下執行，沒有 deadlock。']"
>

```c {1|3|9|4-5|6-7|10-11}
/* shared: semaphore S = 1, Q = 1 */
/* P0 */
wait(S);
wait(Q);
/* use both */
signal(Q);
signal(S);
/* P1 */
wait(S);
wait(Q);
/* use both */
signal(Q);
signal(S);
```

</SyncCode>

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

---
layout: reference
chapter: Ch 3 · Synchronization Tools
clicks: 4
---

# 小結：Synchronization Tools 的異同

<RevealTable
  :head="['工具', '等待方式', '特點']"
  :rows="[
    ['TestAndSet、Swap', 'Busy waiting', '硬體保證指令 atomic，bounded waiting 不成立'],
    ['Busy waiting semaphore', 'Busy waiting', '先檢查再減，value 不會小於 0'],
    ['Non-busy waiting semaphore', '加入 queue 並 sleep', 'Value 為負時，絕對值是等待的 process 數'],
    ['Mutex 與 condition variable', '在 condition variable 上 sleep', '等待與通知都在 mutex 鎖住時進行'],
  ]"
/>
