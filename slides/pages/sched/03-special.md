---
layout: section
number: 3
chapter: Ch 3 · Special Scheduling Issues
---

# Special Scheduling Issues

- **3.1** Multi-Processor Scheduling
- **3.2** Multi-core Processor Scheduling
- **3.3** Real-Time Scheduling
- **3.4** Operating System Examples

---
layout: compare
chapter: Ch 3 · Special Scheduling Issues
corner: 項目
left: Asymmetric
right: Symmetric (SMP)
reveal: true
clicks: 3
rows:
  - [Scheduling, 由一個 master processor 負責, 每個 processor 自己做 scheduling]
  - [Ready queue, Master 分配工作給其他 processor, 共用一個 queue，或每個 processor 各有私有 queue]
  - [同步, 只有 master 存取 kernel 資料，不需在 processor 間同步, 多個 processor 都會修改 ready queue，需要 lock 等同步機制]
---

# Multi-Processor Scheduling

---
layout: focus
chapter: Ch 3 · Special Scheduling Issues
clicks: 2
items:
  - label: 留在原 processor
    title: Processor Affinity
    text: Process 最近用過的資料在目前 processor 的 cache 中，換到別的 processor 要重新填 cache。Soft affinity 盡量不搬，hard affinity 一定不搬。
  - label: 記憶體位置
    title: NUMA
    text: Non-Uniform Memory Access：CPU 與記憶體做在同一塊 board 上時，存取別塊 board 的記憶體較慢，所以把 process 的記憶體配置在它的 CPU 所在的 board。
  - label: 平均負載
    title: Load Balancing
    text: Push migration 把 process 從過載的 processor 推出去；pull migration 由空閒的 processor 拉進來。搬動 process 會抵消 affinity 的好處。
---

# Multi-Processor 的考量

---
layout: definition
chapter: Ch 3 · Special Scheduling Issues
term: Memory Stall
kind: TERM
clicks: 1
---

CPU 要的資料不在 cache 中 (cache miss)，必須到記憶體讀取，資料回來之前，這個 thread 無法執行下一個指令，core 只能空等。

::example::

一段程式每計算 2 個 cycle 就要讀一次記憶體，每次等 4 個 cycle：14 個 cycle 中只有 6 個 cycle 真的在計算。

---
layout: figure
chapter: Ch 3 · Special Scheduling Issues
clicks: 1
takeaway: 一個 core 配兩個 hardware thread，14 個 cycle 中計算的時間從 6 個增加到 10 個。
---

# 以 Hardware Thread 填補 Memory Stall

<DgLanes
  :rows="[
    { label: 'Thread 0', segs: [['compute', 0, 2, 'run'], ['stall', 2, 6, 'stall'], ['compute', 6, 8, 'run'], ['stall', 8, 12, 'stall'], ['compute', 12, 14, 'run']] },
    { label: 'Thread 1', segs: [['wait', 0, 2, 'idle'], ['compute', 2, 4, 'run'], ['stall', 4, 8, 'stall'], ['compute', 8, 10, 'run'], ['stall', 10, 14, 'stall']] },
    { label: 'Core', segs: [['T0', 0, 2, 'run'], ['T1', 2, 4, 'run'], ['idle', 4, 6, 'idle'], ['T0', 6, 8, 'run'], ['T1', 8, 10, 'run'], ['idle', 10, 12, 'idle'], ['T0', 12, 14, 'run']] },
  ]"
  :show="[1, 3]"
  :captions="[
    '只有一個 thread：每次 stall 的 4 個 cycle 中 core 沒有事做。',
    'Core 保存兩份 register 等執行狀態，稱為兩個 hardware thread：Thread 0 等記憶體時，core 立刻改執行 Thread 1，例如 Intel Hyper-threading。',
  ]"
/>

---
layout: figure
chapter: Ch 3 · Special Scheduling Issues
clicks: 1
takeaway: Coarse-grained 每次切換都要 flush pipeline；fine-grained 每個 cycle 輪流，切換沒有額外成本。
---

# Multithread 一個 Core 的兩種方式

