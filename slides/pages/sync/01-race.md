---
layout: section
number: 1
chapter: Ch 1 · Race Condition
---

# Race Condition

- **1.1** Shared Data 的同時存取
- **1.2** Critical-Section Problem

---
layout: definition
chapter: Ch 1 · Race Condition
term: Shared Data
kind: TERM
clicks: 1
---

多個 process 或 thread 都能讀寫的同一份資料，例如共用記憶體中的變數。

::example::

Producer 放入 item 時把 `counter` 加 1，consumer 取出 item 時把 `counter` 減 1，兩者共用 `counter`。

---
layout: textbook
chapter: Ch 1 · Race Condition
clicks: 2
---

# 一行程式是多個指令

```asm {all|1-3|4-6}
move ax, counter    ; counter++
add  ax, 1
move counter, ax
move bx, counter    ; counter--
sub  bx, 1
move counter, bx
```

::note::

<Note :notes="['', 'counter++ 是讀出、加 1、寫回三個指令。', 'counter-- 也是三個指令，context switch 可以發生在任意兩個指令之間。']" />

---
layout: textbook
chapter: Ch 1 · Race Condition
clicks: 6
---

# Counter 初始為 5 的一種 Interleaving

<MotionCanvas src="motion/index.html" scene="race" :steps="6" />

::note::

<Note :notes="['counter++ 與 counter-- 各是 3 個指令。', 'Producer 把 counter 的 5 讀進 ax。', 'ax 加 1 成為 6，此時發生 context switch。', 'Consumer 讀到的 counter 仍是 5。', 'bx 減 1 成為 4。', 'ax 的 6 寫回 counter。', 'bx 的 4 蓋掉 6，沒有任何錯誤訊息。正確結果應為 5，換個順序也可能是 6。']" />
---
layout: definition
chapter: Ch 1 · Race Condition
term: Race Condition
kind: TERM
clicks: 1
---

多個 process 同時存取並修改 shared data，最後的結果取決於誰最後完成。

::example::

Producer 與 consumer 同時修改初始為 5 的 `counter`，結果可能是 4、5 或 6。單處理器上可以關閉 interrupt，或讓 process 不會在執行中途被換下，來避免。

---
layout: definition
chapter: Ch 1 · Race Condition
term: Critical Section
kind: CS
clicks: 1
---

每個 process 中存取 shared data、與其他 process 同時執行會出錯的程式碼。目標：一個 process 在它的 CS 中時，其他 process 不能進入它們的 CS。

::example::

`counter++` 與 `counter--` 這兩行就是 producer 與 consumer 的 critical section。

---
layout: textbook
chapter: Ch 1 · Race Condition
clicks: 4
---

# 程式的四個 Section

```c {all|2|3|4|5}
do {
    entry section;       /* get entry permission */
    critical section;    /* modify shared data */
    exit section;        /* release entry permission */
    remainder section;
} while (1);
```

::note::

<Note :notes="['', 'Entry section：取得進入 CS 的許可。', 'Critical section：修改 shared data。', 'Exit section：釋放許可。', 'Remainder section：其餘的程式。']" />

---
layout: focus
chapter: Ch 1 · Race Condition
clicks: 2
items:
  - label: 同時只有一個
    title: Mutual Exclusion
    text: Process P 在它的 CS 中時，其他 process 不能在它們的 CS 中。
  - label: 不能都卡住
    title: Progress
    text: 沒有 process 在 CS 中、且有 process 想進入時，不能無限期地延後它們的選擇。
  - label: 等待有上限
    title: Bounded Waiting
    text: 一個 process 提出要求後，其他 process 插隊進入 CS 的次數必須有上限。
---

# 解法必須滿足的三個 Requirement

---
layout: reference
chapter: Ch 1 · Race Condition
clicks: 3
---

# 判斷 Requirement 時找反例

<RevealTable
  :head="['Requirement', '要找的反例']"
  :rows="[
    ['Mutual Exclusion', '兩個 process 同時在 CS 中的 interleaving'],
    ['Progress', '沒有人在 CS，想進入的 process 卻都進不去'],
    ['Bounded Waiting', '某個 process 可以一直被別人插隊'],
  ]"
/>

找不到反例時，再說明為什麼成立。

---
layout: quiz
chapter: Ch 1 · Race Condition
question: Q1．CS 沒有人在用，兩個想進入的 process 卻都在等，違反哪一項？
clicks: 1
answer: 1
options:
  - Mutual Exclusion
  - Progress
  - Bounded Waiting
  - 都沒有違反
---

Progress 要求：沒有 process 在 CS 中、且有人想進入時，不能無限期延後。兩個都卡住正是違反 progress。

---
layout: reference
chapter: Ch 1 · Race Condition
clicks: 3
---

# 小結：Race Condition 與 Critical Section

<RevealTable
  :head="['項目', '內容']"
  :rows="[
    ['問題', '多個 process 同時存取 shared data，結果依執行順序而不同'],
    ['做法', '存取 shared data 的程式放進 critical section，前後加 entry 與 exit section'],
    ['檢查', 'Mutual exclusion、progress、bounded waiting 三項，逐項找反例'],
  ]"
/>
