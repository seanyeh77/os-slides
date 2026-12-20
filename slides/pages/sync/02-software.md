---
layout: section
number: 2
chapter: Ch 2 · Software Solutions
---

# Software Solutions

- **2.1** 以 turn 輪流
- **2.2** Peterson's Solution
- **2.3** Bakery Algorithm

---
layout: figure
chapter: Ch 2 · Software Solutions
clicks: 4
---

# Strict Alternation：P0 與 P1 依 turn 輪流進入 CS

<SyncCode
  :vars="[{name: 'turn', at: ['0', '0', '0', '1', '0']}]"
  :areas="['Remainder section', 'Entry section', 'Critical section']"
  :procs="[
    {name: 'P0', place: [0, 0, 2, 0, 0], info: ['', '', '', '', '']},
    {name: 'P1', place: [0, 1, 1, 2, 0], info: ['', '', '', '', ''], late: [3]},
  ]"
  :acts="['', 'P1', 'P0', ['P0', 'P1'], 'P1']"
  :captions="['只有 P0 與 P1，j 是對方。turn 初始為 0，表示輪到 P0。', 'P1 先到，但 turn 是 0，P1 只能等待，反覆檢查 turn。', 'P0 檢查 turn 為 0，輪到自己，P0 進入 CS。', 'P0 離開時把 turn 設為 1，交給 P1，P1 進入 CS。', 'P1 離開時把 turn 設回 0，又輪到 P0。']"
>

```c {1|3|3-4|3-5|5}
/* Pi; shared int turn = 0 */
do {
    while (turn != i) ;     /* entry */
        critical section;
    turn = j;               /* exit */
        remainder section;
} while (1);
```

</SyncCode>

---
layout: compare
chapter: Ch 2 · Software Solutions
corner: Requirement
left: 是否成立
right: 原因
reveal: true
clicks: 3
rows:
  - [Mutual Exclusion, 成立, turn 同時只有一個值]
  - [Progress, 不成立, 必須嚴格輪流，P1 不想進入時，P0 用完一次就再也進不去]
  - [Bounded Waiting, 成立, 對方最多先進入一次]
---

# 以 turn 輪流的分析

---
layout: figure
chapter: Ch 2 · Software Solutions
clicks: 6
---

# Peterson：P0 與 P1 同時想進入

<SyncCode
  :vars="[{name: 'flag', at: [['FALSE', 'FALSE'], ['TRUE', 'FALSE'], ['TRUE', 'TRUE'], ['TRUE', 'TRUE'], ['TRUE', 'TRUE'], ['TRUE', 'TRUE'], ['FALSE', 'TRUE']]}, {name: 'turn', at: ['0', '0', '0', '1', '0', '0', '0']}]"
  :areas="['Remainder section', 'Entry section', 'Critical section']"
  :procs="[
    {name: 'P0', place: [0, 1, 1, 1, 1, 2, 0], info: ['', '', '', '', '', '', '']},
    {name: 'P1', place: [0, 0, 1, 1, 1, 1, 2], info: ['', '', '', '', '', '', ''], late: [6]},
  ]"
  :acts="['', 'P0', 'P1', 'P0', 'P1', ['P0', 'P1'], ['P0', 'P1']]"
  :captions="['flag[i] 表示 Pi 想進入 CS，turn 表示同時想進入時由誰先。', 'P0 想進入，先把 flag[0] 設為 TRUE。', 'P1 也想進入，把 flag[1] 設為 TRUE。', 'P0 把 turn 設為 1，讓 P1 先。', 'P1 把 turn 設為 0，讓 P0 先，蓋掉 P0 寫的 1。', '對方的 flag 為 TRUE 且 turn 是對方時才等待。turn 為 0，P0 進入，P1 等待。', 'P0 離開時把 flag[0] 設為 FALSE，P1 進入 CS。']"
>

