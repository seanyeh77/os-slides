---
layout: section
number: 4
chapter: Ch 4 · Classical Problems and Monitors
---

# Classical Problems and Monitors

- **4.1** Classical Synchronization Problems
- **4.2** Monitors
- **4.3** Atomic Transactions

---
layout: focus
chapter: Ch 4 · Classical Problems and Monitors
clicks: 2
items:
  - label: Producer-Consumer
    title: Bounded-Buffer
    text: 一組 n 個 buffer。Producer 沒有空 buffer 時等待；consumer 所有 buffer 都空時等待。
  - label: 讀與寫
    title: Readers-Writers
    text: 多個 reader 可以同時讀，writer 必須獨佔。First 版本 reader 優先；second 版本 writer 準備好後不再讓新的 reader 開始。
  - label: 5 人 5 支筷子
    title: Dining-Philosophers
    text: 每人在思考與吃飯之間切換，吃飯需要左右兩支筷子，一次拿一支。五人同時拿起左邊的筷子就會 deadlock。
---

# 測試同步機制的三個問題

---
layout: figure
chapter: Ch 4 · Classical Problems and Monitors
clicks: 5
---

# First Readers-Writers：R1 先讀，W 與 R2 後到

<SyncCode
  :vars="[{name: 'readcount', at: ['0', '1', '1', '2', '1', '0']}, {name: 'wrt', at: ['1', '0', '0', '0', '0', '0']}]"
  :areas="['Not accessing', 'Waiting on wrt', 'Accessing data']"
  :procs="[
    {name: 'R1', place: [0, 2, 2, 2, 0, 0], info: ['', '', '', '', '', '']},
    {name: 'W', place: [0, 0, 1, 1, 1, 2], info: ['', '', '', '', '', ''], late: [5]},
    {name: 'R2', place: [0, 0, 0, 2, 2, 0], info: ['', '', '', '', '', '']},
  ]"
  :acts="['', 'R1', 'W', 'R2', 'R1', ['R2', 'W']]"
  :captions="['readcount 是正在讀的 reader 數，由 mutex 保護；wrt 為 1 表示資料沒有人使用。', 'R1 是第一個 reader：readcount 加為 1，並對 wrt 執行 wait，wrt 減為 0。', 'W 也對 wrt 執行 wait，但 wrt 為 0，W 只能等待。', 'R2 不是第一個 reader，不用碰 wrt：readcount 加為 2，直接進來讀，排在 W 前面。', 'R1 離開，readcount 減為 1。只要一直有 reader，它不會回到 0，W 可能 starvation。', 'R2 是最後一個 reader：readcount 歸 0，signal 把 wrt 加為 1，W 取得 wrt 開始寫。']"
>

```c {1-2|6-9|4|6-9|10-12|4,10-12}
/* shared: semaphore wrt = 1, mutex = 1 */
/* shared: int readcount = 0 */
Writer:
    wait(wrt);  /* write */  signal(wrt);
Reader:
    wait(mutex);  readcount++;
    if (readcount == 1) wait(wrt);
    signal(mutex);
    /* read */
    wait(mutex);  readcount--;
    if (readcount == 0) signal(wrt);
    signal(mutex);
```

</SyncCode>

---
layout: statement
chapter: Ch 4 · Classical Problems and Monitors
---

# Semaphore 的正確性依賴程式設計者

每個 process 都必須在正確的位置、以正確的順序呼叫 wait 與 signal，一處錯誤就會破壞同步。

---
layout: definition
chapter: Ch 4 · Classical Problems and Monitors
term: Monitor
kind: TERM
clicks: 1
---

高階語言的結構，把 shared data 與操作它的 procedure 包在一起，類似 class。Monitor 保證同一時間只有一個 process 在 monitor 內 active。

::example::

Procedure 只能存取 monitor 內的變數與自己的參數。Concurrent Pascal、C#、Java 都有類似的設計。

---
layout: definition
chapter: Ch 4 · Classical Problems and Monitors
term: Condition
kind: monitor 內的等待
clicks: 1
---

宣告 `condition x;` 讓 process 在 monitor 內等待。`x.wait()` 暫停呼叫者；`x.signal()` 恰好恢復一個被暫停的 process，沒有人等待時沒有效果。

::example::

哲學家拿不到筷子時執行 `self[i].wait()`，鄰居放下筷子後以 `self[i].signal()` 叫醒他。

---
layout: compare
chapter: Ch 4 · Classical Problems and Monitors
corner: 情況
left: Monitor x.signal()
right: Semaphore signal()
reveal: true
clicks: 2
rows:
  - [有 process 在等, 恢復其中一個, value 加 1，並叫醒一個]
  - [沒有 process 在等, 沒有效果，不會被記住, value 仍加 1，之後的 wait 可直接通過]
---

# 兩種 signal 的差異

---
layout: figure
chapter: Ch 4 · Classical Problems and Monitors
clicks: 5
---

# Dining Philosophers 的 Monitor

