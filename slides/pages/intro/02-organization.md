---
layout: section
number: 2
chapter: Ch 2 · System Organization
---

# Computer-System Organization

- **2.1** Device Controller
- **2.2** Polling 與 Interrupt-driven I/O
- **2.3** Interrupt 與 Trap

---
layout: textbook
chapter: Ch 2 · System Organization
clicks: 3
---

# CPU 與 Device Controller

<div class="deflist">
  <div v-click="1"><b>共用 bus</b><span>一顆以上的 CPU 與多個 device controller 透過共用的 bus 存取 shared memory，彼此可以同時執行。</span></div>
  <div v-click="2"><b>Controller</b><span>每個 device controller 負責一種裝置，有自己的 local buffer、status register 與 data register。</span></div>
  <div v-click="3"><b>資料搬移</b><span>I/O 在裝置與 controller 的 local buffer 之間進行，CPU 負責在 main memory 與 local buffer 之間搬移資料。</span></div>
</div>

::note::

<Note :notes="['', 'CPU 與裝置會競爭 memory cycle。', 'Register 是 CPU 或 controller 內部最快的小型儲存空間。', '']" />

---
layout: textbook
chapter: Ch 2 · System Organization
clicks: 2
---

# Busy-wait I/O

```c {all|4|5}
#define OUT_CHAR   0x1000   /* device data register */
#define OUT_STATUS 0x1001   /* device status register */
while (*current_char != '\0') {
    poke(OUT_CHAR, *current_char);
    while (peek(OUT_STATUS) != 0) ;   /* busy waiting */
    current_char++;
}
```

::note::

<Note :notes="['逐字輸出字串，又稱 polling。', 'poke 把字元寫進裝置的 data register。', '每寫一個字就原地讀 status register，等裝置完成：CPU 在這段時間不能做其他事。']" />

---
layout: focus
chapter: Ch 2 · System Organization
clicks: 6
items:
  - label: 步驟 1
    title: 啟動 I/O
    text: Device driver 啟動 I/O。
  - label: 步驟 2
    title: Controller 執行
    text: Device controller 開始執行 I/O。
  - label: 步驟 3
    title: CPU 做別的事
    text: CPU 繼續執行其他程式，並在每個指令之間檢查是否有 interrupt。
  - label: 步驟 4
    title: 發出 Interrupt
    text: I/O 完成或發生錯誤時，controller 發出 interrupt 訊號。
  - label: 步驟 5
    title: 交給 Handler
    text: CPU 收到 interrupt，把控制權交給 interrupt handler。
  - label: 步驟 6
    title: 處理資料
    text: Interrupt handler 處理資料後，從 interrupt 返回。
  - label: 步驟 7
    title: 回到原工作
    text: CPU 回到被中斷的工作繼續執行。
---

# Interrupt-driven I/O 的流程

---
layout: compare
chapter: Ch 2 · System Organization
corner: 項目
left: Hardware interrupt
right: Software interrupt（trap）
reveal: true
clicks: 4
rows:
  - [觸發來源, 外部硬體裝置, 正在執行的指令]
  - [時機, Asynchronous，任何時間都可能發生, Synchronous，由特定指令引發]
  - [原因, I/O 完成、timer 到期, 錯誤，或使用者請求 OS 服務]
  - [例子, 鍵盤輸入、網卡收到封包, 除以零、segmentation fault、read()]
---

# Interrupt 與 Trap

---
layout: definition
chapter: Ch 2 · System Organization
term: Interrupt Vector
kind: TERM
clicks: 1
---

以 interrupt 編號為 index 的陣列，每一格存放該 interrupt 的處理程式位址。發生編號 i 的 interrupt 時，CPU 直接跳到第 i 格記錄的位址執行。

::example::

鍵盤的 interrupt 編號為 1 時，CPU 讀出第 1 格的位址，跳到鍵盤的 interrupt service routine。

---
layout: focus
chapter: Ch 2 · System Organization
clicks: 2
items:
  - label: 機制 1
    title: 透過 Vector 跳轉
    text: Interrupt 透過 interrupt vector 把控制權交給對應的 interrupt service routine。
  - label: 機制 2
    title: 保存返回位址
    text: 必須保存被中斷指令的位址，處理完才能回到原本的位置。
  - label: 機制 3
    title: 暫停新的 Interrupt
    text: 處理一個 interrupt 時先 disable 新進來的 interrupt，避免 interrupt 遺失。
---

# Interrupt 的共同機制

---
layout: quiz
chapter: Ch 2 · System Organization
question: Q2．程式執行 read() 進入作業系統，屬於哪一種情況？
clicks: 1
answer: 1
options:
  - Hardware interrupt
  - Trap
  - Polling
  - Timer interrupt
---

read() 是 system call，由正在執行的指令刻意引發，屬於 synchronous 的 software interrupt，也就是 trap。Trap 是 user program 取得作業系統服務的唯一方式。
