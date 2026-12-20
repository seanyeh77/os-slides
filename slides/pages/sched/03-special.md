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
    'Core 保存兩份 program counter (PC) 與 register，稱為兩個 hardware thread，例如 Intel Hyper-threading。Thread 0 等記憶體時，core 改從 Thread 1 的 PC 抓指令。',
  ]"
/>

---
layout: figure
chapter: Ch 3 · Special Scheduling Issues
clicks: 7
takeaway: Coarse-grained 只在 stall 時換 thread，換之前要 flush，Memory stage 空了 3 個 cycle。
---

# Coarse-grained Multithreading：Stall 時才換 Thread

<PipeTimeline
  :rows="[
    { t: 'T0 load', start: 1, stages: 4, from: 1, miss: 5 },
    { t: 'T0 i2', start: 2, stages: 3, from: 2, flush: 6 },
    { t: 'T0 i3', start: 3, stages: 2, from: 3, flush: 6 },
    { t: 'T0 i4', start: 4, stages: 1, from: 4, flush: 6 },
    { t: 'T1 i1', start: 5, stages: 5, from: 7 },
  ]"
  :pc="[['0x100', '0x200', 'T0', 1], ['0x104', '0x200', 'T0', 2], ['0x108', '0x200', 'T0', 3], ['0x10C', '0x200', 'T0', 4], ['0x104', '0x200', 'T1', 6, 6]]"
  :gap="{ cycles: [5, 6, 7], from: 8, label: 'no output: 3 cycles' }"
  :captions="[
    'Core 有 T0 PC 與 T1 PC，有顏色的是這個 cycle Fetch 用的 PC。Fetch 從 T0 PC 的 0x100 抓 load。',
    'Load 每個 cycle 往下一個 stage：F 抓指令、D 解碼、E 執行、M 讀寫記憶體、W 寫回 register。T0 PC 加 4，抓 T0 i2。',
    'T0 i3 再晚一個 cycle，T1 PC 一直停在 0x200。',
    'Cycle 4 時 F、D、E、M 都是 T0 的指令。',
    'Cycle 4：load 在 Memory stage 發生 cache miss，要等記憶體很多個 cycle，還不能進 W。',
    '換 thread：T0 的 i2、i3、i4 丟掉 (flush)，T0 PC 退回 i2 的 0x104，Fetch 改用 T1 PC。',
    'T1 i1 在 cycle 5 才從 T1 PC 抓進 Fetch，cycle 8 到 Memory，cycle 9 寫回。',
    'Memory stage 在 cycle 5 到 7 沒有產出，共 3 個 cycle。',
  ]"
/>

---
layout: figure
chapter: Ch 3 · Special Scheduling Issues
clicks: 7
takeaway: Fine-grained 輪流抓兩個 thread 的指令，miss 時只丟掉 T0 的，Memory 只空 1 個 cycle。
---

# Fine-grained Multithreading：每個 Cycle 換 Thread

<PipeTimeline
  :rows="[
    { t: 'T0 load', start: 1, stages: 4, from: 1, miss: 5 },
    { t: 'T1 i1', start: 2, stages: 5, from: 2 },
    { t: 'T0 i2', start: 3, stages: 2, from: 3, flush: 6 },
    { t: 'T1 i2', start: 4, stages: 5, from: 4 },
    { t: 'T1 i3', start: 5, stages: 5, from: 7 },
  ]"
  :pc="[['0x100', '0x200', 'T0', 1], ['0x104', '0x200', 'T1', 2], ['0x104', '0x204', 'T0', 3], ['0x108', '0x204', 'T1', 4], ['0x104', '0x208', 'T1', 7, 7]]"
  :gap="{ cycles: [6], from: 8, label: 'no output: 1 cycle' }"
  :captions="[
    'Core 有 T0 PC 與 T1 PC，有顏色的是這個 cycle Fetch 用的 PC。Cycle 1：Fetch 用 T0 PC 抓 load。',
    'Cycle 2：Fetch 換用 T1 PC 抓 T1 i1，T0 PC 留在 0x104。兩個 thread 的指令同時在 pipeline 裡。',
    'Cycle 3：輪回 T0 PC，抓 T0 i2。每道指令帶著自己的 thread 編號。',
    'Cycle 4：輪到 T1 PC，抓 T1 i2。',
    'Cycle 4：load 在 Memory stage 發生 cache miss，要等記憶體，還不能進 W。',
    '只丟掉 T0 自己的 i2，T1 的指令不受影響，照常往下走。',
    'T0 PC 退回 i2 的 0x104 等記憶體，cycle 5 Fetch 只用 T1 PC 抓 T1 i3。',
    'Memory stage 只有 cycle 6 沒有產出（原本是 T0 i2 的位置），共 1 個 cycle。',
  ]"
