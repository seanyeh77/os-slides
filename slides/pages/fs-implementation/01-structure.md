---
layout: section
number: 1
chapter: Ch 1 · File-System Structure
---

# File-System Structure

- **1.1** Layered File System
- **1.2** On-Disk 與 In-Memory 結構
- **1.3** Open 與 Read 的流程
- **1.4** VFS 與 Directory 實作

---
layout: textbook
chapter: Ch 1 · File-System Structure
clicks: 3
---

# Block 與 Sector

<div class="deflist">
  <div v-click="1"><b>傳輸單位</b><span>記憶體與磁碟之間以 block 為單位傳輸，一個 block 由一個或多個 sector 組成，一個 sector 通常是 512 bytes。</span></div>
  <div v-click="2"><b>多種格式</b><span>同一個 OS 可以同時支援多種 file system，例如 NTFS 與 FAT32。</span></div>
  <div v-click="3"><b>兩個介面</b><span>File system 的設計要處理兩件事：提供給使用者程式的介面，以及對實體磁碟的介面。</span></div>
</div>

::note::

<Note :notes="[
  '',
  '例如 block 為 4 KB 時，一個 block 由 8 個 512 bytes 的 sector 組成。',
  '',
  '前一份簡報 File System Interface 談的是第一個介面，這份談第二個。',
]" />

---
layout: figure
chapter: Ch 1 · File-System Structure
clicks: 4
---

# Layered File System

<Dg :w="1100" :h="580" :steps="5" label="Six layers of a file system from application to device"
  gloss="Logical 邏輯層、File-organization module 檔案組織模組、Basic 基本層、I/O control 裝置控制層"
  :captions="[
    'Logical file system：管理 directory 與 FCB，把檔名轉成 FCB，並檢查權限。',
    'File-organization module：知道檔案由哪些 block 組成，把 logical block 轉成 physical block，並管理 free space。',
    'Basic file system：對 device driver 發出讀寫某個 physical block 的一般指令，並管理 buffer 與 cache。',
    'I/O control：device driver 與 interrupt handler，把一般指令轉成硬體看得懂的命令。',
    'Devices：磁碟依命令讀寫指定的 sector。',
  ]"
  :boxes="[
    { x: 0, y: 0, w: 560, h: 60, c: 'plain', t: 'Application programs' },
    { x: 0, y: 104, w: 560, h: 60, c: 'svc', t: 'Logical file system', hl: [1] },
    { x: 0, y: 208, w: 560, h: 60, c: 'svc', t: 'File-organization module', hl: [2] },
    { x: 0, y: 312, w: 560, h: 60, c: 'svc', t: 'Basic file system', hl: [3] },
    { x: 0, y: 416, w: 560, h: 60, c: 'node', t: 'I/O control', hl: [4] },
    { x: 0, y: 520, w: 560, h: 60, c: 'bar', t: 'Devices', hl: [5] },
  ]"
  :lines="[
    { p: [[280, 60], [280, 100]] },
    { p: [[280, 164], [280, 204]], hl: [1] },
    { p: [[280, 268], [280, 308]], hl: [2] },
    { p: [[280, 372], [280, 412]], hl: [3] },
    { p: [[280, 476], [280, 516]], hl: [4] },
  ]"
  :labels="[
    { x: 310, y: 90, t: 'file name', a: 'start' },
    { x: 310, y: 194, t: 'logical block number', a: 'start', hl: [1] },
    { x: 310, y: 298, t: 'physical block number', a: 'start', hl: [2] },
    { x: 310, y: 402, t: 'generic block command', a: 'start', hl: [3] },
    { x: 310, y: 506, t: 'device command', a: 'start', hl: [4] },
  ]"
/>

---
layout: reference
chapter: Ch 1 · File-System Structure
clicks: 4
---

# On-Disk 結構

<RevealTable
  :head="['結構', '數量', '內容', 'UFS 的名稱', 'NTFS 的名稱']"
  :rows="[
    ['Boot control block', '每個 partition 一個', '從這個 partition 開機所需的資訊，空的代表沒有 OS', 'Boot block', 'Partition boot sector'],
    ['Partition control block', '每個 partition 一個', 'Block 數量與大小、free block 清單、free FCB 指標', 'Superblock', 'Master file table'],
    ['File control block', '每個檔案一個', '權限、大小、data block 的位置', 'Inode', '存在 master file table'],
    ['Directory structure', '每個 file system 一個', '組織所有檔案', 'Directory', '存在 master file table'],
  ]"
