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
clicks: 7
---

# 一次 System Call 的路徑

<SysCall
  :captions="[
    'hello 先呼叫 printf()，再呼叫兩個會失敗的 system call。',
    'strace 把 write 等 system call 記錄到 log，hello 結束後由 cat 顯示。第一個是 printf()。',
    'C library 把 write 的編號 1 與參數放進 register，再執行 trap 指令，硬體切換到 kernel mode。',
    'Kernel 以編號 1 查 system call table，找到 write routine。編號不在 table 中時，直接回傳錯誤。',
    'write routine 先檢查參數：fd 必須已開啟而且可以寫入，buffer 必須在 hello 的記憶體中。',
    '檢查通過，才把 buffer 的 6 bytes 寫到 fd 1，也就是 terminal。',
    '回傳值放進 register，硬體切換回 user mode，從 trap 的下一個指令繼續執行。',
    'printf() 得到 6，代表寫出 6 bytes。fd 9 沒有開啟，參數檢查失敗，回傳 EBADF。編號 999（0x3e7）不在 system call table 中，回傳 ENOSYS。',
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
    ['<code>printf()</code>', '不一定，內容先放進 buffer，需要輸出時才呼叫 <code>write()</code>'],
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
