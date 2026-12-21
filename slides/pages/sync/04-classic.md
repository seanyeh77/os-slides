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

# Bounded-Buffer：Buffer 滿時 Producer 先等 empty

<SyncCode
  :vars="[{name: 'mutex', at: ['1', '1', '0', '1', '0', '1']}, {name: 'empty', at: ['0', '-1', '-1', '0', '0', '0']}, {name: 'full', at: ['2', '2', '1', '1', '1', '2']}]"
  :areas="['Running', 'Asleep, no mutex', 'Critical section']"
  :procs="[
    {name: 'Producer', place: [0, 1, 1, 0, 2, 0], info: ['', '', '', '', '', ''], late: [3]},
    {name: 'Consumer', place: [0, 0, 2, 0, 0, 0], info: ['', '', '', '', '', '']},
  ]"
  :acts="['', 'Producer', 'Consumer', ['Producer', 'Consumer'], 'Producer', 'Producer']"
  :captions="['mutex 保護 buffer，empty 是空格數，full 是資料筆數。n 為 2 且 buffer 已滿：empty 0、full 2。', 'Producer 執行 wait(empty)：0 - 1 = -1，沒有空格，producer sleep。mutex 仍是 1，沒有被它拿走。', 'Consumer 執行 wait(full) 與 wait(mutex)：full 為 1，mutex 為 0，進入 CS 取出一筆。', 'Consumer 執行 signal(mutex) 與 signal(empty)：mutex 為 1，empty 為 0，叫醒 producer。', 'Producer 執行 wait(mutex)：減為 0，進入 CS 放入一筆。', 'Producer 執行 signal(mutex) 與 signal(full)：mutex 為 1，full 為 2。先等空格，再拿 mutex，等待時就不會擋住 consumer。']"
>

```c {1|3|9-11|12-13|4-5|6-7}
/* mutex = 1, empty = n, full = 0 */
/* producer */
wait(empty);
wait(mutex);
/* add item */
signal(mutex);
signal(full);
/* consumer */
wait(full);
wait(mutex);
/* remove item */
signal(mutex);
signal(empty);
```

</SyncCode>

---
layout: figure
chapter: Ch 4 · Classical Problems and Monitors
clicks: 4
---

# 對調兩個 wait：Producer 拿著 mutex 等 empty

<SyncCode
  :vars="[{name: 'mutex', at: ['1', '0', '0', '0', '-1']}, {name: 'empty', at: ['0', '0', '-1', '-1', '-1']}, {name: 'full', at: ['2', '2', '2', '1', '1']}]"
  :areas="['Running', 'Asleep, no mutex', 'Asleep with mutex']"
  :procs="[
    {name: 'Producer', place: [0, 0, 2, 2, 2], info: ['', '', '', '', '']},
    {name: 'Consumer', place: [0, 0, 0, 0, 1], info: ['', '', '', '', '']},
  ]"
  :acts="['', 'Producer', 'Producer', 'Consumer', ['Producer', 'Consumer']]"
  :captions="['Producer 改成先 wait(mutex) 再 wait(empty)。n 為 2 且 buffer 已滿：empty 0、full 2。', 'Producer 執行 wait(mutex)：減為 0，取得 mutex。', 'Producer 執行 wait(empty)：0 - 1 = -1，沒有空格，producer sleep。Sleep 不會釋放 mutex。', 'Consumer 執行 wait(full)：減為 1，buffer 有資料，通過。', 'Consumer 執行 wait(mutex)：0 - 1 = -1，sleep。它等 producer 執行 signal(mutex)，producer 等它執行 signal(empty)：deadlock。']"
>

```c {1|3|4|9|6,10,13}
/* mutex = 1, empty = n, full = 0 */
/* producer */
wait(mutex);
wait(empty);
/* add item */
signal(mutex);
signal(full);
/* consumer */
wait(full);
wait(mutex);
/* remove item */
signal(mutex);
signal(empty);
```

</SyncCode>

---
layout: figure
chapter: Ch 4 · Classical Problems and Monitors
clicks: 5
---

# 對調兩個 signal：Consumer 只是多等一下

<SyncCode
  :vars="[{name: 'mutex', at: ['1', '0', '0', '-1', '0', '1']}, {name: 'empty', at: ['2', '1', '1', '1', '1', '2']}, {name: 'full', at: ['0', '0', '1', '0', '0', '0']}]"
  :areas="['Running', 'Asleep, no mutex', 'Critical section']"
  :procs="[
    {name: 'Producer', place: [0, 2, 2, 2, 0, 0], info: ['', '', '', '', '', '']},
    {name: 'Consumer', place: [0, 0, 0, 1, 2, 0], info: ['', '', '', '', '', ''], late: [4]},
  ]"
  :acts="['', 'Producer', 'Producer', 'Consumer', ['Producer', 'Consumer'], 'Consumer']"
  :captions="['Producer 的 wait 順序正確，改成先 signal(full) 再 signal(mutex)。n 為 2 且 buffer 是空的。', 'Producer 執行 wait(empty) 與 wait(mutex)：empty 為 1，mutex 為 0，進入 CS 放入一筆。', 'Producer 執行 signal(full)：full 為 1，但還沒執行 signal(mutex)。', '切換到 consumer：wait(full) 通過，full 為 0；wait(mutex) 為 0 - 1 = -1，consumer sleep。', 'Producer 執行 signal(mutex)：signal 不會讓呼叫者等待，所以一定執行得到。mutex 為 0，叫醒 consumer，進入 CS。', 'Consumer 執行 signal(mutex) 與 signal(empty)：mutex 為 1，empty 為 2。結果正確，不會 deadlock。']"