/>

---
layout: reference
chapter: Ch 1 · File-System Structure
clicks: 4
---

# In-Memory 結構

<RevealTable
  :head="['結構', '內容']"
  :rows="[
    ['In-memory partition table', '每個已 mount 的 partition 的資訊'],
    ['In-memory directory structure', '最近存取過的 directory 資訊'],
    ['System-wide open-file table', '每個已開啟檔案的 FCB 複本'],
    ['Per-process open-file table', 'File descriptor，指向 system-wide table 的 entry'],
  ]"
/>

---
layout: figure
chapter: Ch 1 · File-System Structure
clicks: 4
---

# open() 與 read() 的流程

<Dg :w="1600" :h="520" :steps="5" label="Structures used by open and read"
  gloss="User space 使用者空間、Kernel memory 核心記憶體、read in 讀入、copy 複製、Data blocks 資料 block"
  :captions="[
    'open(name)：先在記憶體中的 directory structure 搜尋檔名。',
    '記憶體中沒有時，從磁碟讀入 directory structure。',
    '找到檔案後，把它的 FCB 複製到 system-wide open-file table。',
    'Per-process table 新增一個 entry 指向它，entry 的編號就是回傳給程式的 file descriptor。',
    'read(fd)：由 fd 找到 per-process entry，再到 system-wide table 取得 data block 的位置並讀取。',
  ]"
  :boxes="[
    { x: 0, y: 0, w: 300, h: 520, c: 'outer', t: 'User space', at: 'top' },
    { x: 30, y: 90, w: 240, h: 64, c: 'plain', t: 'open(name)', m: true, hl: [1] },
    { x: 30, y: 370, w: 240, h: 64, c: 'plain', t: 'read(fd)', m: true, from: 5, hl: [5] },
    { x: 400, y: 0, w: 760, h: 520, c: 'outer', t: 'Kernel memory', at: 'top' },
    { x: 430, y: 90, w: 330, h: 64, c: 'node', t: 'Directory structure', hl: [1] },
    { x: 800, y: 230, w: 330, h: 64, c: 'svc', t: 'System-wide table', from: 3, hl: [3] },
    { x: 430, y: 370, w: 330, h: 64, c: 'svc', t: 'Per-process table', from: 4, hl: [4] },
    { x: 1260, y: 0, w: 340, h: 520, c: 'outer', t: 'Disk', at: 'top' },
    { x: 1280, y: 90, w: 300, h: 64, c: 'bar', t: 'Directory structure', hl: [2] },
    { x: 1280, y: 230, w: 300, h: 64, c: 'bar', t: 'FCB', hl: [3] },
    { x: 1280, y: 370, w: 300, h: 64, c: 'bar', t: 'Data blocks', hl: [5] },
  ]"
  :lines="[
    { p: [[270, 122], [426, 122]], hl: [1] },
    { p: [[1280, 122], [764, 122]], from: 2, hl: [2] },
    { p: [[1280, 262], [1134, 262]], from: 3, hl: [3] },
    { p: [[760, 402], [965, 402], [965, 298]], from: 4, hl: [4, 5] },
    { p: [[430, 386], [340, 386], [340, 138], [274, 138]], from: 4, until: 4, hl: [4] },
    { p: [[270, 402], [426, 402]], from: 5, hl: [5] },
    { p: [[1130, 280], [1200, 280], [1200, 402], [1276, 402]], from: 5, hl: [5] },
  ]"
  :labels="[
    { x: 1020, y: 108, t: 'read in', from: 2 },
    { x: 1205, y: 248, t: 'copy', from: 3 },
    { x: 352, y: 268, t: 'fd', a: 'start', from: 4, until: 4, hl: [4] },
  ]"
/>

---
layout: focus
chapter: Ch 1 · File-System Structure
clicks: 2
items:
  - label: Step 1
    title: 配置新的 FCB
    text: Logical file system 配置一個新的 FCB，記錄這個檔案的屬性。
  - label: Step 2
    title: 更新 Directory
    text: 將對應的 directory structure 讀入記憶體，加入新的檔名與 FCB。
  - label: Step 3
    title: 寫回磁碟
    text: 檔案關閉後，OS 將 directory structure 寫回磁碟，之後在 directory 中就看得到這個檔案。
