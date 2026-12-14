---
layout: section
number: 4
chapter: Ch 4 · Hardware Protection
---

# Hardware Protection

- **4.1** Dual-Mode Operation
- **4.2** I/O Protection
- **4.3** Memory Protection
- **4.4** CPU Protection

---
layout: statement
chapter: Ch 4 · Hardware Protection
---

# 一個錯誤的程式不能讓其他程式出錯

系統資源由多個程式共用，作業系統依靠四種硬體機制保護它們。

---
layout: definition
chapter: Ch 4 · Hardware Protection
term: Dual-Mode Operation
kind: TERM
clicks: 1
---

硬體至少提供兩種執行模式：user mode 代表使用者執行，kernel mode（又稱 monitor mode）代表作業系統執行。硬體用一個 mode bit 記錄目前的模式，kernel 為 0，user 為 1。

::example::

Process 呼叫 system call 時 trap 進入 kernel mode，mode bit 由 1 變 0，執行完返回前再設回 1。

---
layout: definition
chapter: Ch 4 · Hardware Protection
term: Privileged Instruction
kind: TERM
clicks: 1
---

只能在 kernel mode 執行的指令。User mode 下執行會被 CPU 擋下並 trap 到作業系統，user program 需要時必須透過 system call 請作業系統代為執行。

::example::

I/O 指令、載入 timer、載入 base 與 limit register。

---
layout: textbook
chapter: Ch 4 · Hardware Protection
clicks: 2
---

# I/O Protection

<div class="deflist">
  <div v-click="1"><b>I/O 指令</b><span>所有 I/O 指令都是 privileged instruction，因為 I/O 裝置由所有使用者共用。</span></div>
  <div v-click="2"><b>Interrupt vector</b><span>User program 不能在 kernel mode 下取得控制權，所以 interrupt vector 本身也要受保護。</span></div>
</div>

::note::

<Note :notes="['', '', '惡意程式若把自己的位址寫進 interrupt vector，下一次 interrupt 時就會在 kernel mode 執行它。']" />

---
layout: textbook
chapter: Ch 4 · Hardware Protection
clicks: 2
---

# Base 與 Limit Register

<div class="deflist">
  <div v-click="1"><b>Base register</b><span>程式可以使用的最小實體位址。</span></div>
  <div v-click="2"><b>Limit register</b><span>合法範圍的大小。合法位址滿足 base ≤ address &lt; base + limit。</span></div>
</div>

::note::

<Note :notes="['', '', '兩個 register 只能由作業系統以 privileged instruction 載入。']" />

---
layout: figure
chapter: Ch 4 · Hardware Protection
clicks: 7
---

# 硬體檢查位址的流程

<AddrCheck
  :captions="[
    'load 的 base 是 300040，limit 是 120900，只能使用 300040 到 420939。',
    'load 讀取兩個位址。每次讀取都由硬體檢查，不經過 OS。',
    '位址不能小於 base。小於 base 時，硬體直接 trap 到 OS。',
    '位址也必須小於 base + limit，也就是 420940。',
    '兩個比較都通過，位址才送到記憶體，讀到 300040 的內容 A。',
    '第一個位址讀取成功，load 接著讀取 420940。',
    '420940 不小於 base，但是等於 base + limit，第二個比較不通過，硬體 trap 到 OS。',
    'OS 終止 load，terminal 顯示 Segmentation fault。',
  ]"
/>

---
layout: definition
chapter: Ch 4 · Hardware Protection
term: CPU Protection
kind: TERM
clicks: 1
---

防止 user program 一直不交回 CPU，例如陷入無窮迴圈。硬體提供 timer，每個 clock tick 減 1，減到 0 時發出 interrupt，作業系統就取回控制權。

::example::

Time-sharing 用 timer 讓每個程式只執行一小段時間。載入 timer 是 privileged instruction。

---
layout: quiz
chapter: Ch 4 · Hardware Protection
question: Q4．base = 300040、limit = 120900 時，下列哪一個位址不合法？
clicks: 1
answer: 3
options:
  - '300040'
  - '360000'
  - '420939'
  - '420940'
---

合法範圍是 base ≤ address < base + limit，也就是 300040 到 420939。420940 等於 base + limit，超出範圍，會 trap 到作業系統。
