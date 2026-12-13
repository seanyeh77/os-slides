---
layout: bento
chapter: Summary
---

# 重點整理

<Tile variant="hero" label="Address binding" value="三個時間點">Compile、load、execution，大部分系統用 execution time</Tile>
<Tile label="MMU" value="Logical 轉 physical">最簡單的是 relocation register</Tile>
<Tile label="Dynamic linking" value="共用一份">透過 stub 在執行時載入 library</Tile>
<Tile label="Allocation" value="Best-fit">剩下的空間最小</Tile>
<Tile variant="accent" label="Paging" value="f × size + d">沒有 external fragmentation</Tile>
<Tile label="TLB" value="EMAT">Hit 時只讀 1 次記憶體</Tile>
<Tile label="Page table" value="三種結構">Hierarchical、hashed、inverted</Tile>
<Tile label="Segmentation" value="Base 與 limit">從使用者程式的觀點切記憶體</Tile>

---
layout: end
chapter: End
next: Virtual Memory Management
nextNumber: 9
---

# Memory Management

- `MMU`
- `best-fit`
- `page table`
- `TLB`
- `inverted page table`
- `segmentation`
