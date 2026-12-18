---
layout: section
number: 4
chapter: Ch 4 · RAID
---

# RAID

- **4.1** RAID 的目的
- **4.2** RAID 0 到 RAID 6
- **4.3** RAID 5 的寫入
- **4.4** Hybrid RAID

---
layout: definition
chapter: Ch 4 · RAID
term: RAID
kind: Redundant Arrays of Inexpensive Disks
clicks: 1
---

用多顆便宜的磁碟組成陣列：以 redundancy 提高可靠度，以 parallelism 提高效能。依使用的技術分成不同的等級，技術包括 striping、mirroring，以及 ECC 與 parity bit。

::example::

DRAM 與磁碟的每 MB 價格在 1981 到 2008 年間大幅下降，多買幾顆磁碟換取可靠度與速度變得划算。

---
layout: figure
chapter: Ch 4 · RAID
clicks: 2
---

# 四顆磁碟的三種排法

<Dg :w="1480" :h="360" :steps="3" label="Block layout of RAID 0, RAID 1 and RAID 5 on four disks"
  :captions="[
    'RAID 0：資料切成 block 輪流放在 4 顆磁碟，讀寫頻寬都變成 4 倍，但沒有任何備援，一顆壞掉資料就遺失。',
    'RAID 1：深綠色的 Disk 3 與 Disk 4 是 Disk 1 與 Disk 2 的完整複本，一半空間用來備援。',
    'RAID 5：每一列 3 個 data block 加 1 個深綠色的 parity（同位檢查）block，parity 輪流放在不同磁碟，避免單一磁碟負擔過重。',
  ]"
  :boxes="[
    { x: 0, y: 0, w: 340, h: 360, c: 'outer', t: 'Disk 1', at: 'top' },
    { x: 380, y: 0, w: 340, h: 360, c: 'outer', t: 'Disk 2', at: 'top' },
    { x: 760, y: 0, w: 340, h: 360, c: 'outer', t: 'Disk 3', at: 'top' },
    { x: 1140, y: 0, w: 340, h: 360, c: 'outer', t: 'Disk 4', at: 'top' },
    { x: 20, y: 60, w: 300, h: 80, c: 'svc', t: { 1: 'A1', 2: 'A1', 3: 'A1' } },
    { x: 400, y: 60, w: 300, h: 80, c: 'svc', t: { 1: 'A2', 2: 'A2', 3: 'A2' } },
    { x: 780, y: 60, w: 300, h: 80, c: { 1: 'svc', 2: 'bar', 3: 'svc' }, t: { 1: 'A3', 2: 'A1 copy', 3: 'A3' } },
    { x: 1160, y: 60, w: 300, h: 80, c: { 1: 'svc', 2: 'bar' }, t: { 1: 'A4', 2: 'A2 copy', 3: 'parity A' } },
    { x: 20, y: 160, w: 300, h: 80, c: 'svc', t: { 1: 'A5', 2: 'B1', 3: 'B1' } },
    { x: 400, y: 160, w: 300, h: 80, c: 'svc', t: { 1: 'A6', 2: 'B2', 3: 'B2' } },
    { x: 780, y: 160, w: 300, h: 80, c: { 1: 'svc', 2: 'bar' }, t: { 1: 'A7', 2: 'B1 copy', 3: 'parity B' } },
    { x: 1160, y: 160, w: 300, h: 80, c: { 1: 'svc', 2: 'bar', 3: 'svc' }, t: { 1: 'A8', 2: 'B2 copy', 3: 'B3' } },
    { x: 20, y: 260, w: 300, h: 80, c: 'svc', t: { 1: 'A9', 2: 'C1', 3: 'C1' } },
    { x: 400, y: 260, w: 300, h: 80, c: { 1: 'svc', 3: 'bar' }, t: { 1: 'A10', 2: 'C2', 3: 'parity C' } },
    { x: 780, y: 260, w: 300, h: 80, c: { 1: 'svc', 2: 'bar', 3: 'svc' }, t: { 1: 'A11', 2: 'C1 copy', 3: 'C2' } },
    { x: 1160, y: 260, w: 300, h: 80, c: { 1: 'svc', 2: 'bar', 3: 'svc' }, t: { 1: 'A12', 2: 'C2 copy', 3: 'C3' } },
  ]"
/>

---
layout: textbook
chapter: Ch 4 · RAID
clicks: 6
---

# RAID 各等級的比較

<RevealTable
  :head="['等級', '做法', '例子的額外空間', '可承受同時故障的磁碟']"
  :rows="[
    ['RAID 0', 'Striping，沒有備援', '0%', '0 顆'],
    ['RAID 1', 'Mirroring，完整複製', '100%', '1 顆'],
    ['RAID 2', 'Hamming code，4 個 data bit 加 3 個 parity bit', '75%', '1 顆'],
    ['RAID 3、4', '1 顆 parity 磁碟，RAID 3 以 bit、RAID 4 以 block 為單位', '33%', '1 顆'],
    ['RAID 5', 'Parity 分散在所有磁碟', '33%', '1 顆'],
    ['RAID 6', 'P 加 Q 兩組 ECC，也分散在所有磁碟', '多 2 顆磁碟', '2 顆'],
  ]"
