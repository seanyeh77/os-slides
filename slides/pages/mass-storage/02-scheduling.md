---
layout: section
number: 2
chapter: Ch 2 · Disk Scheduling
---

# Disk Scheduling

- **2.1** Disk Access Time
- **2.2** FCFS 與 SSTF
- **2.3** SCAN 與 C-SCAN
- **2.4** C-LOOK 與演算法的選擇

---
layout: focus
chapter: Ch 2 · Disk Scheduling
clicks: 2
items:
  - label: 組成 1
    title: Seek Time
    text: 把讀寫頭移到目標 cylinder 所需的時間。
  - label: 組成 2
    title: Rotational Latency
    text: 等待磁碟轉到目標 sector 所需的時間。
  - label: 組成 3
    title: Transfer Time
    text: 實際讀出或寫入資料所需的時間。
---

# Disk Access Time 的三個組成

---
layout: definition
chapter: Ch 2 · Disk Scheduling
term: Disk Bandwidth
kind: TERM
clicks: 1
---

傳輸的總 bytes 數，除以從第一個 request 開始到最後一個 request 完成所經過的時間。Disk scheduling 的目標是縮短 access time、提高 bandwidth。

::example::

1 秒內完成一批共 50 MB 的 request，bandwidth 為 50 MB/s。

---
layout: statement
chapter: Ch 2 · Disk Scheduling
---

# 以磁頭移動的 cylinder 數比較演算法

Seek time 大約與移動距離成正比。以下都使用同一組例子：cylinder 範圍 0 到 199，磁頭在 53，queue 依序為 98、183、37、122、14、124、65、67。

---
layout: textbook
chapter: Ch 2 · Disk Scheduling
clicks: 8
---

# FCFS：依到達順序服務

<MotionCanvas src="motion/index.html" scene="fcfs" :steps="8" />

::note::

<Note :notes="[
  'FCFS 是 first-come, first-served。示意例子。Queue 依到達順序為 98、183、37、122、14、124、65、67，磁頭在 53，照到達順序服務。往下一列為下一次移動，Total 為累計移動量。',
  '53 到 98，移動 45。',
  '98 到 183，移動 85。',
  '183 到 37，移動 146。',
  '37 到 122，移動 85。',
  '122 到 14，移動 108。',
  '14 到 124，移動 110。',
  '124 到 65，移動 59。',
  '65 到 67，移動 2。總共 640 個 cylinder，來回擺盪很浪費，seek time 高。',
]" />

---
layout: textbook
chapter: Ch 2 · Disk Scheduling
clicks: 8
---

# SSTF：先服務最近的 Request

<MotionCanvas src="motion/index.html" scene="sstf" :steps="8" />

::note::

<Note :notes="[
  'SSTF 是 shortest seek time first。示意例子。同一組 queue，磁頭在 53。每次選離目前位置最近的 request。',
  '最近的是 65，移動 12。',
  '67，移動 2。',
  '37 距離 30，98 距離 31，37 比 98 近，磁頭反向，移動 30。',
  '14，移動 23。',
  '98，移動 84。',
  '122，移動 24。',
  '124，移動 2。',
  '183，移動 59。總共 236，但遠處的 request 可能一直等不到，造成 starvation。',
]" />

---
layout: textbook
chapter: Ch 2 · Disk Scheduling
clicks: 9
---

# SCAN：從一端掃到另一端

<MotionCanvas src="motion/index.html" scene="scan" :steps="9" />

::note::

<Note :notes="[
  '示意例子。同一組 queue，磁頭在 53，先往 0 的方向移動。又稱 elevator algorithm。',
  '37，移動 16。',
  '14，移動 23。',
  '沒有 request 也要走到盡頭 0，移動 14。',
  '反向，65，移動 65。',
  '67，移動 2。',
  '98，移動 31。',
  '122，移動 24。',
  '124，移動 2。',
  '183，移動 59。總共 236，不會 starvation，但磁頭剛經過的位置出現的 request 要等來回一趟。',
]" />

---
layout: textbook
chapter: Ch 2 · Disk Scheduling
clicks: 10
---

# C-SCAN：只在一個方向服務

<MotionCanvas src="motion/index.html" scene="cscan" :steps="10" />

::note::

