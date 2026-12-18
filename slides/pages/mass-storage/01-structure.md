---
layout: section
number: 1
chapter: Ch 1 · Disk Structure
---

# Disk Structure

- **1.1** Logical Block
- **1.2** CLV 與 CAV
- **1.3** Disk I/O

---
layout: definition
chapter: Ch 1 · Disk Structure
term: Logical Block
kind: TERM
clicks: 1
---

磁碟對外呈現為一個很大的一維陣列，陣列的每一格是一個 logical block，也就是最小的傳輸單位，通常是一個 sector。

::example::

Sector 0 是最外圈 cylinder 第一條 track 的第一個 sector。編號先走完這條 track，再走同一個 cylinder 的其他 track，接著由外往內走到下一個 cylinder。

---
layout: compare
chapter: Ch 1 · Disk Structure
corner: 項目
left: CLV，constant linear velocity
right: CAV，constant angular velocity
reveal: true
clicks: 6
rows:
  - [Bit 密度, 每條 track 相同, 內圈較高]
  - [每條 track 的 sector, 外圈較多, 每條 track 相同]
  - [轉速, 讀內圈時轉得較快, 固定]
  - [好處, 外圈放更多 sector，容量較大, 不必改變轉速，隨機存取快]
  - [代價, 磁頭換位置時要等轉速改變，隨機存取慢, 外圈密度較低，容量較小]
  - [應用, CD-ROM、DVD-ROM：從頭讀到尾, 硬碟：到處跳著讀]
---

# 每條 Track 的 Sector 數

---
layout: textbook
chapter: Ch 1 · Disk Structure
clicks: 3
---

# Disk I/O

<div class="deflist">
  <div v-click="1"><b>I/O bus</b><span>磁碟透過 I/O bus 接到電腦，例如 EIDE、ATA、SATA、USB、SCSI。</span></div>
  <div v-click="2"><b>Host controller</b><span>位於電腦端，負責控制 bus。</span></div>
  <div v-click="3"><b>Disk controller</b><span>內建在磁碟機中，接收 host controller 的命令並操作磁碟。</span></div>
</div>

::note::

<Note :notes="[
  '',
  '',
  'OS 只和 host controller 溝通。',
  '',
]" />

---
layout: reference
chapter: Ch 1 · Disk Structure
clicks: 3
---

# 小結：Disk Structure

<RevealTable
  :head="['項目', '內容']"
  :rows="[
    ['Logical block', '磁碟看成一維陣列，sector 0 在最外圈，由外往內編號'],
    ['每條 track 的 sector', 'CLV 外圈較多，CAV 每條 track 相同'],
    ['Disk I/O', 'OS 只和 host controller 溝通，命令經 bus 送到 disk controller'],
  ]"
/>
