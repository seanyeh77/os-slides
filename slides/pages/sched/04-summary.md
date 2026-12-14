---
layout: bento
chapter: Summary
---

# 重點整理

<Tile label="換 process 的時機" value="Preemptive" variant="hero">
Non-preemptive 只在 process 進入 waiting 或結束時換；preemptive 在 interrupt 或 I/O 完成時也能換。
</Tile>
<Tile label="計算" value="Waiting">
Completion − arrival − burst。
</Tile>
<Tile label="最佳" value="SJF">
同時到達時平均 waiting time 最小，preemptive 版又稱 SRTF。
</Tile>
<Tile label="Starvation" value="Aging">
Priority scheduling 用 aging 避免 starvation。
</Tile>
<Tile label="RR" value="Quantum">
太大等於 FCFS，太小 overhead 高。
</Tile>

---
layout: end
chapter: End
next: Process Synchronization
nextNumber: 06
---

# Process Scheduling

- CPU burst、scheduler 與四個 scheduling 時機
- FCFS、SJF、Priority、RR、Multilevel Feedback Queue
- Multi-processor、multi-core 與 real-time scheduling
