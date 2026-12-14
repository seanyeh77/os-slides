---
layout: section
number: 1
chapter: Ch 1 · OS Services
---

# OS Services

- **1.1** 兩類服務
- **1.2** User Interface 與 Communication

---
layout: compare
chapter: Ch 1 · OS Services
corner: 類別
left: 幫助使用者
right: 維持系統效率
reveal: true
clicks: 1
rows:
  - [服務, User interface、program execution、I/O operations、file-system manipulation、communication、error detection, Resource allocation、accounting、protection and security]
---

# 作業系統提供的服務

---
layout: compare
chapter: Ch 1 · OS Services
corner: 項目
left: Protection
right: Security
reveal: true
clicks: 2
rows:
  - [防範的對象, 系統內部的 process 互相干擾, 外部的攻擊與非法存取]
  - [做法, 讓 process 彼此隔離, 驗證使用者身分]
---

# Protection 與 Security

---
layout: compare
chapter: Ch 1 · OS Services
corner: 項目
left: CLI
right: GUI
reveal: true
clicks: 2
rows:
  - [全名, Command line interface, Graphical user interface]
  - [操作方式, Shell 讀取使用者輸入的指令並執行，例如 bash, 用滑鼠、鍵盤與螢幕操作，以 icon 代表檔案與程式]
---

# 兩種 User Interface

---
layout: compare
chapter: Ch 1 · OS Services
corner: 項目
left: Message passing
right: Shared memory
reveal: true
clicks: 2
rows:
  - [做法, 透過 kernel 傳遞訊息, 兩個 process 共用同一塊記憶體]
  - [Kernel 介入, 每次 send 與 receive 都是 system call, 建立後直接讀寫，不需要 kernel]
---

# 兩種 Communication Model
