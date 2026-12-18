---
layout: section
number: 2
chapter: Ch 2 · Allocation Methods
---

# Allocation Methods

- **2.1** Contiguous Allocation
- **2.2** Linked Allocation 與 FAT
- **2.3** Indexed Allocation
- **2.4** UNIX Inode

---
layout: figure
chapter: Ch 2 · Allocation Methods
clicks: 2
takeaway: Directory 只要記錄起點與長度，sequential 與 random access 都很快。
---

# Contiguous Allocation

<Dg :w="1660" :h="262" :steps="3" label="Contiguous allocation of five files on 24 blocks"
  :captions="[
    '檔案佔用一段連續的 block（綠色為已使用），directory 記錄起點 start 與長度 length，例如 mail 從 5 開始，共 6 個。',
    '問題一：tr 要再增加一個 block，但後面的 block 5 已被 mail 使用，檔案無法變大。',
    '問題二：空的 block 共 7 個，但最長的連續空間只有 20 到 23 共 4 個，需要 5 個連續 block 的新檔案放不下，這是 external fragmentation。',
  ]"
  :boxes="[
    { x: 0, y: 0, w: 150, h: 80, c: 'svc', t: '0\ncount' },
    { x: 160, y: 0, w: 150, h: 80, c: 'svc', t: '1\ncount' },
    { x: 320, y: 0, w: 150, h: 80, c: 'svc', t: '2\ntr' },
    { x: 480, y: 0, w: 150, h: 80, c: 'svc', t: '3\ntr' },
    { x: 640, y: 0, w: 150, h: 80, c: 'svc', t: '4\ntr' },
    { x: 800, y: 0, w: 150, h: 80, c: 'svc', t: '5\nmail', hl: [2] },
    { x: 960, y: 0, w: 150, h: 80, c: 'svc', t: '6\nmail' },
    { x: 1120, y: 0, w: 150, h: 80, c: 'svc', t: '7\nmail' },
    { x: 0, y: 90, w: 150, h: 80, c: 'svc', t: '8\nmail' },
    { x: 160, y: 90, w: 150, h: 80, c: 'svc', t: '9\nmail' },
    { x: 320, y: 90, w: 150, h: 80, c: 'svc', t: '10\nmail' },
    { x: 480, y: 90, w: 150, h: 80, c: 'plain', t: '11' },
    { x: 640, y: 90, w: 150, h: 80, c: 'svc', t: '12\nlist' },
    { x: 800, y: 90, w: 150, h: 80, c: 'svc', t: '13\nlist' },
    { x: 960, y: 90, w: 150, h: 80, c: 'svc', t: '14\nlist' },
    { x: 1120, y: 90, w: 150, h: 80, c: 'svc', t: '15\nlist' },
    { x: 0, y: 180, w: 150, h: 80, c: 'plain', t: '16' },
    { x: 160, y: 180, w: 150, h: 80, c: 'plain', t: '17' },
    { x: 320, y: 180, w: 150, h: 80, c: 'svc', t: '18\nf' },
    { x: 480, y: 180, w: 150, h: 80, c: 'svc', t: '19\nf' },
    { x: 640, y: 180, w: 150, h: 80, c: 'plain', t: '20', hl: [3] },
    { x: 800, y: 180, w: 150, h: 80, c: 'plain', t: '21', hl: [3] },
    { x: 960, y: 180, w: 150, h: 80, c: 'plain', t: '22', hl: [3] },
    { x: 1120, y: 180, w: 150, h: 80, c: 'plain', t: '23', hl: [3] },
    { x: 1330, y: 0, w: 330, h: 42, c: 'node', t: 'file   start length', m: true },
    { x: 1330, y: 44, w: 330, h: 42, c: 'plain', t: 'count      0      2', m: true },
    { x: 1330, y: 88, w: 330, h: 42, c: 'plain', t: 'tr         2      3', m: true, hl: [2] },
    { x: 1330, y: 132, w: 330, h: 42, c: 'plain', t: 'mail       5      6', m: true },
    { x: 1330, y: 176, w: 330, h: 42, c: 'plain', t: 'list      12      4', m: true },
    { x: 1330, y: 220, w: 330, h: 42, c: 'plain', t: 'f         18      2', m: true },
  ]"
