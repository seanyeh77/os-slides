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
clicks: 4
takeaway: ROM 裡只放最小的 bootstrap，完整的 bootstrap 放在 boot disk 的 boot block，方便更新。
---

# 從磁碟開機

<Dg draw :w="1700" :h="520" :steps="5" label="Boot sequence from ROM to the kernel"
  :captions="[
    '開機後 CPU 先執行 ROM 中的 bootstrap，檢查並初始化 CPU、記憶體與 device controller。',
    'Bootstrap 把第一個 sector 的 MBR（master boot record）讀入記憶體，結尾是 55 AA 才執行。',
    'MBR 的 boot code 在 partition table 中找出標示為 active 的 boot partition。找不到時，開機停止。',
    '把 boot partition 的第一個 sector，也就是 boot sector，讀入記憶體並執行。',
    'Boot sector 的程式繼續載入 kernel。Kernel 開始執行後，掛載 file system 並建立第一個 process。',
  ]"
  :boxes="[
    { x: 0, y: 0, w: 340, h: 170, c: 'outer', t: 'ROM', at: 'top' },
    { x: 20, y: 66, w: 300, h: 84, c: 'node', t: 'Bootstrap', hl: [1] },
    { x: 440, y: 0, w: 1260, h: 170, c: 'outer', t: 'Memory', at: 'top' },
    { x: 460, y: 66, w: 300, h: 84, c: 'svc', t: 'MBR boot code', from: 2, seq: 1, hl: [2, 3] },
    { x: 1150, y: 66, w: 300, h: 84, c: 'svc', t: 'Boot sector code', from: 4, seq: 1, hl: [4] },
    { x: 1470, y: 66, w: 200, h: 84, c: 'svc', t: 'Kernel', from: 5, seq: 1, hl: [5] },
    { x: 440, y: 300, w: 1260, h: 220, c: 'outer', t: 'Boot disk', at: 'top' },
    { x: 460, y: 370, w: 300, h: 130, c: 'bar', t: 'MBR\nboot code\npartition table', hl: [2] },
    { x: 780, y: 370, w: 160, h: 130, c: 'node', t: 'Partition 1' },
    { x: 960, y: 370, w: 720, h: 130, c: 'node', t: { 1: 'Partition 2', 3: 'Partition 2, active' }, at: 'top', hl: [3] },
    { x: 1200, y: 425, w: 200, h: 60, c: 'bar', t: 'Boot sector', hl: [4] },
    { x: 1480, y: 425, w: 180, h: 60, c: 'bar', t: 'Kernel file', hl: [5] },
  ]"
  :lines="[
    { p: [[610, 370], [610, 154]], from: 2, hl: [2] },
    { p: [[1300, 425], [1300, 154]], from: 4, hl: [4] },
    { p: [[1570, 425], [1570, 154]], from: 5, hl: [5] },
  ]"
/>

---
layout: figure
chapter: Ch 3 · Disk Management
clicks: 5
---

# Sector Sparing：以備用 Sector 取代 Bad Block

<Dg draw :w="1640" :h="440" :steps="6" label="Sector sparing remaps a bad block to a spare sector"
  :captions="[
    'OS 要求讀取 block 87，disk controller 讀出這個 sector 的資料與 ECC。',
    'Controller 重新計算 ECC，與 sector 中的不符，而且無法更正，判定 block 87 損壞。',
    'Controller 向 OS 回報錯誤，不會傳回資料。',
    '下次開機時，OS 以特殊指令要求 controller 用備用的 spare sector 取代 block 87。',
    '原本的資料已經遺失，要從備份寫回。寫入 block 87 時，controller 改寫到 spare sector。',
    '之後 OS 仍然讀取 block 87，controller 轉換成 spare sector 的位置，OS 使用的編號不變。',
  ]"
  :boxes="[
    { x: 0, y: 140, w: 280, h: 160, c: 'node', t: 'OS' },
    { x: 540, y: 140, w: 320, h: 160, c: 'svc', t: { 1: 'Disk controller', 4: 'Disk controller\nblock 87 at spare' }, hl: [2, 4] },
    { x: 1000, y: 0, w: 640, h: 440, c: 'outer', t: 'Disk', at: 'top' },
    { x: 1030, y: 100, w: 180, h: 80, c: 'bar', t: 'block 86' },
    { x: 1230, y: 100, w: 180, h: 80, c: { 1: 'bar', 2: 'plain' }, t: { 1: 'block 87', 2: 'bad 87' }, hl: [2] },
    { x: 1430, y: 100, w: 180, h: 80, c: 'bar', t: 'block 88' },
    { x: 1230, y: 320, w: 180, h: 80, c: { 1: 'node', 5: 'bar' }, t: { 1: 'spare', 5: 'block 87' }, hl: [5] },
  ]"
  :lines="[
    { p: [[280, 190], [536, 190]], until: 1, hl: [1] },
    { p: [[540, 250], [284, 250]], from: 3, until: 3, hl: [3] },
    { p: [[280, 190], [536, 190]], from: 4, until: 5, hl: [4, 5] },
    { p: [[280, 190], [536, 190]], from: 6, hl: [6] },
    { p: [[860, 190], [930, 190], [930, 60], [1320, 60], [1320, 96]], until: 1, hl: [1] },
    { p: [[860, 250], [930, 250], [930, 360], [1226, 360]], from: 5, until: 5, hl: [5] },
    { p: [[860, 250], [930, 250], [930, 360], [1226, 360]], from: 6, seq: 1, hl: [6] },
  ]"
  :labels="[
    { x: 408, y: 174, t: 'read 87', until: 1 },
    { x: 408, y: 286, t: 'error', from: 3, until: 3 },
    { x: 408, y: 174, t: { 4: 'replace 87', 5: 'write 87', 6: 'read 87' }, from: 4 },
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

---
layout: reference
chapter: Ch 3 · Disk Management
clicks: 3
---

# 小結：Disk Management

<RevealTable
  :head="['項目', '內容']"
  :rows="[
    ['Formatting', 'Low-level formatting、partition、logical formatting'],
    ['Bad block', '簡單的磁碟手動標記，進階的磁碟由 controller 以備用 sector 取代'],
    ['Swap space', '放在一般檔案中容易調整大小，放在 raw partition 速度較快'],
  ]"
/>