/>

---
layout: figure
chapter: Ch 3 · Special Scheduling Issues
clicks: 4
takeaway: SMT 在同一個 cycle 發出兩個 thread 的指令，12 個 slot 只空 3 個，fine-grained 空 6 個。
---

# SMT：同一個 Cycle 發出兩個 Thread 的指令

<IssueSlots
  :groups="[
    { name: 'Fine-grained', from: 1, mark: 2, count: ['$\\text{empty} = 12 - 6 = 6$', 2],
      slots: [['T0 load', 'T1 i1', 'T1 i2', 'T1 i3', 'T0 i2', 'T1 i4'], ['', '', '', '', '', '']] },
    { name: 'SMT', from: 3, mark: 4, count: ['$\\text{empty} = 12 - 9 = 3$', 5],
      slots: [['T0 load', 'T1 i2', 'T1 i3', 'T1 i4', 'T0 i2', 'T0 i3'], ['T1 i1', '', '', '', 'T1 i5', 'T1 i6']] },
  ]"
  :captions="[
    '2-wide core 每個 cycle 有 2 個 slot。有顏色的 PC 是這個 cycle 有指令發出的 thread。',
    'T0 load cache miss，T0 PC 停在 0x104 到 cycle 5。Fine-grained 一個 cycle 只用一個 PC，Slot 2 全空。',
    'SMT (simultaneous multithreading)：同一個 cycle 同時用 T0 PC 與 T1 PC，例如 Intel Hyper-threading。',
    'Cycle 2 到 4 T0 在等記憶體，只有 T1 能發出，Slot 2 空著。',
    'SMT 只空 3 個 slot，是 fine-grained 的一半。',
  ]"
/>

---
layout: compare
chapter: Ch 3 · Special Scheduling Issues
corner: 項目
left: Coarse-grained
right: Fine-grained
reveal: true
clicks: 4
rows:
  - [換 thread 的時機, 發生 stall（例如 cache miss）時, 每個 cycle 輪流]
  - [Pipeline 裡的 thread, 一次只有一個, 同時有多個，指令帶 thread 編號]
  - [換 thread 的代價, Flush 後重新填滿 pipeline, 只丟掉卡住的 thread 的指令]
  - [例子中 Memory 沒有產出, 3 個 cycle（cycle 5 到 7）, 1 個 cycle（cycle 6）]
---

# Coarse-grained 與 Fine-grained 的比較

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
clicks: 3
---

Fixed-priority：period 越短，priority 越高，task 的 priority 固定不變。

::example::

<RevealTable
  class="given"
  :head="['Task', 'Period (ms)', 'Execution (ms)', 'Priority']"
  :rows="[['T1', '4', '1', '最高'], ['T2', '5', '2', '中'], ['T3', '20', '5', '最低']]"
  :num="[1, 2]"
  :keep="3"
  :start="2"
  :groups="[3]"
  :hl="false"
/>

<p v-click="2">Period：每隔多久釋放一個 job，下一個 period 開始即 deadline；execution：每個 job 要的 CPU 時間。</p>
<p v-click="3">Period 4 &lt; 5 &lt; 20，所以 T1 最高、T3 最低。</p>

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
clicks: 3
---

Dynamic-priority：目前 job 的 deadline 越早，priority 越高，因此同一個 task 的 priority 會隨 deadline 改變。

::example::

<RevealTable
  class="given"
  :head="['項目', 'T1', 'T2']"
  :rows="[['Period (ms)', '2', '5'], ['Execution (ms)', '0.9', '2.3'], ['第一個 deadline (ms)', '2', '5']]"
  :num="[1, 2]"
  :groups="[2, 0, 1]"
  :hl="false"
/>

<p v-click="2">Period：每隔多久釋放一個 job，下一個 period 開始即 deadline；execution：每個 job 要的 CPU 時間。</p>
<p v-click="3">T1 的第一個 deadline 2 ms 較早，所以 priority 較高。</p>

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
