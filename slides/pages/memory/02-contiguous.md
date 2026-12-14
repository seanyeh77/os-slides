---
layout: section
number: 2
chapter: Ch 2 · Swapping and Allocation
---

# Swapping 與 Contiguous Allocation

- **2.1** Swapping
- **2.2** First-fit、Best-fit 與 Worst-fit
- **2.3** Fragmentation

---
layout: definition
chapter: Ch 2 · Swapping and Allocation
term: Swapping
kind: TERM
clicks: 1
---

把 process 換出到 backing store，之後再搬回記憶體繼續執行，由 medium-term scheduler 使用。Backing store 是磁碟上存放換出內容的空間，常用獨立的 partition，也可以是檔案。

::example::

Roll out、roll in：把 priority 低的 process 換出去，讓 priority 高的 process 進來。

---
layout: textbook
chapter: Ch 2 · Swapping and Allocation
clicks: 3
---

# Swapping 的限制

<div class="deflist">
  <div v-click="1"><b>搬回的位置</b><span>Compile time 與 load time binding 必須搬回原本的位址，execution time binding 可以換位置。</span></div>
  <div v-click="2"><b>Pending I/O</b><span>正在等 I/O 的 process 不能換出，I/O 完成時資料會寫進它原本的記憶體，那塊可能已分給別人。</span></div>
  <div v-click="3"><b>Swap 時間</b><span>主要是 transfer time，與換出的記憶體大小成正比。</span></div>
</div>

::note::

<Note :notes="['', '', '另一個解法是 I/O 一律透過 OS buffer 進行。', '']" />

---
layout: compare
chapter: Ch 2 · Swapping and Allocation
corner: 項目
left: Fixed partition
right: Variable-size partition
reveal: true
clicks: 2
rows:
  - [做法, 記憶體切成固定大小的 partition，每個 process 放一個, Process 到達時分配一個夠大的 hole，釋放後與相鄰的 hole 合併]
  - [Fragmentation, Internal, External]
---

# 兩種 Contiguous Allocation

---
layout: focus
chapter: Ch 2 · Swapping and Allocation
clicks: 2
items:
  - label: 策略 1
    title: First-fit
    text: 分配第一個夠大的 hole，找到就停，速度最快。
  - label: 策略 2
    title: Best-fit
    text: 分配夠大的 hole 中最小的一個，剩下的空間最小，必須搜尋整個 list。
  - label: 策略 3
    title: Worst-fit
    text: 分配最大的 hole，讓剩下的空間還能再用，也必須搜尋整個 list。
---

# 從 Hole 中分配記憶體

---
layout: reference
chapter: Ch 2 · Swapping and Allocation
clicks: 4
---

# 三種策略的配置結果

<RevealTable
  :head="['請求（KB）', 'First-fit', 'Best-fit', 'Worst-fit']"
  :rows="[
    ['212', '500 的 hole，剩 288', '300 的 hole，剩 88', '600 的 hole，剩 388'],
    ['417', '600 的 hole，剩 183', '500 的 hole，剩 83', '500 的 hole，剩 83'],
    ['112', '288 的 hole，剩 176', '200 的 hole，剩 88', '388 的 hole，剩 276'],
    ['426', '沒有夠大的 hole', '600 的 hole，剩 174', '沒有夠大的 hole'],
  ]"
  :num="[0]"
/>

Hole 由低位址到高位址為 100、500、200、300、600 KB，表中的數字單位都是 KB。只有 best-fit 能滿足所有請求。

---
layout: compare
chapter: Ch 2 · Swapping and Allocation
corner: 項目
left: External fragmentation
right: Internal fragmentation
reveal: true
clicks: 2
rows:
  - [意義, 空閒記憶體總量足夠，但不連續, 分配出去卻沒有用到的記憶體]
  - [發生在, Variable-size partition, Fixed partition]
---

# 兩種 Fragmentation

---
layout: statement
chapter: Ch 2 · Swapping and Allocation
---

# Compaction 只能用在 Execution Time Binding

把空閒記憶體搬到一起之後，process 的位址必須重新對應。
