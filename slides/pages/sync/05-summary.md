---
layout: bento
chapter: Summary
---

# 重點整理

<Tile label="Critical Section" value="三個 Requirement" variant="hero">
判斷解法時逐項找反例。
</Tile>
<Tile label="兩個 Process" value="Peterson">
flag 表示想進入，turn 讓給對方。
</Tile>
<Tile label="n 個 Process" value="Bakery">
號碼小的先，相同比編號。
</Tile>
<Tile label="Semaphore" value="wait 與 signal">
負值的絕對值是等待數。
</Tile>
<Tile label="Monitor" value="x.signal()">
沒人等待時不會被記住。
</Tile>

---
layout: end
chapter: End
next: Deadlocks
nextNumber: 07
---

# Process Synchronization

- Race condition 與 critical section 的三個 requirement
- Peterson、Bakery、TestAndSet、Swap
- Semaphore、classical problems、monitor 與 atomic transaction
