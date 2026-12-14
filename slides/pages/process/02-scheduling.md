---
layout: section
number: 2
chapter: Ch 2 · Process Scheduling
---

# Process Scheduling

- **2.1** Scheduling Queues
- **2.2** 三種 Scheduler

---
layout: reference
chapter: Ch 2 · Process Scheduling
clicks: 3
---

# Scheduling Queues

<RevealTable
  :head="['Queue', '對應的 state', '內容']"
  :rows="[
    ['Job queue', 'New', '系統中所有的 process'],
    ['Ready queue', 'Ready', '在記憶體中、準備好等待執行的 process'],
    ['Device queue', 'Waiting', '等待某個 I/O 裝置的 process，每個裝置各一個'],
  ]"
/>

---
layout: reference
chapter: Ch 2 · Process Scheduling
clicks: 3
---

# 三種 Scheduler

<RevealTable
  :head="['Scheduler', '又稱', '負責', '執行頻率']"
  :rows="[
    ['Long-term', 'Job scheduler', '選擇哪些 process 載入記憶體，從 new 到 ready', '低，每幾分鐘一次'],
    ['Short-term', 'CPU scheduler', '選擇下一個執行的 process，從 ready 到 running', '<span style=white-space:nowrap>高，至少每 100 ms 一次</span>'],
    ['Medium-term', '無', '選擇哪些 process swap out 或 swap in', '需要釋放記憶體時'],
  ]"
/>

---
layout: definition
chapter: Ch 2 · Process Scheduling
term: Degree of Multiprogramming
kind: TERM
clicks: 1
---

同時放在記憶體中的 process 數量，由 long-term scheduler 控制。Long-term scheduler 要挑選 CPU-bound 與 I/O-bound process 的組合：全是 I/O-bound 時 ready queue 幾乎是空的，全是 CPU-bound 時 device queue 幾乎是空的。

::example::

CPU-bound process 大部分時間在計算，例如影片轉檔。I/O-bound process 大部分時間在等 I/O，例如文字編輯器。

---
layout: textbook
chapter: Ch 2 · Process Scheduling
clicks: 2
---

# Short-term Scheduler 必須有效率

<div class="deflist">
  <div v-click="1"><b>假設</b><span>每次挑選 process 花 10 ms，挑到的 process 執行 100 ms。</span></div>
  <div v-click="2"><b>Overhead</b><span>10 ms 除以 110 ms，約為 9%，CPU 有將近一成的時間花在排程上。</span></div>
</div>

---
layout: textbook
chapter: Ch 2 · Process Scheduling
clicks: 2
---

# Medium-term Scheduler

<div class="deflist">
  <div v-click="1"><b>Swap out</b><span>把 process 從記憶體移到磁碟，降低 degree of multiprogramming，釋放記憶體。</span></div>
  <div v-click="2"><b>Swap in</b><span>把之前 swap out 的 process 搬回記憶體，從中斷的地方繼續執行。</span></div>
</div>

::note::

<Note :notes="['', '', '大部分現代作業系統沒有 medium-term scheduler，因為實體記憶體足夠，或已經使用 virtual memory。']" />
