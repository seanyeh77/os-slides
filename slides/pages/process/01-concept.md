---
layout: section
number: 1
chapter: Ch 1 · Process Concept
---

# Process Concept

- **1.1** Program 與 Process
- **1.2** Process State
- **1.3** PCB 與 Context Switch

---
layout: compare
chapter: Ch 1 · Process Concept
corner: 項目
left: Program
right: Process
reveal: true
clicks: 2
rows:
  - [性質, 被動的實體, 主動的實體]
  - [位置, 存在磁碟上的執行檔, 在記憶體中執行的 program]
---

# Program 與 Process

---
layout: reference
chapter: Ch 1 · Process Concept
clicks: 2
---

# Process 的組成

<RevealTable
  :groups="[4, 2]"
  :head="['組成', '內容', '位置']"
  :rows="[
    ['Text', '程式碼', 'Process 的 address space'],
    ['Data', 'Global variable', 'Process 的 address space'],
    ['Heap', '動態配置的變數或物件', 'Process 的 address space'],
    ['Stack', 'Function 參數、return address、local variable', 'Process 的 address space'],
    ['Current activity', 'Program counter 與 register 內容', '執行時在 CPU，切換下來時存進 PCB'],
    ['Resources', '開啟的檔案等資源', 'Kernel 的資料結構'],
  ]"
/>

記憶體中由低位址到高位址依序是 text、data、heap、stack，heap 往高位址長，stack 往低位址長。

---
layout: definition
chapter: Ch 1 · Process Concept
term: Thread
kind: TERM
clicks: 1
---

又稱 lightweight process，是 CPU 使用的基本單位。同一個 process 的 thread 共用 code、data 與開啟的檔案，各自有 thread ID、program counter、register set 與 stack。

::example::

瀏覽器的一個 thread 顯示畫面，另一個 thread 從網路下載資料。

---
layout: figure
chapter: Ch 1 · Process Concept
clicks: 6
takeaway: Waiting 結束後回到 ready，要再被 dispatch 才能執行。
---

# Process 的五種 State

<DgStates :steps="7"
  :captions="[
    'New：OS 正在建立 process P，還沒有放進 ready queue。',
    'OS 接受後（admitted），P 進入 ready：什麼都不缺，只等 CPU。',
    'Scheduler 選中 P 並交出 CPU（dispatch），P 才是 running。一個 CPU core 同一時間只執行一個 process。',
    'P 要等 I/O 或某個事件時，交出 CPU，進入 waiting。',
    'I/O 完成或事件發生後，P 回到 ready，不會直接回到 running。',
    'P 再次被 dispatch。Time slice 用完等 interrupt 發生時，P 被換下來，又回到 ready。',
    'P 再次被 dispatch，做完後結束（exit），進入 terminated。',
  ]"
  :lines="{ admitted: [2, 0], dispatch: [3, 0], 'I/O wait': [4, 0], 'I/O done': [5, 0], interrupt: [6, 1], exit: [7, 1] }"
  :marks="[{ t: 'P', at: { 1: 'new', 2: { 1: 'ready' }, 3: { 1: 'running' }, 4: { 1: 'waiting' }, 5: { 1: 'ready' }, 6: { 0: 'running', 2: 'ready' }, 7: { 0: 'running', 2: 'terminated' } } }]"
/>

---
layout: definition
chapter: Ch 1 · Process Concept
term: PCB
kind: TERM
clicks: 1
---

Process control block。作業系統用 PCB 記錄每個 process 的資訊：state、program counter、CPU register、scheduling 資訊、memory-management 資訊、I/O 狀態與 accounting 資訊。PCB 之間以 pointer 串成 queue。

::example::

P0 被換下來時，它的 program counter 與 register 存進 PCB0，下次輪到它時再載入。

---
layout: definition
chapter: Ch 1 · Process Concept
term: Context Switch
kind: TERM
clicks: 1
---

Kernel 把舊 process 的狀態存進它的 PCB，再從新 process 的 PCB 載入之前儲存的狀態。這段時間系統沒有做任何有用的工作，是純粹的 overhead。

::example::

切換時間取決於記憶體速度、register 數量與硬體支援，例如 Sun UltraSPARC 有多組 register，只要更換 register file 的 pointer。

---
layout: compare
chapter: Ch 1 · Process Concept
corner: 項目
left: Mode switch
right: Context switch
reveal: true
clicks: 3
rows:
  - [發生的事, 進入 kernel 執行一段程式碼後回到同一個 process, 進入 kernel 後 scheduler 換成另一個 process]
  - [例子, getpid(), read() 時資料還沒到，process 進入 waiting]
  - [關係, 不一定伴隨 context switch, 一定伴隨 mode switch，因為只有 kernel 能換 process]
---

# Mode Switch 與 Context Switch

---
layout: quiz
chapter: Ch 1 · Process Concept
question: Q1．Process 的 I/O 完成後，會進入哪一個 state？
clicks: 1
answer: 1
options:
  - Running
  - Ready
  - New
  - Terminated
---

I/O 完成後 process 從 waiting 回到 ready，要再被 scheduler dispatch 才會 running。每個處理器同一時刻只有一個 running 的 process。
