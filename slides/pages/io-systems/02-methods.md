---
layout: section
number: 2
chapter: Ch 2 · I/O Methods
---

# I/O Methods

- **2.1** Polling 與 Interrupt
- **2.2** Interrupt 的處理
- **2.3** Programmed I/O 與 DMA

---
layout: compare
chapter: Ch 2 · I/O Methods
corner: 項目
left: Polling
right: Interrupt
reveal: true
clicks: 3
rows:
  - [做法, 處理器定期讀取裝置的 status register, 裝置完成時主動通知處理器]
  - [CPU 的負擔, 等待時 busy-waiting，不能做其他事, 等待時可以執行其他工作]
  - [適合的情況, I/O 時間很短時，反而比 interrupt 有效率, I/O 時間長、不確定何時完成]
---

# 與裝置互動的兩種方式

---
layout: figure
chapter: Ch 2 · I/O Methods
clicks: 5
---

# CPU 與裝置的 Interrupt Handshake

<Dg :w="1400" :h="540" :steps="6" label="Six steps of an interrupt handshake between device and CPU"
  gloss="IRQ 中斷請求、save 與 restore state 保存與恢復狀態、acknowledge 確認、run handler 執行處理程式、Vector table 中斷向量表"
  :captions="[
    '裝置發出 interrupt request，簡稱 IRQ。',
    'CPU 在每個 instruction cycle 開始時檢查 interrupt request line。',
    '保存被中斷的 process 的狀態與位址。',
    'CPU 確認收到 interrupt，並在 interrupt vector table 中找到對應的 interrupt handler。',
    'CPU 從 interrupt handler 取得下一個指令並執行。',
    'Handler 執行完畢，恢復被中斷的 process。',
  ]"
  :boxes="[
    { x: 0, y: 0, w: 300, h: 540, c: 'outer', t: 'Device', at: 'top' },
    { x: 20, y: 60, w: 260, h: 56, c: 'svc', t: 'assert IRQ', hl: [1] },
    { x: 500, y: 0, w: 400, h: 540, c: 'outer', t: 'CPU', at: 'top' },
    { x: 520, y: 140, w: 360, h: 56, c: 'node', t: 'check IRQ line', from: 2, hl: [2] },
    { x: 520, y: 220, w: 360, h: 56, c: 'node', t: 'save state', from: 3, hl: [3] },
    { x: 520, y: 300, w: 360, h: 56, c: 'node', t: 'acknowledge', from: 4, hl: [4] },
    { x: 520, y: 380, w: 360, h: 56, c: 'svc', t: 'run handler', from: 5, hl: [5] },
    { x: 520, y: 460, w: 360, h: 56, c: 'node', t: 'restore state', from: 6, hl: [6] },
    { x: 1100, y: 0, w: 300, h: 540, c: 'outer', t: 'Vector table', at: 'top' },
    { x: 1120, y: 300, w: 260, h: 56, c: 'bar', t: 'handler address', from: 4, hl: [4] },
  ]"
  :lines="[
    { p: [[280, 88], [700, 88], [700, 136]], hl: [1] },
    { p: [[880, 328], [1116, 328]], from: 4, hl: [4] },
    { p: [[1250, 356], [1250, 408], [884, 408]], from: 5, hl: [5] },
  ]"
  :labels="[
    { x: 400, y: 74, t: 'IRQ', hl: [1] },
    { x: 998, y: 314, t: 'lookup', from: 4 },
  ]"
/>

---
layout: compare
chapter: Ch 2 · I/O Methods
corner: 項目
left: Maskable interrupt
right: Non-maskable interrupt
reveal: true
clicks: 2
rows:
  - [優先權, 低於目前優先權的 interrupt 要等目前的處理完, 最高優先權，永遠不會被遮蔽]
  - [用途, 一般裝置的 I/O 完成通知, 斷電、記憶體錯誤等緊急狀況]
---

# Interrupt 的優先權