/>

::note::

<Note :notes="[
  '額外空間以 data 磁碟數為基準計算，例如 3 顆 data 加 1 顆 parity 為 33%。',
  'N 顆磁碟的讀寫頻寬都提高為 N 倍。',
  '',
  'RAID 2 可偵測兩個 bit 的錯誤，但只能更正一個。',
  'Controller 能判斷哪個 sector 讀錯，1 個 parity bit 就足以還原。RAID 4 不必從多顆磁碟重組 block，throughput 較高。',
  '',
  '',
]" />

---
layout: compare
chapter: Ch 4 · RAID
corner: 項目
left: 方法 1：重算整列
right: 方法 2：只看差異
reveal: true
clicks: 3
rows:
  - [步驟, '讀出同一列其他 N 減 2 個 data，重算 parity，再寫入 data 與 parity', '只讀出舊 data 與舊 parity，依差異算出新 parity，再寫入兩者']
  - [每次寫入的 I/O, 'N 減 2 次讀加 2 次寫，共 N 次', 2 次讀加 2 次寫，共 4 次]
  - [Write bandwidth, 'N 除以 N，與單顆磁碟相同', 'N 除以 4，磁碟越多越快']
---

# RAID 5 寫入一個 Block

---
layout: figure
chapter: Ch 4 · RAID
clicks: 1
takeaway: 第一層通常由 controller 控制，多顆磁碟故障時 RAID 1+0 的容錯較好。
---

# RAID 0+1 與 RAID 1+0

<Dg :w="1480" :h="400" :steps="2" label="Stripe then mirror compared with mirror then stripe"
  :captions="[
    'RAID 0+1：先 stripe（分散存放）再 mirror（複製一份）。Disk 1 故障時整個 stripe set A 失效，之後 set B 任一顆再故障，資料就遺失。',
    'RAID 1+0：先 mirror 再 stripe。Disk 1 與 Disk 3 同時故障仍可運作，只有同一對 mirror 都故障才會遺失資料。',
  ]"
  :boxes="[
    { x: 590, y: 0, w: 300, h: 64, c: 'node', t: { 1: 'Mirror', 2: 'Stripe' } },
    { x: 0, y: 140, w: 700, h: 260, c: 'outer', t: { 1: 'Stripe set A', 2: 'Mirror pair A' }, at: 'top' },
    { x: 780, y: 140, w: 700, h: 260, c: 'outer', t: { 1: 'Stripe set B', 2: 'Mirror pair B' }, at: 'top' },
    { x: 30, y: 220, w: 300, h: 140, c: 'bar', t: { 1: 'Disk 1\nA1, A3', 2: 'Disk 1\nA1, A3' }, hl: [1, 2] },
    { x: 370, y: 220, w: 300, h: 140, c: 'bar', t: { 1: 'Disk 2\nA2, A4', 2: 'Disk 2\nA1, A3 copy' } },
    { x: 810, y: 220, w: 300, h: 140, c: 'bar', t: { 1: 'Disk 3\nA1, A3 copy', 2: 'Disk 3\nA2, A4' }, hl: [2] },
    { x: 1150, y: 220, w: 300, h: 140, c: 'bar', t: { 1: 'Disk 4\nA2, A4 copy', 2: 'Disk 4\nA2, A4 copy' } },
  ]"
  :lines="[
    { p: [[740, 64], [740, 100], [350, 100], [350, 136]] },
    { p: [[740, 64], [740, 100], [1130, 100], [1130, 136]] },
  ]"
/>

---
layout: quiz
chapter: Ch 4 · RAID
question: Q3．依下表的設定組成 RAID 5，可以存放多少資料？
clicks: 1
answer: 2
options:
  - 2 TB
  - 4 TB
  - 6 TB
  - 8 TB
---

::given::

<table class="rt given">
  <thead><tr><th>設定</th><th class="num">值</th></tr></thead>
  <tbody>
    <tr><td>磁碟數量</td><td class="num">4 顆</td></tr>
    <tr><td>每顆容量</td><td class="num">2 TB</td></tr>
  </tbody>
</table>

::default::

RAID 5 每一列有一個 parity block，相當於拿一顆磁碟的容量存 parity，可用空間為 3 乘以 2 TB，共 6 TB。若是 RAID 1，只剩 4 TB。

---
layout: reference
chapter: Ch 4 · RAID
clicks: 3
---

# 小結：RAID 的兩種備援方式

<RevealTable
  :head="['方式', '等級', '空間代價', '寫入一個 block']"
  :rows="[
    ['不備援', 'RAID 0', '0%', '只寫 data'],
    ['Mirroring', 'RAID 1、1+0', '100%', '寫兩份'],
    ['Parity', 'RAID 3、4、5、6', '1 到 2 顆磁碟', '還要更新 parity'],
  ]"
/>
