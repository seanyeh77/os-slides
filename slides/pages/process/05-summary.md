---
layout: bento
chapter: Summary
---

# 重點整理

<Tile variant="hero" label="Process" value="執行中的 program">Text、data、heap、stack 加上 PC 與 register</Tile>
<Tile label="State" value="五種">New、ready、running、waiting、terminated</Tile>
<Tile label="Context switch" value="Overhead">存舊的 PCB，載入新的 PCB</Tile>
<Tile label="Scheduler" value="三種">Long-term、short-term、medium-term</Tile>
<Tile variant="accent" label="fork" value="Child 回傳 0">Parent 拿到 child 的 PID</Tile>
<Tile label="IPC" value="兩種模型">Shared memory 快，message passing 沒有衝突</Tile>
<Tile label="RPC" value="Stub">像呼叫 function 一樣呼叫遠端 procedure</Tile>
<Tile label="Pipe" value="兩端">Write-end 寫入，read-end 讀出</Tile>

---
layout: end
chapter: End
next: Multithreaded Programming
nextNumber: 4
---

# Process Concept

- `PCB`
- `context switch`
- `fork`
- `shared memory`
- `RPC`
- `pipe`