<Note :notes="[
  'C-SCAN 是 circular SCAN。示意例子。同一組 queue，磁頭在 53，往 199 的方向服務。',
  '65，移動 12。',
  '67，移動 2。',
  '98，移動 31。',
  '122，移動 24。',
  '124，移動 2。',
  '183，移動 59。',
  '走到盡頭 199，移動 16。',
  '直接跳回 0，途中不服務，移動 199。Cylinder 視為環狀，從 199 繞回 0。',
  '14，移動 14。',
  '37，移動 23。總共 382，含跳回的 199。每個 request 的等待時間較平均。',
]" />

---
layout: textbook
chapter: Ch 2 · Disk Scheduling
clicks: 8
---

# C-LOOK：只走到最後一個 Request

<MotionCanvas src="motion/index.html" scene="clook" :steps="8" />

::note::

<Note :notes="[
  'C-LOOK 是 circular LOOK；LOOK 是只走到最後一個 request 就回頭的 SCAN。示意例子。同一組 queue，磁頭在 53，往 199 的方向服務，但不走到盡頭。',
  '65，移動 12。',
  '67，移動 2。',
  '98，移動 31。',
  '122，移動 24。',
  '124，移動 2。',
  '183 是這個方向最後一個 request，前方沒有 request 就回頭，移動 59。',
  '跳回最小的 request 14，移動 169。',
  '37，移動 23。總共 322，含跳回的 169。',
]" />

---
layout: reference
chapter: Ch 2 · Disk Scheduling
---

# 六種演算法的總移動量

| 演算法 | 服務順序 | 總移動量（cylinder） |
| --- | --- | ---: |
| FCFS | 98、183、37、122、14、124、65、67 | 640 |
| SSTF | 65、67、37、14、98、122、124、183 | 236 |
| SCAN | 37、14、0、65、67、98、122、124、183 | 236 |
| C-SCAN | 65、67、98、122、124、183、199、0、14、37 | 382 |
| LOOK | 37、14、65、67、98、122、124、183 | 208 |
| C-LOOK | 65、67、98、122、124、183、14、37 | 322 |

---
layout: reference
chapter: Ch 2 · Disk Scheduling
clicks: 4
---

# 選擇 Disk Scheduling 演算法

<RevealTable
  :head="['演算法', '特性']"
  :rows="[
    ['SSTF', '常用且直覺，但不是最佳解，可能 starvation'],
    ['SCAN', '負載重時表現較好，沒有 starvation'],
    ['C-SCAN', '等待時間比 SCAN 更平均'],
    ['File allocation', 'Contiguous allocation 磁頭移動少，indexed 與 linked allocation 移動多'],
  ]"
/>

---
layout: quiz
chapter: Ch 2 · Disk Scheduling
question: Q1．依下表的條件使用 SSTF，磁頭總共移動多少個 cylinder？
clicks: 1
answer: 0
options:
  - '90'
  - '110'
  - '130'
  - '150'
---

::given::

<table class="rt given">
  <thead><tr><th>條件</th><th>值</th></tr></thead>
  <tbody>
    <tr><td>磁頭位置</td><td>cylinder 50</td></tr>
    <tr><td>Queue 到達順序</td><td>80、20、60</td></tr>
  </tbody>
</table>

::default::

SSTF 依序服務 60、80、20，移動 10、20、60，共 90。若用 FCFS，移動 30、60、40，共 130。

---
layout: quiz
chapter: Ch 2 · Disk Scheduling
question: Q2．哪一個演算法可能讓遠處的 request 一直等不到服務？
clicks: 1
answer: 1
options:
  - FCFS
  - SSTF
  - SCAN
  - C-SCAN
---

SSTF 每次只選最近的 request，若近處不斷有新的 request 到達，遠處的 request 會一直被延後，造成 starvation。

---
layout: reference
chapter: Ch 2 · Disk Scheduling
clicks: 5
---

# 小結：Disk Scheduling 演算法的異同

<RevealTable
  :head="['演算法', '下一個服務誰', '總移動量（cylinder）', '問題']"
  :num="[2]"
  :rows="[
    ['FCFS', '最早到的 request', '640', '磁頭來回移動，移動量最大'],
    ['SSTF', '最近的 request', '236', '可能 starvation'],
    ['SCAN', '掃到一端再回頭，兩個方向都服務', '236', '剛掃過的位置要等最久'],
    ['C-SCAN', '只在一個方向服務，回程不服務', '382', '移動量較大，但等待時間較平均'],
    ['C-LOOK', '同 C-SCAN，但只走到最後一個 request', '322', '比 C-SCAN 少走兩端'],
  ]"
/>
