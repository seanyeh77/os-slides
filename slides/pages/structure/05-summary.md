---
layout: bento
chapter: Summary
---

# 重點整理

<Tile variant="hero" label="System call" value="Trap 進入 kernel">程式向作業系統請求服務的唯一方式</Tile>
<Tile label="API" value="0 到多個">一個 API 對應的 system call 數量不一定</Tile>
<Tile label="傳遞參數" value="三種方式">Register、table、stack</Tile>
<Tile label="Layered" value="只呼叫下層">容易 debug，效率低</Tile>
<Tile variant="accent" label="Microkernel" value="Message passing">可靠易移植，效能較差</Tile>
<Tile label="Modular" value="動態載入">彈性高，效率高</Tile>
<Tile label="Virtualization" value="三種做法">Full、para、container</Tile>
<Tile label="JVM" value="Bytecode">與平台無關，JIT 提高效能</Tile>

---
layout: end
chapter: End
next: Process Concept
nextNumber: 3
---

# OS Structure

- `system call`
- `API`
- `microkernel`
- `kernel module`
- `para-virtualization`
- `container`