```c {1-2|4|4|5|5|6-7|6-8}
/* Pi; shared int turn = 0 */
/* shared bool flag[2] = {FALSE, FALSE} */
do {
    flag[i] = TRUE;       /* I am ready */
    turn = j;             /* let Pj go first */
    while (flag[j] && turn == j) ;
        critical section;
    flag[i] = FALSE;
        remainder section;
} while (1);
```

</SyncCode>

---
layout: focus
chapter: Ch 2 · Software Solutions
clicks: 2
items:
  - label: 晚寫的人等
    title: Mutual Exclusion
    text: 兩者都先設 flag 再寫 turn。假設 P0 較晚寫，turn 為 1，而 P1 的 flag 早已是 true，所以 P0 檢查時兩個條件都成立，必須等待。較晚寫 turn 的人一定等待，前提是 flag 先設好。
  - label: 總有一個能進
    title: Progress
    text: P1 沒準備好時 flag[1] 為 false，P0 直接進入，兩者都準備好時，turn 是哪個值就由誰進入。
  - label: 最多等一次
    title: Bounded Waiting
    text: P1 離開時把 flag[1] 設為 false，即使它立刻又想進入，也會把 turn 設為 0，讓 P0 先進入。
---

# Peterson's Solution 的證明

---
layout: textbook
chapter: Ch 2 · Software Solutions
clicks: 5
---

# 對調前兩行：turn = j 先於 flag[i] = TRUE

```c
while (flag[j] && turn == j) ;    /* Pi waits while this holds */
```

<RevealTable
  :head="['步驟', '執行者', '動作', '結果']"
  :rows="[
    ['1', 'P0', '<code>turn = 1</code>', 'turn = 1'],
    ['2', 'P1', '<code>turn = 0</code>', 'turn = 0'],
    ['3', 'P1', '<code>flag[1] = TRUE</code>', 'flag[0] 仍為 false'],
    ['4', 'P1', '檢查 <code>flag[0] && turn == 0</code>', '條件不成立，進入 CS'],
    ['5', 'P0', '<code>flag[0] = TRUE</code>，檢查 <code>flag[1] && turn == 1</code>', 'turn 為 0，也進入 CS'],
  ]"
/>

::note::

<Note :notes="['', '', '', '', '', '兩個 process 同時在 CS，mutual exclusion 被破壞，所以兩行的順序不能對調。']" />

---
layout: quiz
chapter: Ch 2 · Software Solutions
question: Q2．Peterson 中 P0 等待時，P1 離開又立刻想再進入，結果為何？
clicks: 1
answer: 2
options:
  - P1 可以一直搶先，P0 starvation
  - 兩者同時進入 CS
  - P1 會把 turn 設為 0，P0 先進入
  - 兩者都卡住
---

P1 重新進入時執行 turn = 0，覆蓋 P0 的設定，所以 P0 最多等 P1 一次，滿足 bounded waiting。

---
layout: figure
chapter: Ch 2 · Software Solutions
clicks: 4
---

# CS 包住整個迴圈：Consumer 在 CS 內等資料

<SyncCode
  :vars="[{name: 'counter', at: ['0', '0', '0', '0', '0']}]"
  :areas="['Remainder section', 'Entry section', 'Critical section']"
  :procs="[
    {name: 'Producer', place: [0, 0, 0, 1, 1], info: ['', '', '', '', '']},
    {name: 'Consumer', place: [0, 2, 2, 2, 2], info: ['', '', '', '', '']},
  ]"
  :acts="['', 'Consumer', 'Consumer', 'Producer', ['Producer', 'Consumer']]"
  :captions="['entry 與 exit section 包住整個迴圈。buffer 是空的，counter 為 0，computing() 不碰共用資料。', 'Consumer 先到，CS 沒有人，consumer 通過 entry section 進入 CS。', 'Consumer 執行 while (counter == 0)：counter 為 0，它在 CS 內反覆檢查，不會離開。', 'Producer 要放資料，但 consumer 還在 CS 內，producer 停在 entry section 等待。', 'counter 只有 producer 的 counter++ 能改，producer 卻進不了 CS。兩者互相等待，deadlock。等待條件的迴圈要放在 CS 外。']"
