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
clicks: 10
takeaway: 每個 process 有自己的 file pointer，disk location 與 open count 只在 system-wide table 存一份。
---

# 兩個 Process 開啟同一個檔案

<TwoOpen
  :captions="[
    'foo.txt 有 19 bytes，接下來由兩個 process 各自開啟它。',
    'two 建立 P1 與 P2，每一行由呼叫的 process 印出。P1 先呼叫 open()，停下來等待 OS。',
    'OS 找到檔案並確認權限後，在 system-wide table 新增 entry，open count 為 1。',
    'P1 的 per-process table 新增 fd 3，file pointer 從 0 開始，並指向 system-wide entry。',
    'P1 用 fd 3 讀取 8 bytes，它的 file pointer 移到 8。接著換 P2 呼叫 open()。',
    '權限檢查通過後，foo.txt 已有 entry，不再新增，只把 open count 加到 2。',
    'P2 的 table 也新增 fd 3，file pointer 從 0 開始，與 P1 的 8 無關。',
    '兩個 fd 都是 3，各屬於自己的 process。接著 P1 呼叫 close()。',
    'P1 的 fd 3 移除，它不再指向 system-wide entry。',
    'Open count 降為 1，P2 還在使用，所以 entry 保留。降為 0 時才會移除。',
    'P1 關閉檔案後，P2 仍然可以讀取，而且從自己的位置 0 開始。',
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

---
layout: reference
chapter: Ch 1 · File Concept
clicks: 4
---

# 小結：File Concept

<RevealTable
  :head="['項目', '內容']"
  :rows="[
    ['File', 'OS 把 sector 包裝成有名字、可讀寫的邏輯儲存單位'],
    ['open()', '只在開啟時搜尋 directory，之後以 open-file table 存取'],
    ['Per-process table', 'File pointer、access rights'],
    ['System-wide table', 'Open count、disk location'],
  ]"
/>
