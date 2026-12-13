---
layout: section
number: 4
chapter: Ch 4 · Page Table Structure
---

# Page Table Structure

- **4.1** Hierarchical Paging
- **4.2** Hashed Page Table
- **4.3** Inverted Page Table

---
layout: statement
chapter: Ch 4 · Page Table Structure
---

# 一份 Page Table 可能需要 4 MB 的連續記憶體

4 GB 的 logical address space、page size 4 KB 時有 2²⁰ 個 entry，每個 4 B。

---
layout: reference
chapter: Ch 4 · Page Table Structure
clicks: 3
---

# Two-level Paging

<RevealTable
  :head="['欄位', '位元數（bit）', '意義']"
  :rows="[
    ['p1', '10', 'Outer page table 的 index，共 1024 個 entry'],
    ['p2', '10', 'Inner page table 的 index，每張 1024 個 entry'],
    ['d', '12', 'Page 內的 offset，page size 4 KB'],
  ]"
  :num="[1]"
/>

32 bit 位址。1024 個 entry × 4 B = 4 KB，每張表剛好放進一個 page，沒用到的區域不必建立 inner page table。一次存取要讀 3 次記憶體。

---
layout: reference
chapter: Ch 4 · Page Table Structure
clicks: 2
---

# 64 bit 位址的兩種切法

<RevealTable
  :head="['切法（bit）', 'Outer page table 大小', '記憶體存取（次）']"
  :rows="[
    ['42 + 10 + 12', '2⁴² × 4 B = 16 TB', '3'],
    ['12 + 10 + 10 + 10 + 10 + 12', '2¹² × 4 B = 16 KB', '6'],
  ]"
  :num="[2]"
/>

每個 entry 4 B。層數越多每張表越小，但一次存取要讀的次數越多，所以 64 bit 系統不適合只用 hierarchical paging。

---
layout: definition
chapter: Ch 4 · Page Table Structure
term: Hashed Page Table
kind: TERM
clicks: 1
---

把 virtual page number 經過 hash function 放進 hash table，同一個 bucket 的 element 串成 linked list，每個 element 記錄 page number、frame number 與 next pointer。常用於大於 32 bit 的位址空間。

::example::

Hash function 為 p 除以 5 的餘數，page 14、59、54 都放在 bucket 4，查 page 54 時要依序比對 14、59 才找到。

---
layout: definition
chapter: Ch 4 · Page Table Structure
term: Inverted Page Table
kind: TERM
clicks: 1
---

整個系統只有一份表，每個實體 frame 一個 entry，記錄（PID, page number）。查詢時用（PID, p）搜尋整張表，找到的 entry 位置 i 就是 frame number。

::example::

省下所有 process 的 page table 空間，代價是每次存取都要搜尋，而且一個 frame 只能記錄一組，難以共用 page。

---
layout: reference
chapter: Ch 4 · Page Table Structure
clicks: 3
---

# 三種結構的比較

<RevealTable
  :head="['結構', '解決的問題', '缺點']"
  :rows="[
    ['Hierarchical', '大表切成小表，不需要連續的大空間', '層數越多存取次數越多'],
    ['Hashed', '位址空間很大但使用稀疏時省空間', 'Pointer 佔空間，走訪 chain 花時間'],
    ['Inverted', '大小只與實體記憶體有關', '搜尋慢，難以共用 page'],
  ]"
/>