>

```c {1,6,8,13|8|9|1|1,4,9}
entry section;            /* producer */
    while (counter == SIZE) ;
    buffer[in] = item; in = (in + 1) % SIZE;
    counter++;
    computing();
exit section;

entry section;            /* consumer */
    while (counter == 0) ;
    item = buffer[out]; out = (out + 1) % SIZE;
    counter--;
    computing();
exit section;
```

</SyncCode>

---
layout: figure
chapter: Ch 2 · Software Solutions
clicks: 4
---

# CS 包住 counter 的更新與 computing()

<SyncCode
  :vars="[{name: 'counter', at: ['1', '2', '2', '2', '1']}]"
  :areas="['Remainder section', 'Entry section', 'Critical section']"
  :procs="[
    {name: 'Producer', place: [0, 2, 2, 2, 0], info: ['', '', '', '', '']},
    {name: 'Consumer', place: [0, 0, 0, 1, 2], info: ['', '', '', '', ''], late: [4]},
  ]"
  :acts="['', 'Producer', 'Producer', 'Consumer', ['Producer', 'Consumer']]"
  :captions="['CS 只包 counter 的更新與 computing()，等待的迴圈在 CS 外。buffer 有 1 筆資料，counter 為 1。', 'Producer 放好資料，進入 CS 執行 counter++，counter 變成 2。', 'Producer 接著在 CS 內執行 computing()。它不碰共用資料，卻仍佔著 CS。', 'Consumer 取出資料，要執行 counter--，但 producer 還在 CS 內，consumer 只能等待。', 'Producer 做完 computing() 才離開，consumer 進入 CS，counter 回到 1。結果正確，但 consumer 必須等 producer 做完 computing()，效能差。']"
>

```c {3,6,10,13|4|5|10|6,11}
while (counter == SIZE) ;     /* producer */
buffer[in] = item; in = (in + 1) % SIZE;
entry section;
    counter++;
    computing();
exit section;

while (counter == 0) ;        /* consumer */
item = buffer[out]; out = (out + 1) % SIZE;
entry section;
    counter--;
    computing();
exit section;
```

</SyncCode>

---
layout: figure
chapter: Ch 2 · Software Solutions
clicks: 3
---

# CS 只包 counter++ 與 counter--

<SyncCode
  :vars="[{name: 'counter', at: ['1', '2', '1', '1']}]"
  :areas="['Remainder section', 'Entry section', 'Critical section']"
  :procs="[
    {name: 'Producer', place: [0, 2, 0, 0], info: ['', '', '', '']},
    {name: 'Consumer', place: [0, 0, 2, 0], info: ['', '', '', ''], late: [2]},
  ]"
  :acts="['', 'Producer', ['Producer', 'Consumer'], ['Producer', 'Consumer']]"
  :captions="['CS 只包 counter++ 與 counter--。buffer 有 1 筆資料，counter 為 1。', 'Producer 放好資料，進入 CS 執行 counter++，counter 變成 2，隨即離開。', 'Producer 在 CS 外執行 computing()，同時 consumer 進入 CS 執行 counter--，counter 回到 1，不必等待。', 'Consumer 也離開 CS。兩者的 computing() 同時執行，CS 最短，concurrency 最高。']"
>

```c {3,5,10,12|4|6,11|6,13}
while (counter == SIZE) ;     /* producer */
buffer[in] = item; in = (in + 1) % SIZE;
entry section;
    counter++;
exit section;
computing();

while (counter == 0) ;        /* consumer */
item = buffer[out]; out = (out + 1) % SIZE;
entry section;
    counter--;
exit section;
computing();
```

</SyncCode>

---
layout: figure
chapter: Ch 2 · Software Solutions
clicks: 4
---

# 兩個 Producer 寫入同一格 buffer[in]

