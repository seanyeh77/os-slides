---
layout: section
number: 2
chapter: Ch 2 · Access Methods
---

# Access Methods

- **2.1** Sequential Access
- **2.2** Direct Access
- **2.3** Index Access

---
layout: focus
chapter: Ch 2 · Access Methods
clicks: 2
items:
  - label: 方法 1
    title: Sequential Access
    code: read next, write next, reset
    text: 依序一筆接一筆處理，讀寫後 file pointer 自動往後移。Reset 讓 pointer 回到開頭，也可以往前或往後跳過 n 筆。
  - label: 方法 2
    title: Direct Access
    code: read n, write n
    text: 檔案視為一連串編號的 block，操作時直接給 block 編號，任意位置都能一次讀到，因此也稱為 random access。
  - label: 方法 3
    title: Index Access
    code: lookup index, read block
    text: 另外建立一個 index，存放指向各個 block 的 pointer。先查 index 找到 pointer，再直接讀取那筆紀錄。
---

# 三種 Access Method

---
layout: figure
chapter: Ch 2 · Access Methods
clicks: 2
takeaway: 檔案很大時 index 本身也會變大，可以再替 index 建一層 index。
---

# Index Access 的查詢過程

<Dg :w="1440" :h="430" :steps="3" label="Index access looks up a pointer then reads the record"
  gloss="示意圖。Index file 索引檔、Relative file 以 block 編號存取的資料檔、pointer 指標"
  :captions="[
    '要找姓 Smith 的紀錄：先在依名字排序的 index file 中搜尋。',
    'Index 中 Smith 那一列存的是 pointer，指向 relative file 的 block 95。',
    '依 pointer 直接讀取 block 95，不必從頭掃過整個檔案。',
  ]"
  :boxes="[
    { x: 0, y: 0, w: 440, h: 430, c: 'outer', t: 'Index file', at: 'top' },
    { x: 20, y: 66, w: 400, h: 64, c: 'node', t: 'Adams      block 12', m: true },
    { x: 20, y: 150, w: 400, h: 64, c: 'node', t: 'Arthur     block 27', m: true },
    { x: 20, y: 234, w: 400, h: 64, c: 'node', t: 'Asher      block 31', m: true },
    { x: 20, y: 318, w: 400, h: 64, c: 'node', t: 'Smith      block 95', m: true, hl: [1, 2] },
    { x: 1000, y: 0, w: 440, h: 430, c: 'outer', t: 'Relative file', at: 'top' },
    { x: 1020, y: 66, w: 400, h: 64, c: 'bar', t: 'block 12' },
    { x: 1020, y: 150, w: 400, h: 64, c: 'bar', t: 'block 27' },
    { x: 1020, y: 234, w: 400, h: 64, c: 'bar', t: 'block 31' },
    { x: 1020, y: 318, w: 400, h: 64, c: 'bar', t: 'block 95', hl: [3] },
  ]"
  :lines="[
    { p: [[420, 350], [1016, 350]], from: 2, hl: [2] },
  ]"
  :labels="[
    { x: 718, y: 336, t: 'pointer', from: 2 },
  ]"
/>

---
layout: compare
chapter: Ch 2 · Access Methods
corner: 項目
left: Sequential access
right: Direct access
reveal: true
clicks: 3
rows:
  - [操作的參數, 不需要位置，永遠處理下一筆, 需要 block 編號]
  - [讀取第 n 筆, 從目前位置往後讀到第 n 筆, 一次讀取第 n 個 block]
  - [適合的用途, 編譯器讀原始碼、播放影片, 資料庫依編號查詢紀錄]
---

# Sequential 與 Direct Access 的比較

---
layout: quiz
chapter: Ch 2 · Access Methods
question: Q2．先查存放 pointer 的小檔案，再直接讀取紀錄所在的 block，屬於哪一種方法？
clicks: 1
answer: 2
options:
  - Sequential access
  - Direct access
  - Index access
  - Contiguous allocation
---

先查 index 找到 pointer，再依 pointer 直接讀取，是 index access。Index access 建立在 direct access 之上，多了一層 index。Contiguous allocation 是磁碟空間的配置方式，不是 access method。
