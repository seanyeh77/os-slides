---
layout: section
number: 3
chapter: Ch 3 · Paging
---

# Paging

- **3.1** Page 與 Frame
- **3.2** Address Translation
- **3.3** TLB 與 EMAT
- **3.4** Protection 與 Shared Pages

---
layout: textbook
chapter: Ch 3 · Paging
clicks: 3
---

# Page 與 Frame

<div class="deflist">
  <div v-click="1"><b>Frame</b><span>實體記憶體切成固定大小的 block。</span></div>
  <div v-click="2"><b>Page</b><span>Logical address space 切成同樣大小的 block，n 個 page 的程式找 n 個空的 frame 載入。</span></div>
  <div v-click="3"><b>Page table</b><span>每個 process 一份，記錄每個 page 放在哪個 frame。</span></div>
</div>

::note::

<Note :notes="['', '', '', 'Process 的實體位址可以不連續，沒有 external fragmentation，internal fragmentation 只發生在最後一個 page。']" />

---
layout: figure
chapter: Ch 3 · Paging
clicks: 8
---

# Paging 的位址轉換

<PageAddr
  :captions="[
    'nm 列出變數 data 的 logical address。Page size 是 4 KB，也就是 0x1000。',
    'load 讀取兩個位址。每次讀取都由 MMU 轉換位址，不經過 OS。',
    '4 KB 等於 2 的 12 次方，所以最後 12 bit（3 個十六進位數字）是 offset，其餘是 page number。',
    'MMU 以 page number 查 page table。Entry 的 valid bit 為 1，而且 access 允許讀取，才取出 frame number。Linux 不讓一般使用者看到 frame number，這裡寫成 f。',
    'Frame number 取代 page number，offset 不變，組成 physical address。',
    'Physical address 指向 frame f 裡 offset 為 0x0d0 的 byte。',
    '第一個位址讀到 data 的內容 A，load 接著讀取 0x3a40d0。',
    'Page 0x3a4 的 valid bit 為 0，沒有 frame number 可用，MMU 發出 trap，不會存取記憶體。',
    'OS 確認 load 不能使用這個位址，終止 load，terminal 顯示 Segmentation fault。',
  ]"
/>

---
layout: textbook
chapter: Ch 3 · Paging
clicks: 3
---

# 計算 Physical Address

<div class="deflist">
  <div v-click="1"><b>條件</b><span>Page size 1 KB，page 2 放在 frame 5，logical address 的 page number 為 2、offset 為 20。</span></div>
</div>

<div v-click="2" class="formula">

$\text{physical address} = \text{frame number} \times \text{page size} + \text{offset}$

</div>

<div v-click="3" class="formula">

$5 \times 1024 + 20 = 5140$

</div>

---
layout: reference
chapter: Ch 3 · Paging
clicks: 5
---

# 32 bit Logical 與 36 bit Physical Address

<RevealTable
  :head="['項目', '計算', '結果']"
  :rows="[
    ['Page offset', 'Page size 4 KB = 2¹² B', '12 bit'],
    ['Page number', '32 − 12', '20 bit，2²⁰ 個 page table entry'],
    ['程式最大記憶體', '2³² B', '4 GB'],
    ['實體記憶體', '2³⁶ B', '64 GB'],
    ['Frame number', '36 − 12', '24 bit，2²⁴ 個 frame'],
  ]"
  :keep="2"
/>

---
layout: definition
chapter: Ch 3 · Paging
term: TLB
kind: TERM
clicks: 1
---

Translation look-aside buffer，page table 的 cache，用 associative memory 實作，所有 entry 同時比對 page number。Page table 放在記憶體中時，每次存取要讀 2 次記憶體，TLB hit 時只要 1 次。

::example::

TLB 由所有 process 共用，context switch 後要 flush，或在 entry 加上 address-space identifier 區分 process。

---
layout: reference
chapter: Ch 3 · Paging
clicks: 3
---

# Effective Memory-Access Time

<RevealTable
  :head="['TLB hit ratio（%）', '計算', 'EMAT（ns）']"
  :rows="[
    ['70', '0.70 × (20 + 100) + 0.30 × (20 + 100 + 100)', '150'],
    ['98', '0.98 × (20 + 100) + 0.02 × (20 + 100 + 100)', '122'],
    ['不用 TLB', '100 + 100', '200'],
  ]"
  :keep="2"
  :num="[0, 2]"
/>

TLB 搜尋 20 ns、記憶體存取 100 ns。TLB miss 時多讀一次記憶體中的 page table。

---
layout: definition
chapter: Ch 3 · Paging
term: Valid-Invalid Bit
kind: TERM
clicks: 1
---

Page table 每個 entry 附帶的 protection bit。Valid 表示這個 page 在 process 的 logical address space 內，invalid 表示不在，存取時 trap。另外可以有 read、write、execute 權限。

::example::

Process 只用到 0 到 10468，page size 2 KB 時 page 0 到 5 為 valid。Page 5 涵蓋到 12287，其中 10469 以後雖然 valid，卻不是 process 真正使用的範圍。

---
layout: definition
chapter: Ch 3 · Paging
term: Shared Page
kind: TERM
clicks: 1
---

多個 process 的 page table 把各自的 page 對應到同一個 frame，實體記憶體中只需要一份。共用的程式碼必須是 reentrant code，也就是執行過程中不會被修改。

::example::

三個 process 都執行同一個 text editor，三份 page table 都把 editor 的程式碼對應到 frame 3、4、6，各自的資料則放在不同的 frame。

---
layout: quiz
chapter: Ch 3 · Paging
question: Q2．TLB 搜尋 20 ns、記憶體存取 100 ns、hit ratio 80%，EMAT 是多少？
clicks: 1
answer: 1
options:
  - 120 ns
  - 140 ns
  - 150 ns
  - 200 ns
---

0.8 × (20 + 100) + 0.2 × (20 + 100 + 100) = 96 + 44 = 140 ns。
