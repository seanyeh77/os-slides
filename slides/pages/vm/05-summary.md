---
layout: bento
chapter: Summary
---

# 重點整理

<Tile variant="hero" label="Demand paging" value="用到才載入">Valid-invalid bit 為 0 時 page fault</Tile>
<Tile label="Page fault" value="重新執行">讀入 page 後重新執行同一個指令</Tile>
<Tile label="EAT" value="約 8,200 ns">每 1,000 次存取 1 次 page fault</Tile>
<Tile label="Copy-on-write" value="寫入才複製">fork 之後共用 frame</Tile>
<Tile variant="accent" label="Belady" value="FIFO 9 到 10">Frame 變多，page fault 反而變多</Tile>
<Tile label="LRU" value="Stack algorithm">不會有 Belady's anomaly</Tile>
<Tile label="Second-chance" value="Clock">Reference bit 為 1 就再給一次機會</Tile>
<Tile label="Thrashing" value="D 大於 m">Suspend process 讓出 frame</Tile>

---
layout: end
chapter: End
next: File System Interface
nextNumber: 10
---

# Virtual Memory Management

- `page fault`
- `copy-on-write`
- `LRU`
- `second-chance`
- `working set`
- `thrashing`
