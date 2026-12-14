---
layout: section
number: 3
chapter: Ch 3 · Operations on Processes
---

# Operations on Processes

- **3.1** Process Creation
- **3.2** fork、exec 與 wait
- **3.3** Process Termination

---
layout: reference
chapter: Ch 3 · Operations on Processes
clicks: 3
---

# Parent 與 Child 的三個選擇

<RevealTable
  :head="['面向', '可能的做法']"
  :rows="[
    ['Resource sharing', '共用所有資源、共用一部分，或完全不共用'],
    ['Execution', '同時執行，或 parent 等 child 結束才繼續'],
    ['Address space', 'Child 複製 parent，或 child 載入新的程式'],
  ]"
/>

---
layout: reference
chapter: Ch 3 · Operations on Processes
clicks: 3
---

# UNIX 建立 Process 的 System Call

<RevealTable
  :head="['System call', '功能']"
  :rows="[
    ['<code>fork()</code>', '建立 child，複製 parent 的 address space，之後兩者同時執行'],
    ['<code>execlp()</code>', '把新的 binary 載入記憶體，取代原本的程式碼'],
    ['<code>wait()</code>', 'Parent 等待其中一個 child 結束'],
  ]"
/>

`fork()` 在 child 回傳 0，在 parent 回傳 child 的 PID。

---
layout: textbook
chapter: Ch 3 · Operations on Processes
clicks: 3
---

# Child 執行 ls，Parent 等它結束

```c {all|2-3|4|5-8}
int main() {
    pid_t A = fork();
    if (A == 0) {                      /* child */
        execlp("/bin/ls", "ls", NULL);
    } else {                           /* parent */
        pid_t pid = wait(&status);
        printf("Child %d completes\n", pid);
    }
}
```

::note::

<Note :notes="['', 'fork() 在 child 回傳 0。', 'execlp() 成功後不會返回，child 的程式碼被 ls 取代。', 'Parent 在 wait() 等 child 結束，再印出它的 PID。']" />

---
layout: compare
chapter: Ch 3 · Operations on Processes
corner: 項目
left: Child 繼承
right: Child 不繼承
reveal: true
clicks: 3
rows:
  - [記憶體與檔案, Address space 的複本、開啟的 file descriptor, 無]
  - [身分, UID、GID、環境變數、目前的 directory, 新的 PID，CPU 使用時間歸 0]
  - [進行中的事, Signal 的處理設定, Pending signal、record lock、timer、asynchronous I/O]
---

# fork() 繼承的內容

---
layout: statement
chapter: Ch 3 · Operations on Processes
---

# 繼承是 fork 當下複製一份，之後各自獨立

例外是開啟的檔案：雙方的 fd 指向同一個 open file，讀寫位置是共用的。

---
layout: textbook
chapter: Ch 3 · Operations on Processes
clicks: 2
---

# fork 在迴圈中

```c {all|2-4}
int main() {
    for (int i = 0; i < 3; i++) {
        fork();
    }
    return 0;
}
```

::note::

<Note :notes="['', '每一輪所有已存在的 process 都各 fork 一次。', 'i = 0、1、2 之後依序有 2、4、8 個 process，新建的是 7 個。']" />

---
layout: definition
chapter: Ch 3 · Operations on Processes
term: Copy-on-write
kind: TERM
clicks: 1
---

fork 之後 parent 與 child 一開始共用同一份記憶體，任一方要寫入某一頁時才複製那一頁。舊的實作則是一開始就完整複製。

::example::

Child 接著執行 execlp() 時，記憶體馬上被新程式取代，事先完整複製就白費了。

---
layout: textbook
chapter: Ch 3 · Operations on Processes
clicks: 3
---

# Process Termination

<div class="deflist">
  <div v-click="1"><b>正常結束</b><span>執行完最後一個敘述或呼叫 exit()，作業系統回收記憶體、開啟的檔案與 I/O buffer。</span></div>
  <div v-click="2"><b>Abort</b><span>Parent 可以終止 child，例如 child 用的資源超過分配量，或交給它的工作已經不需要。</span></div>
  <div v-click="3"><b>Cascading termination</b><span>有些系統在 parent 結束時，也會結束它所有的 child。UNIX 則不會，child 改由 init 接管。</span></div>
</div>

---
layout: quiz
chapter: Ch 3 · Operations on Processes
question: Q2．迴圈執行 3 次 fork()，最後共有幾個 process？
clicks: 1
answer: 2
options:
  - 3 個
  - 4 個
  - 8 個
  - 7 個
---

每一輪 process 數量翻倍：2、4、8，共 2³ = 8 個，其中原本的 1 個加上新建的 7 個。
