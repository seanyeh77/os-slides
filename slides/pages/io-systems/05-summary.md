---
layout: bento
chapter: Summary
---

# 重點整理

<Tile variant="hero" label="I/O methods" value="三種 I/O 方式">短 I/O 適合 polling，長 I/O 用 interrupt，大量資料交給 DMA</Tile>
<Tile label="Hardware" value="Port、Bus、Controller">I/O port 有 data-in、data-out、status、control 四個 register</Tile>
<Tile label="定址" value="Memory-mapped">以一般指令存取，適合大量資料</Tile>
<Tile label="Interrupt" value="六個步驟">IRQ、檢查、保存、vector table、handler、恢復</Tile>
<Tile label="DMA" value="C 為 0 才中斷">CPU 不必逐一搬移資料</Tile>
<Tile variant="accent" label="Kernel services" value="六種">Scheduling、buffering、caching、spooling、error handling、protection</Tile>
<Tile label="Blocking" value="等到完成">Nonblocking 立即回傳目前能讀寫的 byte 數，可能少於要求</Tile>
<Tile label="Interface" value="ioctl()" mono>Back-door interface，使用 driver 的任何功能</Tile>

---
layout: end
chapter: End
---

# I/O Systems

- `memory-mapped I/O`
- `interrupt`
- `DMA`
- `spooling`
- `ioctl()`