/>

---
layout: reference
chapter: Ch 2 · Allocation Methods
clicks: 4
---

# Contiguous Allocation 的優缺點

<RevealTable
  :head="['項目', '說明']"
  :rows="[
    ['Directory entry', '起點的 block 編號與長度'],
    ['優點', 'Disk seek 次數最少，sequential 與 random access 都很有效率'],
    ['問題一', 'External fragmentation，需要以 compaction 搬移檔案'],
    ['問題二', '檔案無法變大，改用 extent-based file system'],
  ]"
/>

---
layout: definition
chapter: Ch 2 · Allocation Methods
term: Extent
kind: TERM
clicks: 1
---

一段連續的 block。Extent-based file system 以 extent 為單位配置空間，一個檔案由一個或多個 extent 組成，每個 extent 記錄起點、長度，以及指向下一個 extent 的指標。

::example::

檔案先配置 block 2 到 4 的 extent，變大時再接上 block 20 到 23 的 extent。代價是 random access 變慢，internal 與 external fragmentation 都可能發生。

---
layout: figure
chapter: Ch 2 · Allocation Methods
clicks: 6
takeaway: 讀取第 n 個 block 必須從頭依序讀過前面所有 block，只適合 sequential access。
---

# Linked Allocation

<Dg draw :w="1400" :h="296" :steps="7" label="Linked allocation chains the blocks of one file"
  :captions="[
    'jeep 的 directory entry 記錄第一個與最後一個 block：start 9、end 25。每個 block 除了資料，還存放下一個 block 的編號 next。',
    '由 start 找到 block 9，讀出後才知道下一個是 block 16。',
    '讀出 block 16，才知道下一個是 block 1。',
    '讀出 block 1，才知道下一個是 block 10。',
    '讀出 block 10，下一個是 block 25。讀到第 4 個 block 要 4 次 disk I/O。',
    'Block 25 的 next 為 -1，表示檔案到此結束。',
    '若 block 1 損壞，它的 next 也遺失，就不知道下一個是 block 10。',
  ]"
  :boxes="[
    { id: 'dir', x: 0, y: 0, w: 520, h: 64, c: 'node', t: 'jeep   start 9   end 25', m: true },
    { id: 'b9', x: 0, y: 200, w: 200, h: 96, c: 'svc', t: 'block 9\nnext 16' },
    { id: 'b16', x: 300, y: 200, w: 200, h: 96, c: 'svc', t: 'block 16\nnext 1' },
    { id: 'b1', x: 600, y: 200, w: 200, h: 96, c: 'svc', t: { 1: 'block 1\nnext 10', 7: 'block 1\ndamaged' } },
    { id: 'b10', x: 900, y: 200, w: 200, h: 96, c: 'svc', t: 'block 10\nnext 25' },
    { id: 'b25', x: 1200, y: 200, w: 200, h: 96, c: 'svc', t: 'block 25\nnext -1' },
  ]"
  :lines="[
    { p: [[100, 64], [100, 196]], from: 2 },
    { p: [[200, 248], [296, 248]], from: 3 },
    { p: [[500, 248], [596, 248]], from: 4 },
    { p: [[800, 248], [896, 248]], from: 5, until: 6 },
    { p: [[1100, 248], [1196, 248]], from: 6 },
  ]"
  :marks="[{ at: { 1: 'dir', 2: { 1: 'b9' }, 3: { 1: 'b16' }, 4: { 1: 'b1' }, 5: { 1: 'b10' }, 6: { 1: 'b25' }, 7: { 1: 'b1' } } }]"
/>

---
layout: reference
chapter: Ch 2 · Allocation Methods
clicks: 3
---

# Linked Allocation 的問題

<RevealTable
  :head="['問題', '說明']"
  :rows="[
    ['只適合 sequential access', '指標存在 data block 內，每走一步都是一次 disk I/O'],
    ['指標佔用空間', 'Block 512 bytes、指標 4 bytes 時佔 0.78%，以多個 block 組成的 cluster 為單位可降低比例，但會增加 internal fragmentation'],
    ['可靠度', '一個指標遺失，就無法再依序找到後面的 block'],
  ]"
/>

