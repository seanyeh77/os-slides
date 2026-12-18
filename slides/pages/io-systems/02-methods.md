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
clicks: 8
---

# CPU 與裝置的 Interrupt Handshake

<IrqRun :captions="[
  'IRQ 37 是 CPU 5 專用的磁碟 interrupt，檔案依序列出每個 CPU 的累計次數。',
  'sum 固定在 CPU 5 執行：先要求讀取 4096 bytes，不等待結果，接著計算加總。',
  'Disk controller 讀完資料後發出 interrupt request (IRQ)，附上 interrupt 編號 n。',
  'CPU 執行完目前的指令才檢查 IRQ。沒有被遮蔽 (mask) 就接受，否則保留到解除後再處理。',
  'CPU 把 flags、program counter 等狀態存入 kernel stack，之後才能回到被中斷的程式。',
  '以編號 n 為 index 查 interrupt vector table，取得 handler 的位址並跳過去執行。',
  'Interrupt handler 確認是哪個 request 完成，並通知 interrupt controller 處理結束。',
  '依相反順序恢復保存的狀態，CPU 從 cmp 繼續執行，sum 不會察覺曾被中斷。',
  '磁碟 interrupt 增加 1 次，加總結果仍然正確。',
]" />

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
  :captions="[
    'Device driver 收到要求：把磁碟上的 4096 bytes 傳到記憶體位址 X 的 buffer。',
    'Device driver 設定這次傳輸：目的位址 X、計數 C = 4096，並命令 disk controller 讀取磁碟。',
    'Disk controller 把資料讀入自己的 buffer，確認無誤後發出 DMA request。',
    'DMA controller 取得 bus 後回覆 DMA acknowledge，disk controller 送出 1 byte。',
    'DMA controller 把 byte 寫入位址 X，位址加 1、C 減 1，接著傳下一個 byte，直到 C 為 0。',
    'C 為 0 時才發出一次 interrupt，通知 CPU 傳輸完成。搬移資料的過程不需要 CPU。',
  ]"
  :boxes="[
    { x: 0, y: 0, w: 360, h: 180, c: 'outer', t: 'CPU', at: 'top' },
    { x: 20, y: 76, w: 320, h: 64, c: 'node', t: 'device driver', hl: [1, 2, 6] },
    { x: 1200, y: 0, w: 400, h: 180, c: 'outer', t: 'Memory', at: 'top' },
    { x: 1220, y: 76, w: 360, h: 64, c: 'bar', t: { 1: 'buffer X: empty', 5: 'buffer X: 1 byte', 6: 'buffer X: 4096 bytes' }, hl: [5] },
    { x: 60, y: 230, w: 1540, h: 44, c: 'bar', t: 'PCI bus' },
    { x: 360, y: 350, w: 400, h: 230, c: 'outer', t: 'DMA controller', at: 'top' },
    { x: 380, y: 410, w: 360, h: 64, c: 'svc', t: { 1: 'address', 2: 'address X', 5: 'address X + 1', 6: 'address X + 4096' }, hl: [2, 5] },
    { x: 380, y: 494, w: 360, h: 64, c: 'svc', t: { 1: 'count C', 2: 'C = 4096', 5: 'C = 4095', 6: 'C = 0' }, hl: [2, 5, 6] },
    { x: 1060, y: 350, w: 540, h: 140, c: 'outer', t: 'Disk controller', at: 'top' },
    { x: 1080, y: 410, w: 500, h: 64, c: 'svc', t: { 1: 'buffer: empty', 3: 'buffer: 4096 bytes' }, hl: [3, 4] },
    { x: 1060, y: 524, w: 540, h: 56, c: 'plain', t: 'Disk', hl: [3] },
  ]"
  :lines="[
    { p: [[180, 184], [180, 226]], arrow: 'both', hl: [2] },
    { p: [[1400, 184], [1400, 226]], arrow: 'both', hl: [5] },
    { p: [[560, 278], [560, 346]], arrow: 'both', hl: [2, 5] },
    { p: [[1330, 278], [1330, 346]], arrow: 'both', hl: [2] },
    { p: [[1330, 520], [1330, 494]], hl: [3] },
    { p: [[1056, 390], [764, 390]], from: 3, hl: [3] },
    { p: [[764, 432], [1056, 432]], from: 4, hl: [4] },
    { p: [[1056, 474], [764, 474]], from: 4, hl: [4] },
    { p: [[356, 526], [30, 526], [30, 184]], from: 6, hl: [6] },
  ]"
  :labels="[
    { x: 910, y: 376, t: 'DMA request', from: 3, hl: [3] },
    { x: 910, y: 418, t: 'DMA acknowledge', from: 4, hl: [4] },
    { x: 910, y: 460, t: '1 byte', from: 4, hl: [4] },
    { x: 48, y: 420, t: 'interrupt', a: 'start', from: 6, hl: [6] },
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

---
layout: reference
chapter: Ch 2 · I/O Methods
clicks: 3
---

# 小結：三種 I/O 方式的異同

<RevealTable
  :head="['方式', '做法', '適合']"
  :rows="[
    ['Polling', 'CPU 反覆讀取 status register', 'I/O 時間很短'],
    ['Interrupt', '裝置完成時通知 CPU，等待時 CPU 可做其他事', 'I/O 時間長、不確定何時完成'],
    ['DMA', 'DMA controller 搬移整批資料，完成後才 interrupt', '大量資料'],
  ]"
/>
