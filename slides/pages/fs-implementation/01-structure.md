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
clicks: 7
---

# Layered File System

<FsInside
  :captions="[
    'report.txt 有 12000 bytes，現在要讀取其中一段。',
    '讀取第 9000 byte 起的 100 bytes，按下 Enter 後，程式停下來等待 OS。',
    '由檔名找到 FCB（file control block，ext4 稱為 inode）。這個 file system 的 block 大小是 4096 bytes，第 9000 byte 在 block 2。',
    'FCB 記錄檔案的每個 block 存在磁碟的哪裡。',
    '先查 page cache，沒有才向裝置要求讀取。',
    'Device driver 把一個 block 換成 8 個 sector。',
    '磁碟讀出 8 個 sector 的資料，再逐層傳回。',
    'dd 取出需要的 100 bytes，輸出才出現。',
  ]"
/>

---
layout: reference
chapter: Ch 1 · File-System Structure
clicks: 4
---

# 開機：誰從哪個 Partition 載入誰

<RevealTable
  :head="['步驟', '誰在執行', '讀磁碟的哪裡', '載入什麼，交給誰']"
  :keep="2"
  :rows="[
    ['1', 'UEFI firmware', '磁碟開頭的 GPT', '找到 EFI System partition sda1，載入其中的 boot loader'],
    ['2', 'Boot loader', 'sda2 <code>/boot</code>', '把 kernel 與 initrd 載入記憶體，交給 kernel'],
    ['3', 'Kernel', 'sda3 root file system', 'Mount 成 <code>/</code>，找到 <code>/usr/lib/systemd/systemd</code>'],
    ['4', 'systemd', 'sda3', '以 PID 1 執行，再啟動其他服務'],
  ]"
/>

<div v-click="4" class="fig-take">sda1 只放 boot loader，sda2 只放 kernel 與 initrd，其餘的 OS 都在 sda3。</div>

---
layout: figure
chapter: Ch 1 · File-System Structure
clicks: 4
---

# Kernel 在 Root File System 找到 systemd

<BootDisk
  :from="2"
  :captions="[
    'Kernel 已在記憶體中。要執行的第一個程式 systemd 在 sda3 的 root file system。',
    'Kernel 先讀 superblock，也就是 partition control block：檢查 magic number 0xEF53 與 block、inode 數量；讀不到就無法 mount。',
    'Root directory 固定是 inode 2。讀出它的 directory entry，依檔名一層一層找到 /usr/lib/systemd/systemd。',
    '讀出 systemd 的 inode，也就是它的 FCB：檢查是可執行的一般檔案，extent 記錄 data block 的位置。',
    '讀出 33 個 block，kernel 把它當作第一個 process（PID 1）執行；找不到可執行的 init 時 kernel panic。',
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
    ['File control block（FCB）', '每個檔案一個', '權限、大小、data block 的位置', 'Inode', '存在 master file table'],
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
clicks: 10
---

# open() 與 read() 的流程

<OpenRead
  :captions="[
    'grades.txt 的 owner 是 uid 1000，執行 demo 的也是 uid 1000。',
    'strace 列出 demo 的 system call 與回傳值。第一個是 open()，demo 停下來等待 OS。',
    '在 directory 中由檔名找到 FCB（ext4 稱為 inode）的號碼。找不到檔名時 open() 失敗。',
    '號碼從 1 起算先減 1。每個 group 有 8192 個 inode，一個 block 放 16 個 256 bytes 的 inode。',
    '依呼叫者是 owner、group 或 others，比對 FCB 的權限位元。不符合時 open() 失敗，不會回傳 fd。',
    '權限符合，才在 system-wide open-file table 新增 entry，記錄 FCB。',
    'Per-process open-file table 在最小的未使用編號新增 entry，記錄開啟方式，這個編號就是 fd。',
    'open() 回傳 fd 3。demo 接著把檔案權限改成 000，再用 fd 3 呼叫 read()。',
    'read() 由 fd 3 經過兩張 table 找到 FCB，不再檢查檔案權限。',
    'FCB 記錄檔案的 block 0 在磁碟 block 38583120，從 offset 0 讀出前 9 bytes。',
    '權限改成 000 之後，fd 3 仍然可以讀取，重新 open() 則在權限檢查失敗，沒有回傳 fd。',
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
    text: OS 將更新後的 directory structure 寫回磁碟。步驟 2 完成後，檔案尚未關閉時，在 directory 中就已經看得到它。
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

<Dg :steps="4" :captions="['程式只呼叫同一組 system call。', 'VFS 接收所有的呼叫。', 'VFS 依檔案所在的 partition，交給對應的 file system，例如網路上的檔案交給 NFS client。', '各 file system 再存取自己的裝置。']" :w="1400" :h="494" label="VFS dispatches one interface to several file systems"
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

---
layout: reference
chapter: Ch 1 · File-System Structure
clicks: 4
---

# 小結：File-System Structure

<RevealTable
  :head="['項目', '內容']"
  :rows="[
    ['Layered file system', '從 application programs 到 device，檔名逐層轉成磁碟命令'],
    ['On-disk', 'Boot block、superblock、FCB、directory'],
    ['In-memory', 'Partition table、directory、兩層 open-file table'],
    ['VFS', '同一組系統呼叫存取不同的 file system'],
  ]"
/>