<SyncCode :captions="['每兩人之間一支筷子，吃飯需要左右兩支。state[5] 記錄狀態，self[5] 是 condition。', 'P1 呼叫 pickup(1)：鄰居 P0 與 P2 都沒在吃，一次拿起兩支筷子，變 eating。', 'P2 呼叫 pickup(2)：鄰居 P1 在吃，一支都不拿就 self[2].wait()，所以不會 deadlock。', 'P1 呼叫 putdown(1)：放回筷子，變 thinking，並用 test 檢查左右鄰居能不能吃。', 'test(2) 成立：先設為 eating 再 signal 叫醒 P2，醒來不用再檢查，所以用 if。', 'P2 呼叫 putdown(2)：全部回到 thinking。']">

<template #stage="{ s }">
  <DiningTable :s="s" :states="[['thinking', 'thinking', 'thinking', 'thinking', 'thinking'], ['thinking', 'eating', 'thinking', 'thinking', 'thinking'], ['thinking', 'eating', 'hungry', 'thinking', 'thinking'], ['thinking', 'thinking', 'hungry', 'thinking', 'thinking'], ['thinking', 'thinking', 'eating', 'thinking', 'thinking'], ['thinking', 'thinking', 'thinking', 'thinking', 'thinking']]" :now="[[], [1], [2], [1], [2], [2]]" />
</template>

```c {all|2,10-13|2-3|6-7|10-13|6-7}
void pickup(int i) {
    state[i] = hungry;  test(i);
    if (state[i] != eating) self[i].wait();
}
void putdown(int i) {
    state[i] = thinking;
    test((i + 4) % 5);  test((i + 1) % 5);
}
void test(int i) {
    if (state[i] == hungry &&
        state[(i + 4) % 5] != eating &&
        state[(i + 1) % 5] != eating)
        { state[i] = eating; self[i].signal(); }
}
```

</SyncCode>

---
layout: compare
chapter: Ch 4 · Classical Problems and Monitors
corner: 項目
left: Synchronized method
right: Synchronized statement
reveal: true
clicks: 2
rows:
  - [對應, Monitor, Mutex lock]
  - [Lock, 被呼叫的 method 所屬的物件, 指定的物件，只鎖住一個區塊]
---

# Java 的同步工具

---
layout: quiz
chapter: Ch 4 · Classical Problems and Monitors
question: Q5．沒有 process 在等待時呼叫 monitor 的 x.signal()，會怎樣？
clicks: 1
answer: 2
options:
  - x 的值加 1
  - 下一個 x.wait() 直接通過
  - 沒有任何效果
  - 產生錯誤
---

Monitor 的 signal 不會被記住；semaphore 的 signal 則一定把 value 加 1。

---
layout: definition
chapter: Ch 4 · Classical Problems and Monitors
term: Atomic Transaction
kind: TERM
clicks: 1
---

執行單一邏輯功能的一組操作，要嗎全部完成 (commit)，要嗎完全不發生 (abort 後 roll back，復原所有修改)。

::example::

轉帳：從 A 扣款與存入 B 必須一起成功，中途失敗時，A 的扣款也要復原。

---
layout: focus
chapter: Ch 4 · Classical Problems and Monitors
clicks: 1
items:
  - label: 記錄修改
    title: Write-ahead Logging
    text: 每次 write 先在 stable storage 記下 transaction、資料名稱、舊值與新值，以及 Ti starts、Ti commits。故障後，有 commits 的 transaction 做 redo 套用新值，沒有的做 undo 回到舊值。Stable storage 的內容在故障後仍然保留。
  - label: 縮短 Recovery
    title: Checkpoint
    text: 定期把 log 與修改過的資料寫入 stable storage，再寫一筆 checkpoint 記錄。Recovery 只需處理最後一個 checkpoint 時尚未完成，以及之後才開始的 transaction。
---

# Log-Based Recovery

---
layout: textbook
chapter: Ch 4 · Classical Problems and Monitors
clicks: 2
---

# 故障後依 Log 決定 Undo 或 Redo

```text {all|1-3|4-5}{at:1}
<T1 starts>
<T1, A, 100, 50>     transaction, data, old value, new value
<T1 commits>
<T2 starts>
<T2, B, 7, 9>        crash after this record
```

<RevealTable
  :head="['Transaction', 'Log 中的記錄', '動作', '結果']"
  :rows="[
    ['T1', '有 starts，有 commits', 'redo：寫入新值', 'A = 50'],
    ['T2', '有 starts，沒有 commits', 'undo：寫回舊值', 'B = 7'],
  ]"
/>

::note::

<Note :notes="['', 'Commit 時新值可能只在 memory，還沒寫入 stable storage，所以已 commit 的也要 redo。', 'T2 沒有完成，必須當作完全沒發生。']" />

---
layout: compare
chapter: Ch 4 · Classical Problems and Monitors
corner: 項目
left: Semaphore
right: Monitor
reveal: true
clicks: 4
rows:
  - ['互斥', '程式設計者自己在 CS 前後呼叫 wait 與 signal', '同一時間只有一個 process 在 monitor 內 active']
  - ['正確性', '依賴程式設計者，順序寫錯就出錯', '互斥由 monitor 保證']
  - ['沒有 process 在等時 signal', 'Value 仍加 1，之後的 wait 可直接通過', '<code>x.signal()</code> 沒有效果，不會被記住']
  - ['相同', '都能解 classical problems，例如 readers-writers 與 dining philosophers']
---

# 小結：Semaphore 與 Monitor 的異同