<SyncCode
  :vars="[{name: 'buffer', at: [['-', '-', '-'], ['A', '-', '-'], ['B', '-', '-'], ['B', '-', '-'], ['B', '-', '-']]}, {name: 'in', at: ['0', '0', '0', '1', '2']}, {name: 'counter', at: ['0', '0', '0', '1', '2']}]"
  :areas="['Remainder section', 'Entry section', 'Critical section']"
  :procs="[
    {name: 'Producer 1', place: [0, 0, 0, 0, 2], info: ['A', 'A', 'A', 'A', 'A'], late: [4]},
    {name: 'Producer 2', place: [0, 0, 0, 2, 0], info: ['B', 'B', 'B', 'B', 'B']},
  ]"
  :acts="['', 'Producer 1', 'Producer 2', 'Producer 2', 'Producer 1']"
  :captions="['兩個 producer 執行同一段程式，要放入的資料分別是 A 與 B。CS 只包 counter++。buffer 是空的，- 表示空格，in 與 counter 為 0。', 'Producer 1 執行 buffer[in] = item：in 為 0，A 寫入第 0 格。', 'Producer 1 還沒更新 in 就切換到 Producer 2。in 仍為 0，B 也寫入第 0 格，蓋掉 A。', 'Producer 2 更新 in 為 1，進入 CS，counter 變成 1。', 'Producer 1 繼續執行：in 變成 2，counter 變成 2，但 buffer 只有第 0 格的 B，A 不見了。有多個 producer 時，buffer[in] 與 in 也要放進 CS。']"
>

```c {4-6|2|2|3-5|2-5}
while (counter == SIZE) ;
buffer[in] = item;
in = (in + 1) % SIZE;
entry section;
    counter++;
exit section;
computing();
```

</SyncCode>

---
layout: reference
chapter: Ch 2 · Software Solutions
clicks: 0
---

# 小結：Producer 與 Consumer 的 CS 範圍

<RevealTable
  :start="-3"
  :hl="false"
  :head="['CS 包住的程式', '結果']"
  :rows="[
    ['整個迴圈，包含 <code>while (counter == 0) ;</code>', '錯誤：consumer 在 CS 內等 counter 變大，producer 進不了 CS 執行 counter++，兩者互相等待，deadlock'],
    ['<code>counter++</code> 與 <code>computing()</code>', '正確，但 computing() 不碰共用資料也佔著 CS，另一方只能等待，效能差'],
    ['只有 <code>counter++</code> 與 <code>counter--</code>', '一個 producer 與一個 consumer 時正確，concurrency 最高；多個 producer 時 buffer[in] 與 in 也要放進 CS'],
  ]"
/>

---
layout: definition
chapter: Ch 2 · Software Solutions
term: Bakery Algorithm
kind: n processes
clicks: 1
---

像麵包店抽號碼牌：進入 CS 前先拿一個號碼，號碼最小的先進入。號碼可能重複，相同時 process 編號 i 較小的先。

::example::

比較規則 (a, b) 小於 (c, d)：a 小於 c，或 a 等於 c 且 b 小於 d。例如 (6, 1) 小於 (6, 4)。

---
layout: figure
chapter: Ch 2 · Software Solutions
clicks: 6
---

# Bakery：P0 先到，P1 與 P2 同時到