<DgLanes
  :rows="[
    { label: 'Coarse', segs: [['T0', 0, 4, 'run'], ['flush', 4, 6, 'flush'], ['T1', 6, 10, 'run'], ['flush', 10, 12, 'flush'], ['T0', 12, 14, 'run']] },
    { label: 'Fine', segs: [['T0', 0, 1, 'run'], ['T1', 1, 2, 'run'], ['T0', 2, 3, 'run'], ['T1', 3, 4, 'run'], ['T0', 4, 5, 'run'], ['T1', 5, 6, 'run'], ['T0', 6, 7, 'run'], ['T1', 7, 8, 'run'], ['T0', 8, 9, 'run'], ['T1', 9, 10, 'run'], ['T0', 10, 11, 'run'], ['T1', 11, 12, 'run'], ['T0', 12, 13, 'run'], ['T1', 13, 14, 'run']] },
  ]"
  :show="[1, 2]"
  :captions="[
    'Coarse-grained：T0 遇到 memory stall 才換 T1。Pipeline 中還有 T0 執行到一半的指令，要先全部清空 (flush) 再填入 T1 的指令，這 2 個 cycle 沒有產出。',
    'Fine-grained：硬體每個 cycle 輪流發出 T0 與 T1 的指令，兩個 thread 的狀態同時保存在硬體中，切換不需要 flush。',
  ]"
/>

---
layout: compare
chapter: Ch 3 · Special Scheduling Issues
corner: 項目
left: Soft real-time
right: Hard real-time
reveal: true
clicks: 2
rows:
  - [錯過 deadline, 不希望發生，但不會立即造成嚴重後果, 造成根本性的失敗]
  - [例子, Multimedia streaming, 核電廠控制器]
---

# Real-Time：重點是趕上 Deadline，不是速度

---
layout: definition
chapter: Ch 3 · Special Scheduling Issues
term: Rate-Monotonic
kind: RM
clicks: 1
---

Fixed-priority：period 越短，priority 越高，task 的 priority 固定不變。

::example::

T1 = (4, 1)、T2 = (5, 2)、T3 = (20, 5)，格式為 (period, execution)：period 是每隔多久釋放一個新的 job，execution 是每個 job 需要的 CPU 時間，deadline 是下一個 period 開始的時間。T1 每 4 ms 要 1 ms 的 CPU；period 4 小於 5 小於 20，所以 priority T1 最高、T3 最低。

---
layout: figure
chapter: Ch 3 · Special Scheduling Issues
clicks: 4
takeaway: 使用率合計 90 %，高於 3 個 task 的上界 78 %，不保證可排程，這組仍全部趕上。
---

# Rate-Monotonic 的排程

<Gantt
  :info="{ head: ['項目', 'T1', 'T2', 'T3'], rows: [['Period (ms)', 4, 5, 20], ['Execution (ms)', 1, 2, 5], ['Priority', '最高', '中', '最低']] }"
  unit="ms"
  :segs="[['T1', 0, 1], ['T2', 1, 3], ['T3', 3, 4], ['T1', 4, 5], ['T2', 5, 7], ['T3', 7, 8], ['T1', 8, 9], ['T3', 9, 10], ['T2', 10, 12], ['T1', 12, 13], ['T3', 13, 15], ['T2', 15, 16], ['T1', 16, 17], ['T2', 17, 18], ['idle', 18, 20]]"
  :show="[3, 6, 8, 11, 15]"
  :colors="{ T1: '#6eea9e', T2: '#adf0c7', T3: '#e7e7e7' }"
  :captions="[
    '0 ms 三個 task 同時釋放：依 priority 執行 T1、T2，剩下的時間給 T3。',
    '4 ms 與 5 ms T1、T2 再次釋放，立刻搶走 CPU，T3 只能用空檔。',
    '8 ms T1 釋放並執行。9 ms 時 T2 的上一個 job 已做完、下一個要到 10 ms 才釋放，只剩 T3 可執行。',
    '10 ms T2 執行，12 ms T1 執行，13 到 15 ms T3 做完最後 2 ms，趕上 deadline 20 ms。',
    '15 ms 後只剩 T1、T2 的新 job，18 到 20 ms 閒置；RM 是固定 priority 中最佳的演算法。',
  ]"
