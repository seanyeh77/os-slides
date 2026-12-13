---
layout: section
number: 2
chapter: Ch 2 · Application-OS Interface
---

# Application-OS Interface

- **2.1** System Call
- **2.2** API 與 Library
- **2.3** 傳遞參數

---
layout: definition
chapter: Ch 2 · Application-OS Interface
term: System Call
kind: TERM
clicks: 1
---

作業系統提供給執行中程式的介面。程式透過 trap 明確地向 kernel 請求服務，通常以組合語言指令的形式提供。

::example::

把檔案複製到另一個檔案，需要 open、read、write、close 等一連串 system call。

---
layout: figure
chapter: Ch 2 · Application-OS Interface
clicks: 3
takeaway: 程式呼叫的是 library，library 需要 OS 服務時才 trap 進入 kernel。
---

# 一次 System Call 的路徑

<Dg :w="1500" :h="560" :steps="4" label="printf calls write through the system call table"
  gloss="User mode 與 Kernel mode 為兩種執行模式，trap 為切換到 kernel mode，return 為返回 user mode"
  :captions="[
    '使用者程式呼叫 C library 的 printf()。',
    'Library 把 write 的編號放進 register，執行 trap，硬體切到 kernel mode。',
    'Kernel 依編號查 system call table，執行 write routine。',
    '執行完成後切回 user mode，回到 library 與程式的下一個指令。',
  ]"
  :boxes="[
    { x: 0, y: 0, w: 1500, h: 220, c: 'outer', t: 'User mode', at: 'top' },
    { x: 40, y: 80, w: 400, h: 100, c: 'svc', t: 'printf()', hl: [1] },
    { x: 560, y: 80, w: 400, h: 100, c: 'svc', t: 'C library', hl: [2] },
    { x: 0, y: 320, w: 1500, h: 240, c: 'outer', t: 'Kernel mode', at: 'top', from: 2 },
    { x: 560, y: 410, w: 400, h: 100, c: 'node', t: 'System call table', from: 2, hl: [3] },
    { x: 1060, y: 410, w: 400, h: 100, c: 'bar', t: 'write routine', from: 3, hl: [3] },
  ]"
  :lines="[
    { p: [[440, 130], [556, 130]], hl: [1] },
    { p: [[760, 180], [760, 406]], from: 2, hl: [2] },
    { p: [[960, 460], [1056, 460]], from: 3, hl: [3] },
    { p: [[1260, 410], [1260, 130], [964, 130]], from: 4, hl: [4] },
  ]"
  :labels="[
    { x: 776, y: 280, t: 'trap', a: 'start', from: 2, size: 22 },
    { x: 1276, y: 280, t: 'return', a: 'start', from: 4, size: 22 },
  ]"
/>

---
layout: reference
chapter: Ch 2 · Application-OS Interface
clicks: 1
---

# System Call 的五類

<RevealTable
  :groups="[5]"
  :hl="false"
  :head="['類別', '例子']"
  :rows="[
    ['Process control', 'Create、terminate process，allocate、free memory'],
    ['File management', 'Create、delete、open、close file'],
    ['Device management', 'Read、write、reposition device'],
    ['Information maintenance', '取得時間或日期'],
    ['Communications', 'Send、receive message'],
  ]"
/>

---
layout: definition
chapter: Ch 2 · Application-OS Interface
term: API
kind: TERM
clicks: 1
---

Application program interface。使用者大多是對 API 寫程式，而不是直接呼叫 system call，API 通常由程式語言的 library 實作，例如 C library。

::example::

Win32 API 用於 Windows，POSIX API 用於 UNIX、Linux 與 macOS，Java API 用於 JVM。

---
layout: reference
chapter: Ch 2 · Application-OS Interface
clicks: 3
---

# 一個 API 對應幾個 System Call

<RevealTable
  :head="['API', 'System call']"
  :rows="[
    ['<code>abs()</code>', '0 個，純計算'],
    ['<code>printf()</code>', '1 個，呼叫 <code>write()</code>'],
    ['<code>malloc()</code>', '不一定，需要調整 heap 大小時才呼叫 <code>brk()</code> 或 <code>mmap()</code>'],
  ]"
/>

---
layout: textbook
chapter: Ch 2 · Application-OS Interface
clicks: 3
---

# 同一個 Interface 的三種實作

```c {all|4|5|6}
printf("%d", exp2(x, y));     /* user program */
int exp2(int x, int y);       /* interface: x * 2^y */

int exp2(int x, int y) { for (int i = 0; i < y; i++) x *= 2; return x; }
int exp2(int x, int y) { return x << y; }
int exp2(int x, int y) { return HW_EXP(x, y); }
```

::note::

<Note :notes="['使用者程式只依賴 interface，換成哪一種實作都不必修改。', '實作 1：用迴圈乘 y 次 2。', '實作 2：左移 y 個 bit。', '實作 3：交給硬體指令。']" />

---
layout: focus
chapter: Ch 2 · Application-OS Interface
clicks: 2
items:
  - label: 理由 1
    title: Simplicity
    text: API 層級較高，buffering、錯誤碼等細節由 library 處理。
  - label: 理由 2
    title: Portability
    text: 同一份程式可以在支援該 API 的不同系統上編譯。
  - label: 理由 3
    title: Efficiency
    text: 不是每個功能都要進入 kernel，可以省下 mode 切換的成本。
---

# 使用 API 的理由

---
layout: reference
chapter: Ch 2 · Application-OS Interface
clicks: 3
---

# System Call 傳遞參數的三種方式

<RevealTable
  :head="['方式', '做法', '優點', '缺點']"
  :rows="[
    ['Register', '參數直接放在 register', '最快', 'Register 數量有限'],
    ['Table in memory', '參數存在記憶體中的 table，table 位址放在 register', '參數數量與大小沒有限制', '需要額外的記憶體存取'],
    ['Stack', '程式把參數 push 到 stack，作業系統再 pop 出來', '參數數量與長度沒有限制', '需要額外的記憶體存取'],
  ]"
/>

Linux 採用前兩種的組合：參數不超過 register 數量時放在 register，超過時改用 table。

---
layout: quiz
chapter: Ch 2 · Application-OS Interface
question: Q1．呼叫 abs() 會用到幾個 system call？
clicks: 1
answer: 0
options:
  - 0 個
  - 1 個
  - 2 個
  - 視參數大小而定
---

abs() 只做計算，不需要作業系統的服務，library 直接算出結果，不必進入 kernel。這也是 API 比直接呼叫 system call 有效率的原因之一。