---

# 建立檔案的步驟

---
layout: definition
chapter: Ch 1 · File-System Structure
term: VFS
kind: Virtual File System
clicks: 1
---

以物件導向的方式實作 file system。所有 file system 使用同一組系統呼叫，VFS 再依檔案所在的 partition，呼叫對應 file system 的實作。

::example::

程式以同樣的 `read()` 讀取本機 ext4 磁碟、USB 隨身碟上的 FAT32，以及遠端的 NFS 檔案。

---
layout: figure
chapter: Ch 1 · File-System Structure
takeaway: 新增一種 file system 只需要實作 VFS 規定的操作，上層的系統呼叫不必修改。
clicks: 3
---

# VFS 的架構

<Dg :steps="4" :captions="['程式只呼叫同一組 system call。', 'VFS 接收所有的呼叫。', 'VFS 依檔案所在的 partition，交給對應的 file system。', '各 file system 再存取自己的裝置。']" :w="1400" :h="494" label="VFS dispatches one interface to several file systems"
  gloss="System calls 系統呼叫、NFS client 網路檔案系統用戶端、Local disk 本機磁碟、USB drive 隨身碟、Network 網路"
  :boxes="[
    { x: 400, y: 0, from: 1, w: 600, h: 64, c: 'plain', t: 'System calls: open, read, write' },
    { x: 400, y: 150, from: 2, w: 600, h: 64, c: 'svc', t: 'VFS interface' },
    { x: 60, y: 300, from: 3, w: 320, h: 64, c: 'node', t: 'ext4' },
    { x: 540, y: 300, from: 3, w: 320, h: 64, c: 'node', t: 'FAT32' },
    { x: 1020, y: 300, from: 3, w: 320, h: 64, c: 'node', t: 'NFS client' },
    { x: 60, y: 430, from: 4, w: 320, h: 64, c: 'bar', t: 'Local disk' },
    { x: 540, y: 430, from: 4, w: 320, h: 64, c: 'bar', t: 'USB drive' },
    { x: 1020, y: 430, from: 4, w: 320, h: 64, c: 'bar', t: 'Network' },
  ]"
  :lines="[
    { from: 2, p: [[700, 64], [700, 146]] },
    { from: 3, p: [[700, 214], [700, 257], [220, 257], [220, 296]] },
    { from: 3, p: [[700, 214], [700, 296]] },
    { from: 3, p: [[700, 214], [700, 257], [1180, 257], [1180, 296]] },
    { from: 4, p: [[220, 364], [220, 426]] },
    { from: 4, p: [[700, 364], [700, 426]] },
    { from: 4, p: [[1180, 364], [1180, 426]] },
  ]"
/>

---
layout: reference
chapter: Ch 1 · File-System Structure
clicks: 4
---

# Linux VFS 的四種物件

<RevealTable
  :head="['物件', '代表的東西', '例子']"
  :rows="[
    ['Inode object', '一個檔案', '<code>report.txt</code> 的大小與 data block 位置'],
    ['File object', '一個已開啟的檔案', '某個 process 開啟 <code>report.txt</code> 後的 file pointer'],
    ['Superblock object', '整個 file system', '一個 ext4 partition'],
    ['Dentry object', '一個 directory entry', '路徑 <code>/home/alice</code> 中的 <code>alice</code>'],
  ]"
/>

---
layout: compare
chapter: Ch 1 · File-System Structure
corner: 項目
left: Linear list
right: Hash table
reveal: true
clicks: 3
rows:
  - [做法, 檔名與指向 data block 的指標排成一串, 以檔名的 hash 值找到 linear list 中的位置]
  - [搜尋, 需要逐一比對，速度慢, 平均為常數時間]
  - [問題, 新增、刪除、搜尋都慢, 不同檔名有相同 hash 值時以 linked list 串接，table 大小通常固定]
---

# Directory 的實作方式

---
layout: quiz
chapter: Ch 1 · File-System Structure
question: Q1．UNIX 的 inode 屬於哪一種 on-disk 結構？
clicks: 1
answer: 2
options:
  - Boot control block
  - Partition control block
  - File control block
  - Directory structure
---

Inode 每個檔案一個，記錄權限、大小與 data block 的位置，是 UFS 的 file control block。UFS 的 partition control block 稱為 superblock。