/>

---
layout: definition
chapter: Ch 3 · Special Scheduling Issues
term: Earliest-Deadline-First
kind: EDF
clicks: 1
---

Dynamic-priority：目前 job 的 deadline 越早，priority 越高，因此同一個 task 的 priority 會隨 deadline 改變。

::example::

T1 = (2, 0.9)、T2 = (5, 2.3)，格式為 (period, execution)：period 是每隔多久釋放一個新的 job，execution 是每個 job 需要的 CPU 時間，deadline 是下一個 period 開始的時間。例如 T1 在 0 ms 釋放的 job 必須在 2 ms 前做完 0.9 ms。

---
layout: figure
chapter: Ch 3 · Special Scheduling Issues
clicks: 3
takeaway: T2 的片段依序為 1.1、1.2、1.0、1.1、0.2 ms。EDF 只看 deadline：task 不必週期性，burst 也不需固定。
---

# Earliest-Deadline-First 的排程

<Gantt
  :info="{ head: ['項目', 'T1', 'T2'], rows: [['Period (ms)', 2, 5], ['Execution (ms)', 0.9, 2.3]] }"
  :segs="[['T1', 0, 0.9], ['T2', 0.9, 2], ['T1', 2, 2.9], ['T2', 2.9, 4.1], ['T1', 4.1, 5], ['T2', 5, 6], ['T1', 6, 6.9], ['T2', 6.9, 8], ['T1', 8, 8.9], ['T2', 8.9, 9.1], ['idle', 9.1, 10]]"
  :show="[3, 5, 8, 11]"
  :colors="{ T1: '#6eea9e', T2: '#adf0c7' }"
  :captions="[
    'job 釋放時宣告 deadline。T1 的 2 較早，先執行；T2 執行到 T1 下次釋放。',
    '4 ms T1 的 deadline 是 6，T2 的 deadline 是 5，T2 先做完，T1 延後到 4.1 ms。',
    '5 ms T2 的第二個 job 釋放，deadline 10，T1 的 deadline 較早時仍先執行。',
    '9.1 ms T2 做完第二個 job，CPU 閒置。使用率 91 %，理論上限 100 %，實務上有 overhead。',
  ]"
/>

---
layout: quiz
chapter: Ch 3 · Special Scheduling Issues
question: Q4．EDF 與 Rate-Monotonic 的主要差別是什麼？
clicks: 1
answer: 2
options:
  - EDF 只能用在 soft real-time
  - Rate-Monotonic 以 deadline 決定 priority
  - EDF 的 priority 會隨 deadline 改變，RM 固定不變
  - 兩者都依 execution time 決定 priority
---

RM 依 period 給固定的 priority；EDF 每次依目前 job 的 deadline 重新決定，所以同一個 task 有時高、有時低。

---
layout: reference
chapter: Ch 3 · Special Scheduling Issues
clicks: 3
---

# Operating System Examples

<RevealTable
  :head="['系統', '做法', 'Priority 與 time quantum']"
  :rows="[
    ['Solaris', 'Priority-based multilevel feedback queue，六種 class', 'Priority 越高，time slice 越小'],
    ['Windows XP', 'Multilevel feedback queue，priority 0 到 31，同層 RR', 'Real-time class 以外 priority 會動態改變'],
    ['Linux', 'Preemptive priority，2.6 版起 kernel mode 也可被搶', '數字越小越高；O(1) scheduler 中 priority 越高則 quantum 越長'],
  ]"
/>

---
layout: compare
chapter: Ch 3 · Special Scheduling Issues
corner: 範圍
left: Real-time task
right: 其他 task
reveal: true
clicks: 2
rows:
  - [Priority 範圍, 0 到 99, 100 到 139]
  - [Priority 類型, Static, 依 interactivity 動態調整]
---

# Linux Scheduler 的兩個 Priority 範圍
