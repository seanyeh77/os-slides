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
    ['Partition', '一顆磁碟中的一段區域', '一顆硬碟切成 C 槽與 D 槽'],
    ['Raw partition', '沒有建立 file system 的 partition', 'UNIX 的 swap space、部分資料庫'],
    ['Volume', '已建立 file system 的空間，通常是一個 partition，也可以跨越多顆磁碟', '格式化成 ext4 的 <code>/dev/sda1</code>'],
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
clicks: 3
takeaway: 有 link 之後，刪除檔案就必須決定其他 link 怎麼處理。
---

# Acyclic-Graph Directory 的 Link

<Dg draw :w="1400" :h="454" :steps="4" label="A symbolic link shares a file between two directories"
  :captions="[
    'count 原本只在 spell 底下，路徑為 /spell/count。',
    '執行 ln -s /spell/count /dict/count：dict 多了一個 symbolic link，它本身是一個小檔案，內容就是路徑 /spell/count。',
    '開啟 /dict/count 時，OS 讀出 link 中的路徑，再從 root 依序經過 spell 找到檔案。同一個檔案有兩個路徑。',
    '執行 rm /spell/count 後，檔案消失但 link 還在。再開啟 /dict/count 會得到 No such file or directory，這是 dangling pointer。',
  ]"
  :boxes="[
    { id: 'root', x: 600, y: 0, w: 200, h: 64, c: 'node', t: 'root' },
    { x: 200, y: 170, w: 200, h: 64, c: 'node', t: 'dict' },
    { id: 'spell', x: 1000, y: 170, w: 200, h: 64, c: 'node', t: 'spell' },
    { x: 0, y: 370, w: 200, h: 84, c: 'svc', t: 'words' },
    { id: 'link', x: 280, y: 370, w: 260, h: 84, c: 'plain', t: 'count\n/spell/count', from: 2, seq: 1 },
    { id: 'count', x: 740, y: 370, w: 200, h: 84, c: 'svc', t: 'count', until: 3 },
    { x: 1200, y: 370, w: 200, h: 84, c: 'svc', t: 'list' },
  ]"
  :lines="[
    { p: [[700, 64], [700, 117], [300, 117], [300, 166]] },
    { p: [[700, 64], [700, 117], [1100, 117], [1100, 166]] },
    { p: [[240, 234], [240, 302], [100, 302], [100, 366]] },
    { p: [[360, 234], [360, 366]], from: 2 },
    { p: [[540, 412], [736, 412]], from: 2, seq: 2, dash: true, hl: [4] },
    { p: [[1160, 234], [1160, 302], [1300, 302], [1300, 366]] },
    { p: [[1040, 234], [1040, 302], [840, 302], [840, 366]], until: 3 },
  ]"
  :labels="[
    { x: 638, y: 396, t: 'symbolic link', from: 2, seq: 2, hl: [4] },
  ]"
  :marks="[{ at: { 3: { 0: 'link', 1: 'root', 2: 'spell', 3: 'count' } }, until: 3 }]"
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

---
layout: reference
chapter: Ch 3 · Directory Structure
clicks: 5
---

# 小結：五種 Directory 結構的異同

<RevealTable
  :head="['結構', '解決的問題', '新的問題']"
  :rows="[
    ['Single-level', '最簡單', '不同使用者的檔名衝突'],
    ['Two-level', '每位使用者一個 directory', '使用者不能自己分類'],
    ['Tree', '使用者自己建立 subdirectory', '檔案不能共用'],
    ['Acyclic graph', 'Link 讓檔案共用', '刪除時要處理 link'],
    ['General graph', '允許 cycle', 'Reference count 無法正確回收空間'],
  ]"
/>
