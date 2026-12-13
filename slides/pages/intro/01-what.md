---
layout: section
number: 1
chapter: Ch 1 · What Is an Operating System
---

# What Is an Operating System

- **1.1** Computer System 的組成
- **1.2** 定義與目標

---
layout: reference
chapter: Ch 1 · What Is an Operating System
clicks: 4
---

# Computer System 的四個組成

<RevealTable
  :head="['組成', '說明']"
  :rows="[
    ['User', '使用電腦的人、機器或其他電腦'],
    ['Application', '用系統資源解決計算問題，例如 compiler、browser、text editor'],
    ['Operating system', '控制並協調硬體資源的使用'],
    ['Hardware', '提供基本的計算資源：CPU、memory、I/O device'],
  ]"
/>

---
layout: definition
chapter: Ch 1 · What Is an Operating System
term: Operating System
kind: TERM
clicks: 1
---

一套常駐的軟體，向下控制硬體，向上把硬體抽象化，提供給應用程式使用。應用程式透過作業系統提供的 API 使用硬體資源。

::example::

程式呼叫 read() 讀檔，不必知道檔案在哪一顆磁碟的哪個 sector。

---
layout: focus
chapter: Ch 1 · What Is an Operating System
clicks: 2
items:
  - label: 角度 1
    title: Resource Allocator
    text: 管理並分配 CPU、記憶體、I/O 等資源，確保效率與公平。
  - label: 角度 2
    title: Control Program
    text: 控制使用者程式與 I/O 裝置的執行，避免錯誤或不當的使用。
  - label: 角度 3
    title: Kernel
    text: 電腦上唯一一直在執行的程式，其他都是 system program 或 application program。
---

# 作業系統的三種定義角度

---
layout: definition
chapter: Ch 1 · What Is an Operating System
term: Kernel
kind: TERM
clicks: 1
---

作業系統的核心程式，擁有存取所有硬體的權限，從開機到關機都常駐在記憶體中。它不是一個獨立執行的 process：process 呼叫 system call 或發生 interrupt 時，CPU 才切到 kernel mode 執行 kernel 的程式碼。

::example::

程式呼叫 read() 時，CPU 切到 kernel mode 執行 kernel 的讀檔程式，完成後再回到程式。

---
layout: compare
chapter: Ch 1 · What Is an Operating System
corner: 項目
left: Convenience
right: Efficiency
reveal: true
clicks: 2
rows:
  - [意義, 讓電腦容易使用, 有效率地使用硬體]
  - [重視的系統, 小型 PC, 大型、多人共用的系統]
---

# 作業系統的兩個目標

---
layout: statement
chapter: Ch 1 · What Is an Operating System
---

# Convenience 與 Efficiency 有時互相衝突

早期電腦昂貴，efficiency 比較重要。

---
layout: quiz
chapter: Ch 1 · What Is an Operating System
question: Q1．下列哪一個描述最符合 kernel？
clicks: 1
answer: 2
options:
  - 開機後自動執行的第一個 user process
  - 讓使用者輸入指令的 shell
  - 常駐記憶體、在 kernel mode 執行的作業系統核心
  - 管理檔案的 application program
---

Kernel 常駐在記憶體中，發生 system call 或 interrupt 時 CPU 切到 kernel mode 執行它。它不是 user process，shell 與檔案管理程式都是在 user mode 執行的程式。
