---
layout: section
number: 2
chapter: Ch 2 · Deadlock Prevention
---

# Deadlock Prevention

- **2.1** 破壞四個必要條件
- **2.2** Circular Wait 的證明

---
layout: textbook
chapter: Ch 2 · Deadlock Prevention
clicks: 4
---

# 逐一破壞四個條件

<RevealTable
  :head="['條件', '破壞方法', '限制']"
  :rows="[
    ['Mutual exclusion', '可共享的資源不要求 ME，例如 read-only file', '印表機等資源本質上不能共享'],
    ['Hold and wait', '執行前一次配置所有資源', 'Utilization 低，可能 starvation'],
    ['No preemption', 'Process 等待時，搶走它持有的資源', '只適用於 CPU register、memory'],
    ['Circular wait', '資源編號，只能依遞增順序要求', '要事先排好順序'],
  ]"
/>

---
layout: definition
chapter: Ch 2 · Deadlock Prevention
term: No Preemption
kind: 破壞方法的例子
clicks: 1
---

P1 要求 R1，而 R1 分配給了 P2，P2 又在等 R2。因為 P2 正在等待，可以把 R1 從 P2 搶過來交給 P1。

::example::

適用於狀態容易儲存與還原的資源，例如 CPU register 與 memory，不適用於印表機與 tape drive。

---
layout: definition
chapter: Ch 2 · Deadlock Prevention
term: Total Ordering
kind: 破壞 circular wait
clicks: 1
---

給每種資源一個編號，例如 F(tape drive) = 1、F(disk drive) = 5、F(printer) = 12。Process 只能依編號遞增的順序要求資源。

::example::

同時需要 tape drive 與 printer 的 process，必須先要 tape drive，再要 printer。

---
layout: textbook
chapter: Ch 2 · Deadlock Prevention
clicks: 3
---

# 證明：遞增順序不會形成 Circular Wait

<RevealTable
  :head="['步驟', '推論']"
  :rows="[
    ['1', '假設有 circular wait：P0 持有 R0 等 R1，P1 持有 R1 等 R2，直到 PN 持有 RN 等 R0'],
    ['2', '依規則每個 process 等的資源編號都比手上的大，得到 R0 小於 R1 小於 … 小於 RN 小於 R0'],
    ['3', 'R0 小於 R0 矛盾，所以 circular wait 不可能發生'],
  ]"
/>

---
layout: quiz
chapter: Ch 2 · Deadlock Prevention
question: Q2．規定 process 執行前一次要齊所有資源，破壞的是哪個條件？
clicks: 1
answer: 1
options:
  - Mutual exclusion
  - Hold and wait
  - No preemption
  - Circular wait
---

一開始就拿齊，執行中不會一邊持有一邊等待，代價是資源被長時間佔住，utilization 低。

---
layout: reference
chapter: Ch 2 · Deadlock Prevention
clicks: 3
---

# 小結：四種 Prevention 的異同

<RevealTable
  :head="['項目', '內容']"
  :rows="[
    ['相同', '都事先規定 process 怎麼要求資源，讓四個條件至少一個不成立，不必知道未來需求'],
    ['不同', '各破壞一個條件：可共享的資源不互斥、執行前一次要齊、等待時被搶走資源、依編號遞增要求'],
    ['代價', '限制多、資源使用率低；一次要齊還可能 starvation'],
  ]"
/>
