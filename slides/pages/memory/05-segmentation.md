---
layout: section
number: 5
chapter: Ch 5 · Segmentation
---

# Segmentation

- **5.1** Segment Table
- **5.2** Paging 與 Segmentation
- **5.3** Segmentation with Paging

---
layout: definition
chapter: Ch 5 · Segmentation
term: Segmentation
kind: TERM
clicks: 1
---

配合使用者對記憶體看法的管理方式。程式是一組 segment，每個 segment 是一個邏輯單位，logical address 寫成（segment number, offset）。

::example::

Main program、function、stack、symbol table、array 各是一個 segment。

---
layout: textbook
chapter: Ch 5 · Segmentation
clicks: 3
---

# Segmentation 的位址轉換

<div class="deflist">
  <div v-click="1"><b>查表</b><span>用 segment number 查 segment table，得到這個 segment 的 base 與 limit。</span></div>
  <div v-click="2"><b>檢查</b><span>Offset 必須小於 limit，否則 trap，視為 addressing error。</span></div>
  <div v-click="3"><b>相加</b><span>Physical address = base + offset。</span></div>
</div>

::note::

<Note :notes="['', 'STBR 存放 segment table 的位址，STLR 存放 segment 的數量。', '', 'Segment 2 的 base 4300、limit 400：offset 53 得到 4353，offset 500 則 trap。']" />

---
layout: compare
chapter: Ch 5 · Segmentation
corner: 項目
left: Paging
right: Segmentation
reveal: true
clicks: 4
rows:
  - [長度, 固定, 不固定]
  - [Fragmentation, Internal, External]
  - [Table entry, Page number 對應 frame number, Segment number 對應 base 與 limit]
  - [觀點, 實體記憶體, 使用者程式]
---

# Paging 與 Segmentation

---
layout: focus
chapter: Ch 5 · Segmentation
clicks: 3
items:
  - label: 步驟 1
    title: CPU
    text: CPU 產生 logical address，交給 segmentation unit。
  - label: 步驟 2
    title: Segmentation Unit
    text: 查 segment table，產生 linear address。
  - label: 步驟 3
    title: Paging Unit
    text: 把 linear address 切成 page number 與 offset，查 page table。
  - label: 步驟 4
    title: Physical Address
    text: 得到 main memory 的 physical address。兩個 unit 合起來就是 MMU。
---

# Segmentation with Paging

---
layout: reference
chapter: Ch 5 · Segmentation
clicks: 4
---

# 轉換 Logical Address 0x448

<RevealTable
  :head="['步驟', '計算', '結果']"
  :rows="[
    ['1', '0x448 = 010 001001000，8 個 segment 需要 3 bit', 'Segment 2，offset 72'],
    ['2', '查 segment 2：base 為 118，72 小於 limit，118 + 72 = 190', 'Linear address 010111110'],
    ['3', 'Page size 32 B 需要 5 bit offset', 'Page 5，offset 30'],
    ['4', '查 page table，page 5 放在 frame 2', 'Physical address 001011110'],
  ]"
/>

實體記憶體 512 B、page size 32 B、程式最多 8 個 segment，segment table 與 page table 的內容來自原講義的例題。

---
layout: quiz
chapter: Ch 5 · Segmentation
question: Q3．Base 4300、limit 400 的 segment 2，存取（2, 500）的結果？
clicks: 1
answer: 3
options:
  - '4800'
  - '4700'
  - '4300'
  - Trap
---

Offset 500 不小於 limit 400，超出 segment 的範圍，硬體 trap 到作業系統。Offset 53 才合法，得到 4300 + 53 = 4353。