<SyncCode
  :vars="[{name: 'choosing', at: [['F', 'F', 'F'], ['F', 'F', 'F'], ['F', 'T', 'T'], ['F', 'F', 'F'], ['F', 'F', 'F'], ['F', 'F', 'F'], ['F', 'F', 'F']]}, {name: 'num', at: [['0', '0', '0'], ['1', '0', '0'], ['1', '0', '0'], ['1', '2', '2'], ['1', '2', '2'], ['0', '2', '2'], ['0', '0', '2']]}]"
  :areas="['Remainder section', 'Entry section', 'Critical section']"
  :procs="[
    {name: 'P0', place: [0, 1, 1, 1, 2, 0, 0], info: ['', '', '', '', '', '', '']},
    {name: 'P1', place: [0, 0, 1, 1, 1, 2, 0], info: ['', '', '', '', '', '', ''], late: [5]},
    {name: 'P2', place: [0, 0, 1, 1, 1, 1, 2], info: ['', '', '', '', '', '', ''], late: [6]},
  ]"
  :acts="['', 'P0', ['P0', 'P1', 'P2'], ['P1', 'P2'], 'P0', ['P0', 'P1'], ['P1', 'P2']]"
  :captions="['choosing[i] 為 T 表示 Pi 正在拿號碼，num[i] 為 0 表示沒有號碼。', 'P0 拿號碼：目前最大的是 0，加 1 得到 1，拿完後 choosing[0] 回到 F。', 'P1 與 P2 同時開始拿號碼，P0 必須等它們拿完才能比較。', '兩者都看到最大號碼是 1，都拿到 2，拿完後 choosing 回到 F。', '比較 (num, i)，號碼小的先進入。(1, 0) 最小，P0 進入 CS，其他人等待。', 'P0 離開，num[0] 歸 0；P1 與 P2 號碼相同，編號小的 P1 先進入。', 'P1 離開，num[1] 歸 0，P2 進入。先拿號碼的先進入，滿足 Bounded Waiting。']"
>

```c {all|2-4|2,6|3-4|5-10|5-11|5-11}
do {
    choosing[i] = TRUE;    /* get ticket */
    num[i] = max(num[0], ..., num[n-1]) + 1;
    choosing[i] = FALSE;
    for (j = 0; j < n; j++) {
        while (choosing[j]) ;
        while (num[j] != 0 &&
               (num[j], j) < (num[i], i)) ;
    }
        critical section;
    num[i] = 0;            /* release ticket */
        remainder section;
} while (1);
```

</SyncCode>

---
layout: textbook
chapter: Ch 2 · Software Solutions
clicks: 3
---

# 少了 choosing 的問題

```c
while (num[j] != 0 && (num[j], j) < (num[i], i)) ;  /* Pi waits */
```

<RevealTable
  :head="['步驟', '狀態', '結果']"
  :rows="[
    ['1', '目前最大號碼是 5，P1 與 P4 同時拿號碼', 'num[1] 與 num[4] 都將是 6'],
    ['2', 'P4 先寫入 6，號碼 5 的 process 已離開，<br>此時 num[1] 仍是 0', '<code>num[1] != 0</code> 不成立，P4 不等 P1，進入 CS'],
    ['3', 'P1 接著寫入 6，比較 (6, 1) 小於 (6, 4)', 'P4 的號碼沒有比較小，P1 不等 P4，也進入 CS'],
  ]"
/>

::note::

<Note :notes="['', '', '', '有 choosing 時，P4 會等 P1 拿完號碼，兩者都是 6 之後才依 (num, i) 決定順序。']" />

---
layout: quiz
chapter: Ch 2 · Software Solutions
question: Q3．P2 與 P5 都拿到號碼 3，且沒有更小的號碼，誰先進入 CS？
clicks: 1
answer: 0
options:
  - P2
  - P5
  - 兩者同時進入
  - 先拿到號碼的那一個
---

(3, 2) 小於 (3, 5)：號碼相同時比較 process 編號，編號小的先進入。

---
layout: reference
chapter: Ch 2 · Software Solutions
clicks: 3
---

# 小結：三種軟體解法的異同

<RevealTable
  :head="['解法', '適用', '做法', '三個 Requirement']"
  :rows="[
    ['以 turn 輪流', '2 個 process', '輪到誰，誰進入', 'Progress 不成立'],
    ['Peterson', '2 個 process', 'flag 表示想進入，turn 讓給對方', '都成立'],
    ['Bakery', 'n 個 process', '拿號碼，小的先，相同比編號', '都成立'],
  ]"
/>
