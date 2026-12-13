---
layout: section
number: 3
chapter: Ch 3 · OS Structure
---

# OS Structure

- **3.1** Simple 與 Layered
- **3.2** Microkernel
- **3.3** Modular 與 Hybrid

---
layout: compare
chapter: Ch 3 · OS Structure
corner: 項目
left: User goals
right: System goals
reveal: true
clicks: 1
rows:
  - [要求, 容易使用與學習，可靠、安全、快速, 容易設計、實作與維護，可靠、沒有錯誤、有效率]
---

# 設計作業系統的兩種目標

---
layout: definition
chapter: Ch 3 · OS Structure
term: Simple Structure
kind: TERM
clicks: 1
---

只有一到兩層程式碼，沒有清楚的分層與保護。

::example::

MS-DOS 與早期 UNIX，缺點是不安全、難以擴充。

---
layout: definition
chapter: Ch 3 · OS Structure
term: Layered Structure
kind: TERM
clicks: 1
---

第 N 層只能使用第 0 到 N − 1 層提供的服務，下層不依賴上層。

::example::

從第 0 層往上逐層驗證：第 N − 1 層正常而第 N 層出錯時，錯誤一定在第 N 層，所以容易 debug。代價是要求必須逐層傳遞，效率較低，也很難決定每一層放什麼。

---
layout: definition
chapter: Ch 3 · OS Structure
term: Microkernel
kind: TERM
clicks: 1
---

把盡量多的功能從 kernel 搬到 user space，kernel 只保留最基本的功能。User space 的服務之間透過 message passing 溝通。

::example::

File system 與 device driver 各自是獨立的 process，其中一個崩潰不會拖垮 kernel。

---
layout: reference
chapter: Ch 3 · OS Structure
clicks: 2
---

# 讀一個檔案要進出 Kernel 幾次

<RevealTable
  :head="['架構', 'File system 的位置', '路徑', '進出 kernel']"
  :rows="[
    ['Monolithic', 'Kernel 內', 'App 進 kernel 讀檔，再回到 App', '2 次'],
    ['Microkernel', 'User space 的另一個 process', 'App 送 message 給 kernel，kernel 轉給 file system，回覆再經 kernel 轉回 App', '4 次'],
  ]"
  :keep="2"
/>

Microkernel 多出來的切換，就是它效能較差的原因。

---
layout: definition
chapter: Ch 3 · OS Structure
term: Modular Structure
kind: TERM
clicks: 1
---

核心元件各自獨立，透過定義好的介面溝通，需要時才載入 kernel，不必重新編譯或重新開機。大部分現代作業系統都實作 kernel module。

::example::

Linux 的 .ko 檔：插入新的網路卡時再載入它的 driver module。

---
layout: reference
chapter: Ch 3 · OS Structure
clicks: 3
---

# 三種架構的比較

<RevealTable
  :head="['架構', '元件之間如何溝通', '優點', '缺點']"
  :rows="[
    ['Layered', '只能呼叫下層', '容易 debug 與維護', '效率低、難以切層'],
    ['Microkernel', 'User space 的服務透過 message passing', '容易擴充與移植、可靠', 'Message passing 的效能成本'],
    ['Modular', 'Kernel 內透過介面直接呼叫', '彈性高、效率高、可動態載入', '模組出錯仍會影響整個 kernel'],
  ]"
/>

---
layout: definition
chapter: Ch 3 · OS Structure
term: Hybrid Structure
kind: TERM
clicks: 1
---

實際的作業系統多半結合多種架構。

::example::

macOS：Mach microkernel 負責 memory management、IPC 與 thread scheduling，BSD 部分提供 CLI、POSIX API、file system 與 networking，I/O Kit 處理 device driver，並支援動態載入的 module。

---
layout: quiz
chapter: Ch 3 · OS Structure
question: Q2．Microkernel 比 monolithic 慢的主要原因是什麼？
clicks: 1
answer: 2
options:
  - Kernel 的程式碼比較多
  - 不能動態載入 module
  - 服務之間的 message 要多次進出 kernel
  - 只能呼叫下層的服務
---

Microkernel 的服務在 user space，彼此透過 message passing 溝通，每個要求都要經 kernel 轉送，讀一個檔案要進出 kernel 4 次，monolithic 只要 2 次。只能呼叫下層是 layered 的限制。
