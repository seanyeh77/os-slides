---
layout: section
number: 3
chapter: Ch 3 · Thread Libraries
---

# Thread Libraries

- **3.1** Pthreads
- **3.2** Join 與 Detach
- **3.3** Java、Linux 與 Windows

---
layout: definition
chapter: Ch 3 · Thread Libraries
term: Pthreads
kind: TERM
clicks: 1
---

POSIX 標準定義的 thread 介面，實作由各系統提供，讓程式可以在 Unix-like 系統之間移植。早期各硬體廠商各自實作 thread，POSIX 統一了介面。

::example::

用 gcc hello.c -o hello -pthread 編譯，連結 pthread library。

---
layout: reference
chapter: Ch 3 · Thread Libraries
clicks: 4
---

# pthread_create 的四個參數

<RevealTable
  :head="['參數', '意義']"
  :rows="[
    ['<code>thread</code>', '新 thread 的識別碼'],
    ['<code>attr</code>', 'Thread 的屬性，<code>NULL</code> 代表使用預設值'],
    ['<code>routine</code>', 'Thread 建立後要執行的 function'],
    ['<code>arg</code>', '傳給 routine 的一個參數'],
  ]"
/>

---
layout: textbook
chapter: Ch 3 · Thread Libraries
clicks: 3
---

# 建立 5 個 Thread

```c {all|1-4|8-11|12}
void *PrintHello(void *arg) {
    printf("thread #%ld\n", *(long *) arg);
    pthread_exit(NULL);
}
int main() {
    pthread_t threads[5];
    static long ids[5];
    for (long tid = 0; tid < 5; tid++) {
        ids[tid] = tid;
        pthread_create(&threads[tid], NULL, PrintHello, &ids[tid]);
    }
    pthread_exit(NULL);      /* let the others finish */
}
```

::note::

<Note :notes="['', '每個 thread 印出自己的編號，輸出順序由 scheduler 決定，每次可能不同。', '每個 thread 拿到自己的 ids[tid]。若直接傳 &tid，thread 讀取時 tid 可能已被迴圈改掉。', 'main() 若直接 return，整個 process 結束，還沒執行的 thread 也被結束。']" />

---
layout: compare
chapter: Ch 3 · Thread Libraries
corner: 項目
left: pthread_join
right: pthread_detach
reveal: true
clicks: 2
rows:
  - [作用, 卡住直到指定的 thread 結束，並取得它的回傳值, 把 thread 設為 detached，之後不能再被 join]
  - [資源回收, Join 之後回收, Thread 結束時系統直接回收]
---

# Join 與 Detach

---
layout: statement
chapter: Ch 3 · Thread Libraries
---

# Join 所有 Thread 就是一個 Barrier

依序對每個 thread 呼叫 pthread_join，全部完成後才繼續往下執行。

---
layout: compare
chapter: Ch 3 · Thread Libraries
corner: 項目
left: fork()
right: clone()
reveal: true
clicks: 2
rows:
  - [做法, 建立新的 process，複製 parent 的資料, 建立新的 process，用 link 指向 parent 的資料]
  - [共用程度, 不共用, 由 flag 指定共用哪些資源，全部共用就是 thread]
---

# Linux 不區分 Process 與 Thread

---
layout: reference
chapter: Ch 3 · Thread Libraries
clicks: 2
---

# Java 與 Windows 的 Thread

<RevealTable
  :head="['系統', '做法']"
  :rows="[
    ['Java', '繼承 Thread class 或實作 Runnable interface，底層使用 host 的 thread library'],
    ['Windows XP', 'One-to-one，每個 thread 有自己的 user stack 與 kernel stack，另外提供 fiber library 做 many-to-many'],
  ]"
/>
