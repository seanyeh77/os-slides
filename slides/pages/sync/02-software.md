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
layout: textbook
chapter: Ch 2 · Software Solutions
clicks: 4
---

# P0 與 P1 依 turn 輪流進入 CS

<MotionCanvas src="motion/index.html" scene="turn" :steps="4" />

::note::

<Note :notes="['turn 初始為 0，表示輪到 P0。', 'P1 先到，但 turn 是 0，P1 只能等待，反覆檢查 turn。', 'P0 檢查 turn 為 0，輪到自己，P0 進入 CS。', 'P0 離開時把 turn 設為 1，交給 P1，P1 進入 CS。', 'P1 離開時把 turn 設回 0，又輪到 P0。']" />

---
layout: textbook
chapter: Ch 2 · Software Solutions
clicks: 3
---

# 以 turn 輪流進入

```c {all|1|3|5}
/* Process i; shared int turn = 0; j is the other process */
do {
    while (turn != i) ;      /* entry: wait for my turn */
        critical section;
    turn = j;                /* exit: give the turn away */
        remainder section;
} while (1);
```

::note::

<Note :notes="['', '只有兩個 process：P0 與 P1。', 'turn 等於 i 才能進入 CS。', '離開時把 turn 交給對方。']" />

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
layout: textbook
chapter: Ch 2 · Software Solutions
clicks: 6
---

# Peterson：P0 與 P1 同時想進入

<MotionCanvas src="motion/index.html" scene="peterson" :steps="6" />

::note::

<Note :notes="['flag[i] 表示 Pi 想進入 CS，turn 表示同時想進入時由誰先。', 'P0 想進入，先把 flag[0] 設為 TRUE。', 'P1 也想進入，把 flag[1] 設為 TRUE。', 'P0 把 turn 設為 1，讓 P1 先。', 'P1 把 turn 設為 0，讓 P0 先，蓋掉 P0 寫的 1。', '對方的 flag 為 TRUE 且 turn 是對方時才等待。turn 為 0，所以 P0 進入 CS，P1 等待。', 'P0 離開時把 flag[0] 設為 FALSE，P1 進入 CS。']" />

---
layout: textbook
chapter: Ch 2 · Software Solutions
clicks: 4
---

# Peterson's Solution

```c {all|3|4|5|7}
/* Pi; shared int turn = 0; bool flag[2] = {false, false} */
do {
    flag[i] = TRUE;                   /* I am ready */
    turn = j;                         /* let the other go first */
    while (flag[j] && turn == j) ;
        critical section;
    flag[i] = FALSE;
        remainder section;
} while (1);
```

::note::

<Note :notes="['', 'flag[i] 為 true 表示 Pi 想進入 CS。', '先把 turn 讓給對方。', '對方沒準備好，或輪到自己時，才進入 CS。', '離開時表示自己不再需要 CS。']" />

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
layout: textbook
chapter: Ch 2 · Software Solutions
clicks: 3
---

# Producer 與 Consumer 的 CS 範圍

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 32px">

```c {2-6|2-6|5-6|5}{at:1}
while (true) {      // producer
  while (counter == SIZE) ;
  buffer[in] = item;
  in = (in + 1) % SIZE;
  counter++;
  computing();
}
```

```c {2-6|2-6|5-6|5}{at:1}
while (true) {      // consumer
  while (counter == 0) ;
  item = buffer[out];
  out = (out + 1) % SIZE;
  counter--;
  computing();
}
```

</div>

<RevealTable
  :head="['包在 CS 內的程式', '結果']"
  :rows="[
    ['整個迴圈，包含 <code>while (counter == 0) ;</code>', '錯誤：consumer 在 CS 內等資料，producer 進不了 CS，deadlock'],
    ['<code>counter++</code> 與 <code>computing()</code>', '正確，但 computing 也被鎖住，效能差'],
    ['只有 <code>counter++</code> 與 <code>counter--</code>', '只有一個 producer 與一個 consumer 時正確，concurrency 最高'],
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
layout: textbook
chapter: Ch 2 · Software Solutions
clicks: 6
---

# Bakery：P0 先到，P1 與 P2 同時到

<MotionCanvas src="motion/index.html" scene="bakery" :steps="6" />

::note::

<Note :notes="['choosing[i] 為 T 表示 Pi 正在拿號碼，num[i] 為 0 表示沒有號碼。', 'P0 拿號碼：目前最大的是 0，加 1 得到 1。', 'P1 與 P2 同時開始拿號碼，P0 必須等它們拿完才能比較。', '兩者都看到最大號碼是 1，都拿到 2，拿完後 choosing 回到 F。', '比較 (num, i)，號碼小的先進入。(1, 0) 最小，P0 進入 CS，其他人等待。', 'P0 離開，num[0] 歸 0；P1 與 P2 號碼相同，編號小的 P1 先進入。', 'P1 離開，num[1] 歸 0，P2 進入 CS。']" />

---
layout: textbook
chapter: Ch 2 · Software Solutions
clicks: 4
---

# Bakery Algorithm

```c {all|2-4|6|7|10}
do {
    choosing[i] = TRUE;                           /* get ticket */
    num[i] = max(num[0], ..., num[n-1]) + 1;
    choosing[i] = FALSE;
    for (j = 0; j < n; j++) {
        while (choosing[j]) ;
        while (num[j] != 0 && (num[j], j) < (num[i], i)) ;
    }
        critical section;
    num[i] = 0;                                   /* release ticket */
        remainder section;
} while (1);
```

::note::

<Note :notes="['', '拿號碼：目前最大的號碼加 1，拿號碼期間 choosing 為 true。', 'Pj 正在拿號碼時先等它拿完，才能比較。', '有號碼且比自己小的 process 都要先讓它進入。', '離開 CS 時把號碼歸 0。process 依 first-come, first-served 進入，滿足 bounded waiting。']" />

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
