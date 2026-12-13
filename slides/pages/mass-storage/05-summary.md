---
layout: bento
chapter: Summary
---

# 重點整理

<Tile variant="hero" label="Disk scheduling" value="縮短 seek">同一組 queue：FCFS 640、SSTF 236、SCAN 236、C-SCAN 382、C-LOOK 322 個 cylinder</Tile>
<Tile label="Access time" value="三個組成">Seek time、rotational latency、transfer time</Tile>
<Tile label="Logical block" value="一維陣列">Sector 0 在最外圈，由外往內編號</Tile>
<Tile label="SSTF" value="可能 starvation">只挑最近的 request</Tile>
<Tile label="Formatting" value="三個步驟">Low-level formatting、partition、logical formatting</Tile>
<Tile variant="accent" label="Bad block" value="Sector sparing">Controller 以備用 sector 取代</Tile>
<Tile label="RAID 5" value="分散 parity">4 顆 2 TB 可用 6 TB</Tile>
<Tile label="Hybrid RAID" value="RAID 1+0">多顆故障時容錯優於 RAID 0+1</Tile>

---
layout: end
chapter: End
next: I/O Systems
nextNumber: 13
---

# Mass Storage System

- `seek time`
- `SSTF`
- `C-SCAN`
- `sector sparing`
- `RAID 5`
