---
layout: section
number: 3
chapter: Ch 3 · Free-Space Management
---

# Free-Space Management

- **3.1** Bit Vector
- **3.2** Linked List
- **3.3** Grouping 與 Counting

---
layout: figure
chapter: Ch 3 · Free-Space Management
clicks: 1
takeaway: 處理器有位元運算指令時，找第一個 1 很快，bit vector 因此簡單又有效率。
---

# Bit Vector

<Dg :w="1754" :h="112" :steps="2" label="A bit vector with one bit per block"
  :captions="[
    '每個 block 對應一個 bit，上方數字為 block 編號。1 表示空的 block，0 表示已使用，這 16 個 block 的 bitmap 為 0011110011111100。',
    '配置空間時從頭找第一個 1：block 2 是第一個空的 block。',
  ]"
  :boxes="[
    { x: 0, y: 40, w: 104, h: 72, c: 'plain', t: '0', m: true },
    { x: 110, y: 40, w: 104, h: 72, c: 'plain', t: '0', m: true },
    { x: 220, y: 40, w: 104, h: 72, c: 'svc', t: '1', m: true, hl: [2] },
    { x: 330, y: 40, w: 104, h: 72, c: 'svc', t: '1', m: true },
    { x: 440, y: 40, w: 104, h: 72, c: 'svc', t: '1', m: true },
    { x: 550, y: 40, w: 104, h: 72, c: 'svc', t: '1', m: true },
    { x: 660, y: 40, w: 104, h: 72, c: 'plain', t: '0', m: true },
    { x: 770, y: 40, w: 104, h: 72, c: 'plain', t: '0', m: true },
    { x: 880, y: 40, w: 104, h: 72, c: 'svc', t: '1', m: true },
    { x: 990, y: 40, w: 104, h: 72, c: 'svc', t: '1', m: true },
    { x: 1100, y: 40, w: 104, h: 72, c: 'svc', t: '1', m: true },
    { x: 1210, y: 40, w: 104, h: 72, c: 'svc', t: '1', m: true },
    { x: 1320, y: 40, w: 104, h: 72, c: 'svc', t: '1', m: true },
    { x: 1430, y: 40, w: 104, h: 72, c: 'svc', t: '1', m: true },
    { x: 1540, y: 40, w: 104, h: 72, c: 'plain', t: '0', m: true },
    { x: 1650, y: 40, w: 104, h: 72, c: 'plain', t: '0', m: true },
  ]"
  :labels="[
    { x: 52, y: 24, t: '0', mut: true },
    { x: 162, y: 24, t: '1', mut: true },
    { x: 272, y: 24, t: '2', mut: true, hl: [2] },
    { x: 382, y: 24, t: '3', mut: true },
    { x: 492, y: 24, t: '4', mut: true },
    { x: 602, y: 24, t: '5', mut: true },
    { x: 712, y: 24, t: '6', mut: true },
    { x: 822, y: 24, t: '7', mut: true },
    { x: 932, y: 24, t: '8', mut: true },
    { x: 1042, y: 24, t: '9', mut: true },
    { x: 1152, y: 24, t: '10', mut: true },
    { x: 1262, y: 24, t: '11', mut: true },
    { x: 1372, y: 24, t: '12', mut: true },
    { x: 1482, y: 24, t: '13', mut: true },
    { x: 1592, y: 24, t: '14', mut: true },
    { x: 1702, y: 24, t: '15', mut: true },
  ]"
/>

---
layout: textbook
chapter: Ch 3 · Free-Space Management
clicks: 4
---

# 1 TB 磁碟的 Bitmap 有多大

<RevealTable
  :head="['項目', '計算', '結果']"
  :rows="[
    ['磁碟大小', '1 TB', '2 的 40 次方 bytes'],
    ['Block 大小', '4 KB', '2 的 12 次方 bytes'],
    ['Block 數量', '2 的 40 次方除以 2 的 12 次方', '2 的 28 次方個'],
    ['Bitmap 大小', '每個 block 1 bit，除以 8 換成 bytes', '2 的 25 次方 bytes，即 32 MB'],
  ]"
/>

<div v-click="4" class="formula">

$\text{bitmap} = \dfrac{\text{disk size}}{\text{block size}}\ \text{bits} = \dfrac{2^{40}}{2^{12}}\ \text{bits} = 32\ \text{MB}$

</div>

::note::

<Note :notes="[
  '',
  '',
  '',
  '約 2.7 億個 block。',
  'Bitmap 必須快取在記憶體中才有好的效能，32 MB 是不小的負擔。',
]" />

---
layout: reference
chapter: Ch 3 · Free-Space Management
clicks: 3
---

# 另外三種方法

<RevealTable
  :head="['方法', '做法', '對應的 allocation']"
  :rows="[
    ['Linked list', '空的 block 互相串起來，第一個的位置存在磁碟的特定位置並快取在記憶體', 'Linked allocation'],
    ['Grouping', '第一個空 block 存 n 個空 block 的位址，前 n 減 1 個是空的 block，最後一個指向下一組', 'Linked indexed allocation'],
    ['Counting', '記錄第一個空 block 的位址，以及後面連續幾個空 block，例如 (20, 4)', 'Contiguous allocation'],
  ]"
/>

---
layout: compare
chapter: Ch 3 · Free-Space Management
corner: 項目
left: Bit vector
right: Linked list
reveal: true
clicks: 3
rows:
  - [需要的空間, 每個 block 1 bit，大小固定, 指標存在空的 block 中，不需要額外空間]
  - [找空的 block, 位元運算指令可以快速找到, 從串列開頭取出即可]
  - [列出所有空 block, 掃描 bitmap, 需要逐一走訪串列，很慢]
---

# Bit Vector 與 Linked List 的比較

---
layout: statement
chapter: Ch 3 · Free-Space Management
---

# File system 用管理檔案的方式管理空間

Linked list、grouping、counting 分別對應 linked、linked indexed、contiguous allocation，空的 block 也可以看成一個特殊的檔案。

---
layout: quiz
chapter: Ch 3 · Free-Space Management
question: Q4．依下表的設定，bit vector 需要多少空間？
clicks: 1
answer: 1
options:
  - 8 MB
  - 16 MB
  - 32 MB
  - 128 MB
---

::given::

<table class="rt given">
  <thead><tr><th>設定</th><th class="num">值</th></tr></thead>
  <tbody>
    <tr><td>磁碟大小</td><td class="num">512 GB</td></tr>
    <tr><td>Block 大小</td><td class="num">4 KB</td></tr>
  </tbody>
</table>

::default::

512 GB 為 2 的 39 次方 bytes，除以 4 KB 得到 2 的 27 次方個 block，即 2 的 27 次方個 bit，除以 8 為 2 的 24 次方 bytes，也就是 16 MB。

---
layout: reference
chapter: Ch 3 · Free-Space Management
clicks: 4
---

# 小結：Free-Space 管理方法的異同

<RevealTable
  :head="['方法', '做法', '特點']"
  :rows="[
    ['Bit vector', '每個 block 1 bit', '大小固定，1 TB 要 32 MB'],
    ['Linked list', '空的 block 互相串起來', '不需額外空間，列出全部很慢'],
    ['Grouping', '一個空 block 存 n 個空 block 的位址', '一次取得多個空 block'],
    ['Counting', '記錄起點與連續個數', '適合連續的空 block'],
  ]"
/>
