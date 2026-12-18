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
clicks: 4
takeaway: 檔案很大時 index 本身也會變大，可以再替 index 建一層 index。
---

# Index Access 的查詢過程

<IndexLookup
  :captions="[
    'people.dat 有 100 個 4096 bytes 的 block，其中 7 個各存一個人的資料。people.idx 是它的 index。',
    '用姓氏查詢 Smith 與 Jones，按下 Enter 後，先查 Smith。',
    'Index 依姓氏排序，可以用 binary search，找到後取得指向資料的 block 編號。',
    '資料檔是 relative file，由 block 編號算出位置，直接讀取 block 95，不必讀前面的 95 個 block。',
    '查 Smith 只讀取資料檔的一個 block。Jones 不在 index 中，完全不必讀取資料檔。',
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

---
layout: reference
chapter: Ch 2 · Access Methods
clicks: 3
---

# 小結：三種 Access Method 的異同

<RevealTable
  :head="['方法', '怎麼找到資料', '適合']"
  :rows="[
    ['Sequential', '從目前位置往後讀下一筆', '編譯器讀原始碼、播放影片'],
    ['Direct', '依 block 編號直接讀取', '資料庫依編號查詢紀錄'],
    ['Index', '先查 index 找到 pointer，再直接讀取', '在大檔案中依關鍵字查詢'],
  ]"
/>