---
layout: compare
chapter: Ch 2 · I/O Methods
corner: 項目
left: Programmed I/O
right: DMA
reveal: true
clicks: 3
rows:
  - [誰控制傳輸, CPU 逐一搬移資料, DMA controller，一種專用的 controller]
  - [適合, 少量資料, 大量資料的傳輸]
  - [常見組合, 搭配 polling, 搭配 memory-mapped I/O 與 interrupt]
---

# 由誰控制資料傳輸

---
layout: figure
chapter: Ch 2 · I/O Methods
clicks: 5
---

# DMA 的六個步驟

<Dg :w="1600" :h="580" :steps="6" label="Six steps of a DMA transfer from disk to a memory buffer"
  gloss="device driver 裝置驅動程式、buffer X 位於位址 X 的緩衝區、bytes 逐一傳送的資料、interrupt 中斷"
  :captions="[
    'Device driver 收到要求：把磁碟上的資料傳到記憶體位址 X 的 buffer。',
    'Device driver 通知 disk controller：傳輸 C bytes 到位址 X。',
    'Disk controller 啟動 DMA 傳輸。',
    'Disk controller 把每個 byte 送給 DMA controller。',
    'DMA controller 把 byte 寫入 buffer X，每次位址加 1、C 減 1，直到 C 為 0。',
    'C 為 0 時，DMA controller 發出 interrupt 通知 CPU 傳輸完成。整個過程 CPU 不必搬移資料。',
  ]"
  :boxes="[
    { x: 0, y: 0, w: 360, h: 200, c: 'outer', t: 'CPU', at: 'top' },
    { x: 20, y: 70, w: 320, h: 64, c: 'node', t: 'device driver', hl: [1, 2] },
    { x: 1200, y: 0, w: 400, h: 200, c: 'outer', t: 'Memory', at: 'top' },
    { x: 1220, y: 70, w: 360, h: 64, c: 'bar', t: 'buffer X', hl: [5] },
    { x: 0, y: 250, w: 1600, h: 44, c: 'bar', t: 'PCI bus' },
    { x: 420, y: 380, w: 360, h: 70, c: 'svc', t: 'DMA controller', hl: [3, 4, 5, 6] },
    { x: 900, y: 380, w: 360, h: 70, c: 'svc', t: 'Disk controller', hl: [2, 3, 4] },
    { x: 900, y: 520, w: 360, h: 60, c: 'plain', t: 'Disk', hl: [4] },
  ]"
  :lines="[
    { p: [[180, 204], [180, 246]], arrow: 'both', hl: [2] },
    { p: [[1400, 204], [1400, 246]], arrow: 'both', hl: [5] },
    { p: [[600, 298], [600, 376]], arrow: 'both', hl: [5] },
    { p: [[1080, 298], [1080, 376]], arrow: 'both', hl: [2] },
    { p: [[1080, 520], [1080, 454]], hl: [4] },
    { p: [[896, 415], [784, 415]], from: 3, hl: [3, 4] },
    { p: [[416, 430], [120, 430], [120, 204]], from: 6, hl: [6] },
  ]"
  :labels="[
    { x: 840, y: 401, t: 'bytes', from: 4 },
    { x: 136, y: 372, t: 'interrupt', a: 'start', from: 6, hl: [6] },
  ]"
/>

---
layout: quiz
chapter: Ch 2 · I/O Methods
question: Q2．以 DMA 從磁碟傳輸 4 KB 資料到記憶體，CPU 何時收到 interrupt？
clicks: 1
answer: 2
options:
  - 每傳完 1 個 byte
  - 每傳完 512 bytes
  - 計數 C 減到 0，全部傳完時
  - 不會收到 interrupt
---

DMA controller 自己搬移資料並遞減計數 C，只在 C 為 0 時發出一次 interrupt。若每個 byte 都通知 CPU，就失去 DMA 減輕 CPU 負擔的意義。
