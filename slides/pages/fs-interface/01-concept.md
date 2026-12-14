---
layout: section
number: 1
chapter: Ch 1 · File Concept
---

# File Concept

- **1.1** File 與屬性
- **1.2** File Operations
- **1.3** Open-File Tables

---
layout: definition
chapter: Ch 1 · File Concept
term: File
kind: TERM
clicks: 1
---

OS 在儲存裝置上建立的邏輯儲存單位。使用者看到的是一個有名字、可以讀寫的檔案，不必知道資料實際放在磁碟的哪些 sector 與 track。

::example::

`report.txt` 在使用者眼中是一段連續的位元組，實際上可能分散在磁碟上好幾個不相鄰的 sector。

---
layout: reference
chapter: Ch 1 · File Concept
clicks: 3
---

# File 的屬性

<RevealTable
  :groups="[3, 2, 2]"
  :head="['屬性', '內容']"
  :rows="[
    ['Identifier', 'File system 內部使用的編號，不是給人看的名字'],
    ['Name', '給使用者看的名字，例如 <code>report.txt</code>'],
    ['Type', '檔案類型，例如執行檔、原始碼、影片'],
    ['Location', '資料在儲存裝置上的位置'],
    ['Size', '目前的大小與允許的最大大小'],
    ['Protection', '誰可以讀、寫、執行'],
    ['Time', '建立、最後存取、最後修改的時間'],
  ]"
/>

---
layout: textbook
chapter: Ch 1 · File Concept
clicks: 6
---

# File Operations

<div class="deflist">
  <div v-click="1"><b>Create</b><span>在 file system 中找到空間，並在 directory 加入新的 entry。</span></div>
  <div v-click="2"><b>Write</b><span>從 file pointer 所在的位置寫入資料，寫完後 pointer 往後移。</span></div>
  <div v-click="3"><b>Read</b><span>從 file pointer 所在的位置讀出資料，讀完後 pointer 往後移。</span></div>
  <div v-click="4"><b>Seek</b><span>將 file pointer 移到指定位置，不做任何讀寫。</span></div>
  <div v-click="5"><b>Delete</b><span>從 directory 移除 entry，並釋放檔案佔用的空間。</span></div>
  <div v-click="6"><b>Truncate</b><span>清空檔案內容，但保留檔案本身與它的屬性。</span></div>
</div>

::note::

<Note :notes="[
  '',
  '',
  'Read 與 write 共用同一個 file pointer。',
  '',
  'Seek 又稱 repositioning within a file。',
  '',
  'Truncate 之後檔案大小為 0，名字與權限不變。',
]" />

---
layout: statement
chapter: Ch 1 · File Concept
---

# open() 之後不必再搜尋 directory

`open()` 找到檔案並確認權限後，把它的資訊記在 open-file table，之後的 `read()`、`write()` 直接使用 table 中的資料。

---
layout: compare
chapter: Ch 1 · File Concept
corner: 項目
left: Per-process table
right: System-wide table
reveal: true
clicks: 4
rows:
  - [數量, 每個 process 一份, 整個 OS 一份]
  - [記錄的資訊, 'File pointer、access rights、accounting 資訊', 'Disk location、file size、access dates、open count']
  - [兩者的關係, 每個 entry 指向 system-wide table 的一個 entry, 一個 entry 可被多個 process 的 entry 指向]
  - [移除時機, 該 process 關閉檔案時, Open count 降為 0 時]
---

# 兩層 Open-File Table

---
layout: figure
chapter: Ch 1 · File Concept
clicks: 2
takeaway: 每個 process 有自己的 file pointer，disk location 與 open count 只在 system-wide table 存一份。
---

# 兩個 Process 開啟同一個檔案

<Dg :w="1500" :h="500" :steps="3" label="Two processes open the same file"
  gloss="示意圖。Per-process table 每個 process 的表、System-wide table 全系統共用的表、FCB（file control block）記錄檔案的權限、大小與 data block 的位置"
  :captions="[
    'P1 開啟 foo.txt：P1 的 table 新增 fd 3，system-wide table 新增一個 entry，open count 為 1。',
    'P2 也開啟 foo.txt：P2 有自己的 fd 3 與 file pointer，兩者指向同一個 system-wide entry，open count 為 2。',
    'P1 關閉檔案：P1 的 entry 移除，open count 降為 1，system-wide entry 仍保留給 P2 使用。',
  ]"
  :boxes="[
    { x: 0, y: 0, w: 460, h: 200, c: 'outer', t: 'P1 per-process table', at: 'top' },
    { x: 20, y: 70, w: 420, h: 110, c: 'node', t: 'fd 3\nfile pointer 120', until: 2 },
    { x: 0, y: 300, w: 460, h: 200, c: 'outer', t: 'P2 per-process table', at: 'top', from: 2 },
    { x: 20, y: 370, w: 420, h: 110, c: 'node', t: 'fd 3\nfile pointer 0', from: 2 },
    { x: 660, y: 120, w: 460, h: 260, c: 'outer', t: 'System-wide table', at: 'top' },
    { x: 680, y: 190, w: 420, h: 170, c: 'svc', t: { 1: 'foo.txt\nopen count 1\ndisk location', 2: 'foo.txt\nopen count 2\ndisk location', 3: 'foo.txt\nopen count 1\ndisk location' }, hl: [1, 2, 3] },
    { x: 1300, y: 190, w: 200, h: 170, c: 'bar', t: 'FCB\non disk' },
  ]"
  :lines="[
    { p: [[440, 125], [560, 125], [560, 240], [676, 240]], until: 2 },
    { p: [[440, 425], [560, 425], [560, 310], [676, 310]], from: 2 },
    { p: [[1100, 275], [1296, 275]] },
  ]"
/>

---
layout: reference
chapter: Ch 1 · File Concept
clicks: 4
---

# Open-File 屬性存放的位置

<RevealTable
  :head="['屬性', '存放位置', '原因']"
  :rows="[
    ['File pointer', 'Per-process', '每個 process 讀到的位置不同'],
    ['Access rights', 'Per-process', '同一個檔案可用不同模式開啟，例如唯讀或讀寫'],
    ['Open count', 'System-wide', '統計所有 process，降為 0 才能移除 entry'],
    ['Disk location', 'System-wide', '所有 process 共用，存一份即可'],
  ]"
/>

---
layout: quiz
chapter: Ch 1 · File Concept
question: Q1．依下表的順序執行後，foo.txt 的 open count 為何？
clicks: 1
answer: 1
options:
  - '1'
  - '2'
  - '3'
  - '0，entry 已移除'
---

::given::

<table class="rt given">
  <thead><tr><th>順序</th><th>動作</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>P1 open foo.txt</td></tr>
    <tr><td>2</td><td>P2 open foo.txt</td></tr>
    <tr><td>3</td><td>P3 open foo.txt</td></tr>
    <tr><td>4</td><td>P2 close foo.txt</td></tr>
  </tbody>
</table>

::default::

三次 open 使 open count 變為 3，P2 close 後降為 2。只有 P1 與 P3 的 per-process table 還有這個檔案的 entry。
