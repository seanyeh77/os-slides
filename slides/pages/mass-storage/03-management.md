---
layout: section
number: 3
chapter: Ch 3 · Disk Management
---

# Disk Management

- **3.1** Disk Formatting
- **3.2** Boot Block
- **3.3** Bad Blocks
- **3.4** Swap-Space Management

---
layout: focus
chapter: Ch 3 · Disk Management
clicks: 2
items:
  - label: Step 1
    title: Low-Level Formatting
    text: 又稱 physical formatting，把磁碟分成 disk controller 可以讀寫的 sector。每個 sector 由 header、data area、trailer 組成，header 與 trailer 存放 sector 編號與 ECC。
  - label: Step 2
    title: Partition
    text: OS 把磁碟分成一個或多個由連續 cylinder 組成的 partition。
  - label: Step 3
    title: Logical Formatting
    text: 在 partition 上建立 file system，之後才能存放檔案。
---

# Disk Formatting 的三個步驟

---
layout: definition
chapter: Ch 3 · Disk Management
term: ECC
kind: Error-Correcting Code
clicks: 1
---

依 data area 所有 bytes 計算出來的檢查碼。寫入時一併存入 sector，讀取時重新計算並比對，可以發現資料錯誤，錯誤不多時還能更正。

::example::

Data area 的大小通常是 512 bytes、1 KB 或 4 KB。

---
layout: figure
chapter: Ch 3 · Disk Management
clicks: 3
takeaway: ROM 裡只放最小的 bootstrap，完整的 bootstrap 放在 boot disk 的 boot block，方便更新。
---

# 從磁碟開機

<Dg :w="1620" :h="200" :steps="4" label="Boot sequence from ROM to the boot sector"
  gloss="Bootstrap in ROM 存在 ROM 的開機程式、MBR boot code 主開機紀錄中的開機程式、Partition table 分割表、Boot sector 開機磁區"
  :captions="[
    '執行 ROM 中的 bootstrap code，初始化 CPU、register、device controller 與記憶體。',
    '讀取 boot disk 第一個 sector 的 MBR，執行其中的 boot code。',
    'MBR 中的 partition table 指出哪一個是 boot partition。',
    '讀取 boot partition 的 boot sector，繼續載入 OS。',
  ]"
  :boxes="[
    { x: 0, y: 60, w: 330, h: 80, c: 'node', t: 'Bootstrap in ROM', hl: [1] },
    { x: 430, y: 60, w: 330, h: 80, c: 'svc', t: 'MBR boot code', hl: [2] },
    { x: 860, y: 60, w: 330, h: 80, c: 'svc', t: 'Partition table', hl: [3] },
    { x: 1290, y: 60, w: 330, h: 80, c: 'bar', t: 'Boot sector', hl: [4] },
  ]"
  :lines="[
    { p: [[330, 100], [426, 100]], from: 2, hl: [2] },
    { p: [[760, 100], [856, 100]], from: 3, hl: [3] },
    { p: [[1190, 100], [1286, 100]], from: 4, hl: [4] },
  ]"
/>

---
layout: figure
chapter: Ch 3 · Disk Management
clicks: 3
---

# Sector Sparing：以備用 Sector 取代 Bad Block

<Dg :w="1640" :h="440" :steps="4" label="Sector sparing remaps a bad block to a spare sector"
  gloss="示意圖。spare 備用 sector、bad 損壞、remap 重新對應、error 錯誤回報"
  :captions="[
    'OS 要求讀取 block 87。',
    'Disk controller 發現 block 87 是 bad block，回報 OS 發生錯誤。',
    '下次開機時，controller 把 block 87 對應到一個備用的 spare sector。',
    'OS 再要求 block 87，controller 改讀 spare sector，OS 不必知道發生過替換。',
  ]"
  :boxes="[
    { x: 0, y: 180, w: 260, h: 80, c: 'node', t: 'OS' },
    { x: 440, y: 180, w: 320, h: 80, c: 'svc', t: 'Disk controller' },
    { x: 940, y: 0, w: 700, h: 440, c: 'outer', t: 'Disk', at: 'top' },
    { x: 970, y: 100, w: 190, h: 80, c: 'bar', t: 'block 86' },
    { x: 1190, y: 100, w: 190, h: 80, c: { 1: 'bar', 2: 'plain' }, t: { 1: 'block 87', 2: 'bad 87' }, hl: [2] },
    { x: 1410, y: 100, w: 190, h: 80, c: 'bar', t: 'block 88' },
    { x: 1190, y: 320, w: 190, h: 80, c: { 1: 'node', 3: 'bar' }, t: { 1: 'spare', 3: 'block 87' }, hl: [3, 4] },
  ]"
  :lines="[
    { p: [[260, 210], [436, 210]], hl: [1, 4] },
    { p: [[760, 200], [860, 200], [860, 56], [1285, 56], [1285, 96]], until: 3, hl: [1] },
    { p: [[440, 240], [264, 240]], from: 2, until: 2, hl: [2] },
    { p: [[1285, 180], [1285, 316]], from: 3, dash: true, hl: [3] },
    { p: [[760, 240], [900, 240], [900, 360], [1186, 360]], from: 4, hl: [4] },
  ]"
  :labels="[
    { x: 348, y: 196, t: 'read 87' },
    { x: 348, y: 276, t: 'error', from: 2, until: 2 },
    { x: 1300, y: 256, t: 'remap', a: 'start', from: 3 },
  ]"
/>

---
layout: compare
chapter: Ch 3 · Disk Management
corner: 項目
left: 簡單的磁碟，例如 IDE
right: 進階的磁碟，例如 SCSI
reveal: true
clicks: 3
rows:
  - [誰處理, 以 format 程式手動在 FAT 標記 bad block, Disk controller 自動維護 bad block 清單]
  - [處理方式, 標記後不再配置給檔案, 'Sector sparing：對應到備用 sector。Sector slipping：後面的 sector 往後挪一格']
  - [副作用, 可用空間變少, 備用 sector 若在別的 cylinder，可能影響 disk scheduling 的效果]
---

# 處理 Bad Block 的兩種方式

---
layout: compare
chapter: Ch 3 · Disk Management
corner: 項目
left: 一般 file system 中的檔案
right: 獨立的 raw partition
reveal: true
clicks: 3
rows:
  - [例子, Windows NT, UNIX、Linux]
  - [效率, 要經過 file system，效率較差, 由 swap-space manager 直接管理，速度較快]
  - [彈性, 大小容易調整, 大小固定，要重新切 partition 才能改變]
---

# Swap Space 放在哪裡

---
layout: reference
chapter: Ch 3 · Disk Management
clicks: 5
---

# Swap Space 的配置方式

<RevealTable
  :head="['系統', '做法']"
  :rows="[
    ['早期', '整個 process 在記憶體與連續的磁碟區域之間搬移'],
    ['Paging 之後', '只把 page 搬到 swap space'],
    ['Solaris 1', 'Text segment 從 file system 讀入，換出時直接丟棄，只有 stack、heap 等 anonymous memory 放進 swap space'],
    ['Solaris 2', '到 page 真的被換出時才配置 swap space，而不是在建立 virtual memory 時'],
    ['Linux', '同時支援 file 與 raw partition，多個 process 可以共用同一個 swap slot'],
  ]"
/>