---
layout: figure
chapter: Ch 2 · Allocation Methods
clicks: 5
takeaway: FAT 可以快取在記憶體中，找任何一個 block 都只需要查表，random access 因此變快。
---

# FAT：把所有指標集中在一張表

<Dg draw :w="1600" :h="532" :steps="6" label="Following the file allocation table for one file"
  :captions="[
    'Directory 只記錄起點 block 9。FAT 位於 partition 開頭，每個 block 對應一個 entry，內容是下一個 block 的編號。',
    '查 FAT 第 9 格，值為 16：下一個 block 是 16。',
    '查 FAT 第 16 格，值為 1：下一個 block 是 1。',
    '查 FAT 第 1 格，值為 10：下一個 block 是 10。',
    '查 FAT 第 10 格，值為 25：下一個 block 是 25。',
    'FAT 第 25 格為 EOF：檔案結束。找出這 5 個 block 沒有讀取任何 data block。',
  ]"
  :boxes="[
    { id: 'dir', x: 0, y: 56, w: 380, h: 64, c: 'node', t: 'jeep   start 9', m: true },
    { x: 520, y: 0, w: 560, h: 532, c: 'outer', t: 'FAT', at: 'top' },
    { x: 540, y: 56, w: 520, h: 64, c: 'node', t: 'index        next', m: true },
    { id: 'f1', x: 540, y: 132, w: 520, h: 64, c: 'plain', t: '1             10', m: true },
    { id: 'f9', x: 540, y: 208, w: 520, h: 64, c: 'plain', t: '9             16', m: true },
    { id: 'f10', x: 540, y: 284, w: 520, h: 64, c: 'plain', t: '10            25', m: true },
    { id: 'f16', x: 540, y: 360, w: 520, h: 64, c: 'plain', t: '16             1', m: true },
    { id: 'f25', x: 540, y: 436, w: 520, h: 64, c: 'plain', t: '25            EOF', m: true },
    { x: 1220, y: 0, w: 380, h: 532, c: 'outer', t: 'Blocks of jeep', at: 'top' },
    { x: 1240, y: 56, w: 340, h: 64, c: 'bar', t: 'block 9' },
    { x: 1240, y: 132, w: 340, h: 64, c: 'bar', t: 'block 16', from: 2, seq: 2 },
    { x: 1240, y: 208, w: 340, h: 64, c: 'bar', t: 'block 1', from: 3, seq: 1 },
    { x: 1240, y: 284, w: 340, h: 64, c: 'bar', t: 'block 10', from: 4, seq: 1 },
    { x: 1240, y: 360, w: 340, h: 64, c: 'bar', t: 'block 25', from: 5, seq: 1 },
  ]"
  :lines="[
    { p: [[380, 88], [450, 88], [450, 240], [536, 240]], from: 2 },
  ]"
  :marks="[{ at: { 1: 'dir', 2: { 1: 'f9' }, 3: 'f16', 4: 'f1', 5: 'f10', 6: 'f25' } }]"
/>

---
layout: quiz
chapter: Ch 2 · Allocation Methods
question: Q2．FAT 主要改善了 linked allocation 的哪一個問題？
clicks: 1
answer: 1
options:
  - External fragmentation
  - Random access 需要逐一讀取 data block
  - 檔案無法變大
  - Directory 搜尋太慢
---

FAT 把指標從 data block 移到集中的表格，表格可以快取在記憶體中，找第 n 個 block 不必再逐一讀取前面的 data block。Linked allocation 本來就沒有 external fragmentation，檔案也可以變大。

---
layout: figure
chapter: Ch 2 · Allocation Methods
clicks: 1
takeaway: 每個檔案有自己的 index block，集中存放所有 data block 的編號。
---

# Indexed Allocation

