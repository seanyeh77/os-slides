---
layout: section
number: 3
chapter: Ch 3 · Kernel I/O Subsystem
---

# Kernel I/O Subsystem

- **3.1** I/O Services
- **3.2** Blocking 與 Nonblocking I/O
- **3.3** I/O Request 的生命週期
- **3.4** 效能

---
layout: focus
chapter: Ch 3 · Kernel I/O Subsystem
clicks: 5
items:
  - label: 服務 1
    title: I/O Scheduling
    text: 調整 I/O queue 中 request 的順序以提升效能，例如 disk scheduling。
  - label: 服務 2
    title: Buffering
    text: 資料在裝置之間傳輸時先暫存在記憶體，用來處理速度不同、傳輸單位大小不同，以及支援 copy semantics。
  - label: 服務 3
    title: Caching
    text: 以較快的記憶體保存資料的複本，是提升效能的關鍵。Cache 永遠只是複本。
  - label: 服務 4
    title: Spooling
    text: 先保存要輸出到某個裝置的資料，例如印表機不能交錯列印多個檔案，就把每個檔案依序送出。
  - label: 服務 5
    title: Error Handling
    text: I/O 發生錯誤時處理錯誤，例如 SCSI 裝置會回傳詳細的錯誤資訊。
  - label: 服務 6
    title: I/O Protection
    text: I/O 指令都是 privileged instruction，使用者程式必須透過系統呼叫請 OS 執行。
---

# Kernel 提供的 I/O 服務

---
layout: compare
chapter: Ch 3 · Kernel I/O Subsystem
corner: 項目
left: Buffer
right: Cache
reveal: true
clicks: 2
rows:
  - [保存的資料, 可能是資料唯一的一份, 永遠是另一處資料的複本]
  - [目的, 處理速度與傳輸單位的差異, 加快之後的存取]
---

# Buffer 與 Cache 的差異

---
layout: statement
chapter: Ch 3 · Kernel I/O Subsystem
---

# UNIX 把所有 I/O 裝置當成檔案

Kernel 以同一套 open-file table 管理一般檔案、socket 與各種裝置，每個 entry 再指向對應的讀寫函式。Kernel 另有一張 device-status table，記錄每個裝置的狀態與等待中的 request。

---
layout: compare
chapter: Ch 3 · Kernel I/O Subsystem
corner: 項目
left: Blocking I/O
right: Nonblocking I/O
reveal: true
clicks: 3
rows:
  - [行為, Process 暫停，直到 I/O 完成, 立即回傳，回傳值為已讀寫的 byte 數]
  - [優缺點, 容易使用與理解，但有些情況不夠用, 可以邊等 I/O 邊做其他事，常以 multi-threading 實作]
  - [用於, Synchronous 的通訊與 I/O, Asynchronous 的通訊與 I/O]
---

# Blocking 與 Nonblocking I/O

---
layout: figure
chapter: Ch 3 · Kernel I/O Subsystem
clicks: 6
---

# 一個 I/O Request 的生命週期

<Dg :w="900" :h="540" :steps="7" label="Life cycle of a read request from process to device and back"
  gloss="command 命令、interrupt 中斷、data 資料、Interrupt handler 中斷處理程式"
  :captions="[
    'Process 對已開啟的檔案發出 read 系統呼叫。',
    'Kernel I/O subsystem 判斷資料是否已在 buffer 中，若已在就直接回傳，否則把 request 交給 device driver。',
    'Device driver 處理 request，對 device controller 發出命令，並把 process 加入等待。',
    'Device controller 操作硬體完成 I/O，完成後發出 interrupt。',
    'Interrupt handler 收到 interrupt，通知 device driver。',
    'Device driver 判斷是哪個 request 完成，通知 kernel I/O subsystem。',
    'Kernel 把資料或回傳碼交給 process，process 從等待中恢復執行。',
  ]"
  :boxes="[
    { x: 60, y: 0, w: 760, h: 60, c: 'plain', t: 'User process', hl: [1, 7] },
    { x: 60, y: 96, w: 760, h: 60, c: 'svc', t: 'Kernel I/O subsystem', hl: [2, 6, 7] },
    { x: 60, y: 192, w: 760, h: 60, c: 'svc', t: 'Device driver', hl: [3, 6] },
    { x: 60, y: 288, w: 760, h: 60, c: 'node', t: 'Device controller', hl: [4] },
    { x: 60, y: 384, w: 760, h: 60, c: 'node', t: 'Interrupt handler', hl: [5] },
    { x: 60, y: 480, w: 760, h: 60, c: 'bar', t: 'Device', hl: [4] },
  ]"
  :lines="[
    { p: [[360, 60], [360, 92]], hl: [1] },
    { p: [[360, 156], [360, 188]], from: 2, hl: [2] },
    { p: [[360, 252], [360, 284]], from: 3, hl: [3] },
    { p: [[820, 318], [880, 318], [880, 510], [824, 510]], from: 4, hl: [4] },
    { p: [[440, 480], [440, 448]], from: 5, hl: [5] },
    { p: [[60, 414], [20, 414], [20, 222], [56, 222]], from: 6, hl: [6] },
    { p: [[520, 192], [520, 160]], from: 6, hl: [6] },
    { p: [[520, 96], [520, 64]], from: 7, hl: [7] },
  ]"
  :labels="[
    { x: 390, y: 84, t: 'read', a: 'start' },
    { x: 390, y: 276, t: 'command', a: 'start', from: 3 },
    { x: 460, y: 472, t: 'interrupt', a: 'start', from: 5 },
    { x: 540, y: 88, t: 'data', a: 'start', from: 7 },
  ]"
/>

---
layout: reference
chapter: Ch 3 · Kernel I/O Subsystem
clicks: 4
---

# I/O 影響系統效能的原因

<RevealTable
  :head="['原因', '說明']"
  :rows="[
    ['執行 driver', 'CPU 要執行 device driver 的程式碼'],
    ['Context switch', '頻繁切換會加重 CPU 與 hardware cache 的負擔'],
    ['資料複製', 'Controller 與記憶體之間搬移資料會佔用 memory bus'],
    ['Interrupt', '處理 interrupt 的成本相對高，I/O 時間很短時 busy-waiting 反而更有效率'],
  ]"
/>

---
layout: focus
chapter: Ch 3 · Kernel I/O Subsystem
clicks: 4
items:
  - label: 方法 1
    title: 減少 Context Switch
    text: 例如網路傳輸造成大量 interrupt 與 context switch 時，盡量合併處理。
  - label: 方法 2
    title: 減少資料複製
    text: 避免資料在 kernel 與使用者記憶體之間來回複製。
  - label: 方法 3
    title: 減少 Interrupt
    text: 使用大量一次的傳輸、較聰明的 controller，或改用 polling。
  - label: 方法 4
    title: 使用 DMA
    text: 讓 DMA controller 搬移資料，CPU 不必逐一處理。
  - label: 方法 5
    title: 平衡各元件
    text: 兼顧 CPU、記憶體、bus 與 I/O 的效能，才能得到最高的 throughput。
---

# 提升 I/O 效能的方法

---
layout: quiz
chapter: Ch 3 · Kernel I/O Subsystem
question: Q3．多個 process 同時列印，印表機不能交錯列印，kernel 用哪一種服務處理？
clicks: 1
answer: 2
options:
  - Caching
  - Buffering
  - Spooling
  - Error handling
---

Spooling 先把每個 process 的輸出各自存起來，再依序送到印表機。Buffering 處理的是速度與傳輸單位的差異，caching 保存的是資料的複本。
