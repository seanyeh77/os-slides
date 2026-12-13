---
layout: bento
chapter: Summary
---

# 重點整理

<Tile variant="hero" label="Mainframe" value="三個階段">Batch、multi-programming、time-sharing，每一階段解決上一階段的問題</Tile>
<Tile label="Batch" value="一次一個 job">CPU 等 I/O 時閒置</Tile>
<Tile label="Multi-programming" value="Utilization">I/O 與計算重疊</Tile>
<Tile variant="accent" label="Time-sharing" value="Response time">頻繁切換，使用者可以互動</Tile>
<Tile label="Parallel" value="Tightly coupled">共用記憶體，SMP 最常見</Tile>
<Tile label="Distributed" value="Loosely coupled">各自的記憶體，透過網路溝通</Tile>
<Tile label="Real-time" value="Deadline">Hard 錯過即失敗，soft 只求優先</Tile>
<Tile label="Handheld" value="資源有限">記憶體、處理器、電池、螢幕</Tile>

---
layout: end
chapter: End
next: Introduction
nextNumber: 1
---

# Historical Perspective

- `batch`
- `multi-programming`
- `time-sharing`
- `SMP`
- `NUMA`
- `real-time`