<Dg :w="1400" :h="532" :steps="2" label="An index block lists the data blocks of one file"
  :captions="[
    'jeep 的 directory entry 記錄 index block 的位置：block 19。',
    'Index block 依序列出 data block 9、16、1、10、25，-1 表示沒有使用的 entry。讀第 n 個 block 只要查第 n 格。',
  ]"
  :boxes="[
    { x: 0, y: 56, w: 400, h: 64, c: 'node', t: 'jeep   index block 19', m: true, hl: [1] },
    { x: 520, y: 0, w: 360, h: 532, c: 'outer', t: 'Index block 19', at: 'top', hl: [1] },
    { x: 540, y: 56, w: 320, h: 64, c: 'plain', t: '9', m: true },
    { x: 540, y: 132, w: 320, h: 64, c: 'plain', t: '16', m: true },
    { x: 540, y: 208, w: 320, h: 64, c: 'plain', t: '1', m: true },
    { x: 540, y: 284, w: 320, h: 64, c: 'plain', t: '10', m: true },
    { x: 540, y: 360, w: 320, h: 64, c: 'plain', t: '25', m: true },
    { x: 540, y: 436, w: 320, h: 64, c: 'plain', t: '-1', m: true },
    { x: 1100, y: 56, w: 300, h: 64, c: 'bar', t: 'block 9', from: 2 },
    { x: 1100, y: 132, w: 300, h: 64, c: 'bar', t: 'block 16', from: 2 },
    { x: 1100, y: 208, w: 300, h: 64, c: 'bar', t: 'block 1', from: 2 },
    { x: 1100, y: 284, w: 300, h: 64, c: 'bar', t: 'block 10', from: 2 },
    { x: 1100, y: 360, w: 300, h: 64, c: 'bar', t: 'block 25', from: 2 },
  ]"
  :lines="[
    { p: [[400, 88], [516, 88]], hl: [1] },
    { p: [[860, 88], [1096, 88]], from: 2 },
    { p: [[860, 164], [1096, 164]], from: 2 },
    { p: [[860, 240], [1096, 240]], from: 2 },
    { p: [[860, 316], [1096, 316]], from: 2 },
    { p: [[860, 392], [1096, 392]], from: 2 },
  ]"
/>

---
layout: compare
chapter: Ch 2 · Allocation Methods
corner: 項目
left: 優點
right: 缺點
reveal: true
clicks: 3
rows:
  - [存取, Direct 與 random access 都有效率, 每個檔案都要一個 index block，小檔案也一樣]
  - [空間, 沒有 external fragmentation, Index block 要多大難以決定]
  - [建立檔案, 不必找連續空間，容易建立, 檔案很大時一個 index block 不夠用]
---

# Indexed Allocation 的優缺點

---
layout: focus
chapter: Ch 2 · Allocation Methods
clicks: 2
items:
  - label: 做法 1
    title: Linked Scheme
    text: Index block 的最後一格指向下一個 index block，把多個 index block 串成 linked list。
  - label: 做法 2
    title: Multilevel Index
    text: 第一層 index block 指向第二層 index block，第二層才指向 data block，層數可以再增加。
  - label: 做法 3
    title: Combined Scheme
    text: 前幾個指標直接指向 data block，後面的指標再使用一層、兩層、三層的 index，例如 BSD UNIX 的 inode。
---

# Index Block 不夠大時

---
layout: figure
chapter: Ch 2 · Allocation Methods
clicks: 3
takeaway: 假設 block 4 KB、指標 4 bytes，一個 index block 可以存 1024 個指標。
---

# Combined Scheme：UNIX Inode

