---
layout: bento
chapter: Summary
---

# 重點整理

<Tile variant="hero" label="Operating system" value="控制與抽象化硬體">Resource allocator、control program、kernel 三種角度</Tile>
<Tile label="目標" value="兩個目標">Convenience 與 efficiency 有時互相衝突</Tile>
<Tile label="I/O" value="Interrupt-driven">CPU 不必 busy waiting</Tile>
<Tile label="Trap" value="Synchronous">錯誤或 system call 引發</Tile>
<Tile label="Storage" value="階層">越上層越快、越貴、越小</Tile>
<Tile variant="accent" label="Dual mode" value="Mode bit">Kernel 為 0，user 為 1</Tile>
<Tile label="Memory" value="Base 與 limit">base ≤ address &lt; base + limit</Tile>
<Tile label="CPU" value="Timer">減到 0 時作業系統取回控制權</Tile>

---
layout: end
chapter: End
next: OS Structure
nextNumber: 2
---

# Introduction

- `kernel`
- `interrupt`
- `trap`
- `caching`
- `dual mode`
- `limit register`
