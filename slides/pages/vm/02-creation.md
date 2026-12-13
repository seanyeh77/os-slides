---
layout: section
number: 2
chapter: Ch 2 · Process Creation
---

# Process Creation

- **2.1** Copy-on-Write
- **2.2** Memory-Mapped Files

---
layout: definition
chapter: Ch 2 · Process Creation
term: Copy-on-Write
kind: TERM
clicks: 1
---

fork() 之後 parent 與 child 共用記憶體中相同的 frame，任一方修改某個 frame 時，才複製一份給修改的一方。複製用的 frame 來自已經清為 0 的 frame pool。

::example::

Process 1 修改 page C 時得到一份新的 copy of page C，process 2 仍用原本的 page C，page A 與 B 繼續共用。Child 接著 exec() 時完全不必複製。

---
layout: definition
chapter: Ch 2 · Process Creation
term: Memory-Mapped File
kind: TERM
clicks: 1
---

把檔案的 disk block 對應到 virtual address space，檔案一開始用 demand paging 讀入，之後的讀寫都是一般的記憶體存取，不必呼叫 read() 與 write()。

::example::

多個 process 對應同一個檔案時，共用記憶體中的 page。

---
layout: compare
chapter: Ch 2 · Process Creation
corner: 項目
left: 好處
right: 疑慮
reveal: true
clicks: 3
rows:
  - [速度, 用記憶體存取取代 system call，存取較快, 需要更多的程式設計工作]
  - [共用, 多個 process 共用同一份 page, 略過 file system call 的檢查，有 security 疑慮]
  - [一致性, 修改先留在記憶體, 寫回磁碟前系統崩潰，資料會遺失]
---

# Memory-Mapped File 的好處與疑慮