<Dg draw :w="1680" :h="460" :steps="4" label="Direct and indirect pointers of a UNIX inode"
  :captions="[
    'Inode 除了權限、擁有者與大小，還有 15 個指標。前 12 個 direct pointer 直接指向 data block：12 乘以 4 KB，共 48 KB。',
    'Single indirect 先指向一個 index block，其中 1024 個指標各指向一個 data block：1024 乘以 4 KB，共 4 MB。讀資料前要多讀 1 個 index block。',
    'Double indirect 經過兩層 index：1024 乘以 1024 個 block，共 4 GB。要多讀 2 個 index block。',
    'Triple indirect 經過三層 index：1024 的 3 次方個 block，共 4 TB。要多讀 3 個 index block。四種相加約 4 TB。',
  ]"
  :boxes="[
    { x: 0, y: 0, w: 440, h: 460, c: 'outer', t: 'inode', at: 'top' },
    { x: 20, y: 56, w: 400, h: 64, c: 'node', t: 'mode, owners, size' },
    { id: 'direct', x: 20, y: 136, w: 400, h: 64, c: 'node', t: 'direct blocks 12' },
    { id: 'single', x: 20, y: 216, w: 400, h: 64, c: 'node', t: 'single indirect' },
    { id: 'double', x: 20, y: 296, w: 400, h: 64, c: 'node', t: 'double indirect' },
    { id: 'triple', x: 20, y: 376, w: 400, h: 64, c: 'node', t: 'triple indirect' },
    { x: 560, y: 136, w: 220, h: 64, c: 'bar', t: 'data' },
    { x: 560, y: 216, w: 220, h: 64, c: 'svc', t: 'index', from: 2, seq: 2 },
    { x: 860, y: 216, w: 220, h: 64, c: 'bar', t: 'data', from: 2, seq: 4 },
    { x: 560, y: 296, w: 220, h: 64, c: 'svc', t: 'index', from: 3, seq: 2 },
    { x: 860, y: 296, w: 220, h: 64, c: 'svc', t: 'index', from: 3, seq: 4 },
    { x: 1160, y: 296, w: 220, h: 64, c: 'bar', t: 'data', from: 3, seq: 6 },
    { x: 560, y: 376, w: 220, h: 64, c: 'svc', t: 'index', from: 4, seq: 2 },
    { x: 860, y: 376, w: 220, h: 64, c: 'svc', t: 'index', from: 4, seq: 4 },
    { x: 1160, y: 376, w: 220, h: 64, c: 'svc', t: 'index', from: 4, seq: 6 },
    { x: 1460, y: 376, w: 220, h: 64, c: 'bar', t: 'data', from: 4, seq: 8 },
  ]"
  :lines="[
    { p: [[420, 168], [556, 168]] },
    { p: [[420, 248], [556, 248]], from: 2, seq: 1 },
    { p: [[780, 248], [856, 248]], from: 2, seq: 3 },
    { p: [[420, 328], [556, 328]], from: 3, seq: 1 },
    { p: [[780, 328], [856, 328]], from: 3, seq: 3 },
    { p: [[1080, 328], [1156, 328]], from: 3, seq: 5 },
    { p: [[420, 408], [556, 408]], from: 4, seq: 1 },
    { p: [[780, 408], [856, 408]], from: 4, seq: 3 },
    { p: [[1080, 408], [1156, 408]], from: 4, seq: 5 },
    { p: [[1380, 408], [1456, 408]], from: 4, seq: 7 },
  ]"
  :marks="[{ at: { 1: 'direct', 2: 'single', 3: 'double', 4: 'triple' } }]"
/>

---
layout: statement
chapter: Ch 2 · Allocation Methods
---

# 32 位元的 file pointer 只能表示 4 GB

Block 4 KB、指標 4 bytes 時，inode 可表示 $(12 + 1024 + 1024^2 + 1024^3) \times 4\ \text{KB} \approx 4\ \text{TB}$，但 32 位元的 file pointer 只能表示 $2^{32}$ bytes，即 4 GB。

---
layout: quiz
chapter: Ch 2 · Allocation Methods
question: Q3．依下表的設定，single indirect 能多表示多少資料？
clicks: 1
answer: 1
options:
  - 4 KB
  - 256 KB
  - 1 MB
  - 64 MB
---

::given::

<table class="rt given">
  <thead><tr><th>設定</th><th class="num">值</th></tr></thead>
  <tbody>
    <tr><td>Block 大小</td><td class="num">1 KB</td></tr>
    <tr><td>指標大小</td><td class="num">4 bytes</td></tr>
  </tbody>
</table>

::default::

一個 index block 可存 1 KB 除以 4 bytes，共 256 個指標，每個指向 1 KB 的 data block，共 256 KB。64 MB 是 double indirect 的大小。

---
layout: reference
chapter: Ch 2 · Allocation Methods
clicks: 3
---

# 小結：三種 Allocation 的異同

<RevealTable
  :head="['方法', 'Directory 記錄', '優點', '問題']"
  :rows="[
    ['Contiguous', '起點與長度', '存取最快', 'External fragmentation'],
    ['Linked', '起點與終點', '不必找連續空間', '只適合 sequential access'],
    ['Indexed', 'Index block', 'Random access 有效率', 'Index block 大小難決定'],
  ]"
/>
