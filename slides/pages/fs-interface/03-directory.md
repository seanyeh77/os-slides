---
layout: section
number: 3
chapter: Ch 3 · Directory Structure
---

# Directory Structure

- **3.1** Partition 與 Volume
- **3.2** Directory Operations
- **3.3** 五種 Directory 結構
- **3.4** Link 與刪除

---
layout: reference
chapter: Ch 3 · Directory Structure
clicks: 4
---

# Partition、Volume 與 Directory

<RevealTable
  :head="['名詞', '意義', '例子']"
  :rows="[
    ['Partition', '磁碟的一部分，也可以由多顆磁碟組成', '一顆硬碟切成 C 槽與 D 槽'],
    ['Raw partition', '沒有建立 file system 的 partition', 'UNIX 的 swap space、部分資料庫'],
    ['Volume', '已建立 file system 的 partition', '格式化成 ext4 的 <code>/dev/sda1</code>'],
    ['Directory', '記錄 volume 中所有檔案資訊的結構', '檔名、位置、大小'],
  ]"
/>

---
layout: textbook
chapter: Ch 3 · Directory Structure
clicks: 6
---

# Directory Operations

<div class="deflist">
  <div v-click="1"><b>Search</b><span>依檔名找到對應的 entry。</span></div>
  <div v-click="2"><b>Create</b><span>新增檔案時加入一個 entry。</span></div>
  <div v-click="3"><b>Delete</b><span>刪除檔案時移除 entry。</span></div>
  <div v-click="4"><b>List</b><span>列出 directory 中所有檔案與它們的屬性。</span></div>
  <div v-click="5"><b>Rename</b><span>修改檔名，檔案在 directory 中的位置可能因此改變。</span></div>
  <div v-click="6"><b>Traverse</b><span>走訪整個 file system 的每個 directory 與檔案，例如備份。</span></div>
</div>

::note::

<Note :notes="[
  '',
  'Directory 與檔案本身都存放在磁碟上。',
  '',
  '',
  '',
  '',
  'Directory 結構決定這六個操作的效率。',
]" />

---
layout: focus
chapter: Ch 3 · Directory Structure
clicks: 4
items:
  - label: 結構 1
    title: Single-Level
    text: 所有檔案放在同一個 directory，檔名不能重複。檔案一多，搜尋就變慢，不同使用者也容易取到相同檔名。
  - label: 結構 2
    title: Two-Level
    text: 每個使用者有自己的 directory，路徑為使用者名稱加檔名。不同使用者可以用相同檔名，但同一個使用者內仍有 single-level 的問題。
  - label: 結構 3
    title: Tree-Structured
    text: Directory 中可以再放 directory，使用者自行分類。路徑分為從 root 開始的 absolute path，與從目前 directory 開始的 relative path。
  - label: 結構 4
    title: Acyclic-Graph
    text: 以 link 共用檔案或 directory，同一個檔案可以有多個 absolute path，但不允許出現 cycle。
  - label: 結構 5
    title: General Graph
    text: 允許 cycle。Reference count 不再可靠，需要 garbage collection 或在建立 link 時檢查 cycle。
---

# 五種 Directory 結構

---
layout: compare
chapter: Ch 3 · Directory Structure
corner: 項目
left: Absolute path
right: Relative path
reveal: true
clicks: 2
rows:
  - [起點, Root directory, 目前所在的 directory]
  - [例子, '<code>/home/alice/os/hw1.c</code>', '目前在 <code>/home/alice</code> 時寫成 <code>os/hw1.c</code>']
---

# Tree-Structured Directory 的兩種路徑

---
layout: figure
chapter: Ch 3 · Directory Structure
clicks: 2
takeaway: 有 link 之後，刪除檔案就必須決定其他 link 怎麼處理。
---

# Acyclic-Graph Directory 的 Link

<Dg :w="1400" :h="450" :steps="3" label="A symbolic link shares a file between two directories"
  gloss="示意圖。root 根目錄、dict 與 spell 為 directory、words、count、list 為檔案、link 連結"
  :captions="[
    'count 原本只在 spell 底下，路徑為 /spell/count。',
    '執行 ln -s /spell/count /dict/count：dict 多了一個指向同一個檔案的 link，檔案有兩個路徑。',
    '若刪除檔案本身但留下 link，/dict/count 指向不存在的檔案，成為 dangling pointer。',
  ]"
  :boxes="[
    { x: 600, y: 0, w: 200, h: 64, c: 'node', t: 'root' },
    { x: 200, y: 170, w: 200, h: 64, c: 'node', t: 'dict' },
    { x: 1000, y: 170, w: 200, h: 64, c: 'node', t: 'spell' },
    { x: 120, y: 380, w: 200, h: 64, c: 'svc', t: 'words' },
    { x: 600, y: 380, w: 200, h: 64, c: 'svc', t: 'count', until: 2 },
    { x: 1080, y: 380, w: 200, h: 64, c: 'svc', t: 'list' },
  ]"
  :lines="[
    { p: [[700, 64], [700, 117], [300, 117], [300, 166]] },
    { p: [[700, 64], [700, 117], [1100, 117], [1100, 166]] },
    { p: [[220, 234], [220, 376]] },
    { p: [[360, 234], [360, 412], [596, 412]], from: 2, dash: true, hl: [3] },
    { p: [[1180, 234], [1180, 376]] },
    { p: [[1040, 234], [1040, 412], [804, 412]], until: 2 },
  ]"
  :labels="[
    { x: 478, y: 398, t: 'link', from: 2, hl: [3] },
  ]"
/>

---
layout: reference
chapter: Ch 3 · Directory Structure
clicks: 3
---

# 刪除有 Link 的檔案

<RevealTable
  :head="['做法', '結果']"
  :rows="[
    ['只刪除 link', '檔案不受影響，其他路徑照常使用'],
    ['刪除檔案，保留 link', 'Link 指向不存在的檔案，成為 dangling pointer'],
    ['記錄 reference count', '每多一個 link 加 1，刪除時減 1，降為 0 才真正刪除檔案'],
  ]"
/>

---
layout: textbook
chapter: Ch 3 · Directory Structure
clicks: 3
---

# General Graph 的 Cycle

<div class="deflist">
  <div v-click="1"><b>問題</b><span>Directory 透過 link 指回自己時，即使從上層刪除，reference count 仍不為 0，空間永遠無法回收。</span></div>
  <div v-click="2"><b>GC</b><span>第一輪走訪整個 graph，標記所有能到達的檔案。第二輪回收沒有被標記的部分。檔案數量達到百萬時非常耗時。</span></div>
  <div v-click="3"><b>檢查 cycle</b><span>每次建立 link 時執行 cycle detection，會形成 cycle 就拒絕建立。</span></div>
</div>

::note::

<Note :notes="[
  '',
  'Reference count 只算被指向的次數，看不出是不是只有自己指向自己。',
  'GC 是 garbage collection 的縮寫。',
  '',
]" />

---
layout: quiz
chapter: Ch 3 · Directory Structure
question: Q3．在 general graph 中，為什麼 reference count 無法正確回收空間？
clicks: 1
answer: 1
options:
  - Reference count 只能記錄檔案，不能記錄 directory
  - 有 cycle 時，無法到達的 directory 仍被自己指向，count 不會降為 0
  - Link 不會增加 reference count
  - Reference count 只適用於 single-level directory
---

自我參考的 directory 從上層移除後，自己的 link 仍讓 count 保持 1，因此永遠不會被回收，必須改用 garbage collection 或禁止建立 cycle。
