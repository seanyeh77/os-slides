---
layout: bento
chapter: Summary
---

# 重點整理

<Tile variant="hero" label="Thread" value="Lightweight process">共用 code、data、檔案，各自有 stack 與 register</Tile>
<Tile label="好處" value="四項">Responsiveness、sharing、multiprocessor、economy</Tile>
<Tile label="User-level" value="Library 管理">Kernel 只看到整個 process</Tile>
<Tile label="Kernel-level" value="Kernel 排程">每個 thread 可以分到不同核心</Tile>
<Tile variant="accent" label="Models" value="三種">Many-to-one、one-to-one、many-to-many</Tile>
<Tile label="Pthreads" value="pthread_create">Join 等待，detach 自動回收</Tile>
<Tile label="Cancellation" value="Deferred">在 cancellation point 安全結束</Tile>
<Tile label="Thread pool" value="重複使用">比新建快，限制 thread 總數</Tile>

---
layout: end
chapter: End
next: Process Scheduling
nextNumber: 5
---

# Multithreaded Programming

- `thread`
- `one-to-one`
- `many-to-many`
- `pthread_create`
- `thread pool`
- `upcall`
