---
layout: section
number: 3
chapter: Ch 3 · Storage Structure
---

# Storage Structure

- **3.1** Storage-Device Hierarchy
- **3.2** Caching 與一致性

---
layout: reference
chapter: Ch 3 · Storage Structure
---

# Storage-Device Hierarchy

| 層級 | 裝置 | Volatile |
| --- | --- | --- |
| 1 | Register | 是 |
| 2 | Cache | 是 |
| 3 | Main memory | 是 |
| 4 | Solid-state disk | 否 |
| 5 | Magnetic disk | 否 |
| 6 | Optical disk | 否 |
| 7 | Magnetic tape | 否 |

表中由上到下由快到慢：越上層越快、越貴、容量越小。

---
layout: textbook
chapter: Ch 3 · Storage Structure
clicks: 2
---

# Main Memory 與 Secondary Storage

<div class="deflist">
  <div v-click="1"><b>Main memory</b><span>CPU 唯一能直接存取的大容量儲存媒介，也就是 RAM。</span></div>
  <div v-click="2"><b>Secondary storage</b><span>Main memory 的延伸，提供大容量的 nonvolatile 空間，例如 magnetic disk。磁碟上的資料必須先透過 I/O 搬到 main memory，CPU 才能使用。</span></div>
</div>

::note::

<Note :notes="['', 'RAM 是 random access memory 的縮寫。', 'Nonvolatile 表示斷電後資料仍在。']" />

---
layout: compare
chapter: Ch 3 · Storage Structure
corner: 項目
left: DRAM
right: SRAM
reveal: true
clicks: 5
rows:
  - [每個 bit 的電晶體數（個）, 1, 6]
  - [耗電, 較低, 較高]
  - [Refresh, 需要週期性 refresh, 不需要，通電就能保持]
  - [存取時間（ns）, 80 到 250, 0.5 到 25]
  - [用途, Main memory, Cache memory]
---

# DRAM 與 SRAM

---
layout: reference
chapter: Ch 3 · Storage Structure
clicks: 4
---

# Magnetic Disk 的存取時間

<RevealTable
  :head="['組成', '計算方式']"
  :rows="[
    ['Transfer time', '資料量除以 transfer rate'],
    ['Positioning time', 'Seek time 加上 rotational latency'],
    ['Seek time', '讀寫頭移動到目標 cylinder 的時間'],
    ['Rotational latency', '等目標 sector 轉到讀寫頭下方的時間'],
  ]"
/>

---
layout: definition
chapter: Ch 3 · Storage Structure
term: Caching
kind: TERM
clicks: 1
---

把正在使用的資料暫時從較慢的儲存裝置複製到較快的裝置。需要資料時先檢查 cache，在裡面就直接使用，不在就先複製到 cache 再使用。

::example::

CPU 讀變數 x 時先找 cache，找不到才到 main memory 讀，並把 x 留在 cache 中供下次使用。

---
layout: reference
chapter: Ch 3 · Storage Structure
clicks: 3
---

# Coherency 與 Consistency

<RevealTable
  :head="['情境', '處理方式']"
  :rows="[
    ['Single task', '沒有問題，永遠使用最上層的副本'],
    ['Multi-task', '必須確保每個 task 拿到最新的值'],
    ['Distributed system', '更困難，副本分散在不同的電腦上'],
  ]"
/>

同一份資料可能同時出現在 disk、main memory、cache 與 register，修改其中一份後，其他副本就不一致。

---
layout: quiz
chapter: Ch 3 · Storage Structure
question: Q3．CPU 可以直接存取下列哪一種儲存裝置的資料？
clicks: 1
answer: 2
options:
  - Magnetic disk
  - Solid-state disk
  - Main memory
  - Magnetic tape
---

Main memory 是 CPU 唯一能直接存取的大容量儲存媒介。磁碟與磁帶上的資料都必須先透過 I/O 搬到 main memory。
