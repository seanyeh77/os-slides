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
clicks: 3
takeaway: Waiting 結束後回到 ready，要再被 dispatch 才能執行。
---

# Process 的五種 State

<Dg :w="1500" :h="420" :steps="4" label="Five process states and their transitions"
  gloss="admitted 為建立完成，dispatch 為被選中執行，interrupt 為被中斷，I/O wait 為等待 I/O，I/O done 為 I/O 完成，exit 為結束"
  :captions="[
    '新建立的 process 先到 ready，被 scheduler dispatch 後才 running，做完就 terminated。',
    'Running 的 process 要等 I/O 或某個事件時進入 waiting。',
    'I/O 完成後回到 ready，等待下一次被 dispatch，不會直接回到 running。',
    'Time slice 用完等 interrupt 發生時，running 的 process 被換下來，回到 ready。',
  ]"
  :boxes="[
    { x: 0, y: 40, w: 220, h: 84, c: 'node', t: 'New' },
    { x: 420, y: 40, w: 220, h: 84, c: 'svc', t: 'Ready', hl: [3] },
    { x: 880, y: 40, w: 220, h: 84, c: 'bar', t: 'Running' },
    { x: 1280, y: 40, w: 220, h: 84, c: 'node', t: 'Terminated' },
    { x: 640, y: 330, w: 220, h: 84, c: 'node', t: 'Waiting', from: 2, hl: [2] },
  ]"
  :lines="[
    { p: [[222, 82], [416, 82]] },
    { p: [[642, 82], [876, 82]] },
    { p: [[1102, 82], [1276, 82]] },
    { p: [[1040, 126], [1040, 372], [864, 372]], from: 2, hl: [2] },
    { p: [[638, 372], [480, 372], [480, 128]], from: 3, hl: [3] },
    { p: [[940, 126], [940, 210], [600, 210], [600, 128]], from: 4, hl: [4] },
  ]"
  :labels="[
    { x: 319, y: 66, t: 'admitted', a: 'middle', size: 22 },
    { x: 759, y: 66, t: 'dispatch', a: 'middle', size: 22 },
    { x: 1189, y: 66, t: 'exit', a: 'middle', size: 22 },
    { x: 952, y: 360, t: 'I/O wait', a: 'middle', from: 2, size: 22 },
    { x: 559, y: 360, t: 'I/O done', a: 'middle', from: 3, size: 22 },
    { x: 770, y: 198, t: 'interrupt', a: 'middle', from: 4, size: 22 },
  ]"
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