>

```c {1|3-5|6|9-10|7,11|12-13}
/* mutex = 1, empty = n, full = 0 */
/* producer */
wait(empty);
wait(mutex);
/* add item */
signal(full);
signal(mutex);
/* consumer */
wait(full);
wait(mutex);
/* remove item */
signal(mutex);
signal(empty);
```

</SyncCode>

---
layout: reference
chapter: Ch 4 · Classical Problems and Monitors
clicks: 5
---

# 小結：等待時手上拿著什麼

<RevealTable
  :head="['等待的寫法', '等待時手上有什麼', '對方能不能往下執行', '結果']"
  :rows="[
    ['先 <code>wait(empty)</code>，再 <code>wait(mutex)</code>', '沒有拿 mutex', '能', '正確'],
    ['<code>pthread_cond_wait</code>', 'Sleep 前先釋放 mutex', '能', '正確'],
    ['先 <code>wait(mutex)</code>，再 <code>wait(empty)</code>', '拿著 mutex', '不能，也需要 mutex', 'Deadlock'],
    ['CS 內的 <code>while (counter == 0) ;</code>', '佔著 CS', '不能，也要進同一個 CS', 'Deadlock'],
    ['P0 先 S 後 Q，P1 先 Q 後 S', '各拿著一個 semaphore', '不能，缺的在對方手上', 'Deadlock'],
  ]"
/>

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
layout: figure
chapter: Ch 4 · Classical Problems and Monitors
clicks: 4
---

# Monitor：P0 在裡面時，P1 進不來

<SyncCode :captions="['Monitor 是高階語言的結構，把 shared data 與 procedure 包在一起，同時只有一個 process active。', 'P0 呼叫 deposit(50)：裡面沒有人，直接進入。', 'P1 呼叫 withdraw(30)：P0 還在裡面，P1 在 entry queue 等。程式裡沒有寫任何 lock。', 'P0 把 balance 改為 100 + 50 = 150 後離開，monitor 自動讓 P1 進入。', 'P1 把 balance 改為 150 − 30 = 120 後離開。兩次修改沒有交錯，結果正確。']">

<template #stage="{ s }">
  <MonitorRoom :s="s" name="Account" :data="{ name: 'balance', at: ['100', '100', '100', '150', '120'] }"
    :procs="[
      { name: 'P0', place: [0, 2, 2, 0, 0], info: ['', 'deposit(50)', 'deposit(50)', '100 + 50', ''] },
      { name: 'P1', place: [0, 0, 1, 2, 0], info: ['', '', 'withdraw(30)', 'withdraw(30)', '150 − 30'], late: [3] },
    ]"
    :acts="['', 'P0', 'P1', ['P0', 'P1'], 'P1']" />
</template>

```c {all|3,11|6,12|4,6|7}
monitor Account {
    int balance = 100;     /* shared data */
    void deposit(int n) {
        balance = balance + n;
    }
    void withdraw(int n) {
        balance = balance - n;
    }
}

/* P0 */  Account.deposit(50);
/* P1 */  Account.withdraw(30);
```

</SyncCode>

---
layout: figure
chapter: Ch 4 · Classical Problems and Monitors
clicks: 5
---

# Condition：餘額不足時，P0 在 Monitor 內等待

<SyncCode :captions="['Condition 讓 process 在 monitor 內等待：wait() 暫停自己，signal() 恢復一個等待的 process。', 'P0 呼叫 withdraw(30)，進入 monitor：balance 是 0，小於 30，不能扣款。', 'P0 執行 enough.wait()：暫停並讓出 monitor，否則 P1 無法進入存款。', 'P1 呼叫 deposit(50)：沒有人 active，進入並把 balance 加為 0 + 50 = 50。', 'P1 執行 enough.signal() 後離開，P0 才恢復，因為同時只能有一個 process active。', 'P0 從 wait() 的下一行繼續，扣款 50 − 30 = 20，離開 monitor。']">

<template #stage="{ s }">
  <MonitorRoom :s="s" name="Account" cond="enough" :data="{ name: 'balance', at: ['0', '0', '0', '50', '50', '20'] }"
    :procs="[
      { name: 'P0', place: [0, 2, 3, 3, 2, 0], info: ['', '0 < 30', 'wait()', 'wait()', 'resumed', '50 − 30'], late: [4] },
      { name: 'P1', place: [0, 0, 0, 2, 0, 0], info: ['', '', '', '0 + 50', 'signal()', ''] },
    ]"
    :acts="['', 'P0', 'P0', 'P1', ['P1', 'P0'], 'P0']" />
</template>

```c {all|4-5,13|5|8-9,14|6,10|6-7}
monitor Account {
    int balance = 0;
    condition enough;
    void withdraw(int n) {
        if (balance < n) enough.wait();
        balance = balance - n;
    }
    void deposit(int n) {
        balance = balance + n;
        enough.signal();
    }
}
/* P0 */  Account.withdraw(30);
/* P1 */  Account.deposit(50);
```

</SyncCode>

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
