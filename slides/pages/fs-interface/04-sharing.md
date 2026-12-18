---
layout: section
number: 4
chapter: Ch 4 · Mounting and Sharing
---

# Mounting and Sharing

- **4.1** File System Mounting
- **4.2** Protection 與 ACL
- **4.3** Consistency Semantics
- **4.4** Remote File Systems

---
layout: definition
chapter: Ch 4 · Mounting and Sharing
term: Mount Point
kind: TERM
clicks: 1
---

File system 必須先 mount 才能存取。Mount point 是既有 directory tree 中的一個 directory，新的 file system 會接在這個位置，它的 root 就成為這個 directory 的內容。

::example::

將 USB 隨身碟的 file system mount 到 `/media/usb`，之後以 `/media/usb/a.txt` 讀取隨身碟上的檔案。

---
layout: figure
chapter: Ch 4 · Mounting and Sharing
clicks: 4
takeaway: Mount 之後，原本 /users 底下的內容會被遮住，直到 unmount 為止。
---

# Mount 前後的 Directory Tree

<Dg draw :w="1480" :h="450" :steps="5" label="Mounting a volume onto the users directory"
  :captions="[
    'Mount 前：/users 底下有檔案 note。另一顆磁碟上的 volume 有自己的 root，從系統的 / 走不到它的檔案。',
    '執行 mount：OS 先確認 volume 上是有效的 file system、/users 是 directory，再把 volume 的 root 接在 /users。原本的 note 被遮住。',
    '開啟 /users/bill：從 / 走到 users，發現它是 mount point。',
    '於是改從 volume 的 root 繼續找，找到 bill。',
    '執行 umount /users 後，note 又出現。若 volume 上還有檔案在使用，umount 會失敗：target is busy。',
  ]"
  :boxes="[
    { id: 'root', x: 250, y: 0, w: 200, h: 64, c: 'node', t: '/' },
    { x: 60, y: 170, w: 200, h: 64, c: 'node', t: 'bin' },
    { id: 'users', x: 440, y: 170, w: 200, h: 64, c: 'node', t: 'users' },
    { x: 460, y: 380, w: 160, h: 64, c: 'svc', t: 'note', until: 1 },
    { x: 460, y: 380, w: 160, h: 64, c: 'svc', t: 'note', from: 5, seq: 1 },
    { x: 900, y: 0, w: 580, h: 320, c: 'outer', t: 'Volume on another disk', at: 'top' },
    { id: 'vroot', x: 1090, y: 80, w: 200, h: 64, c: 'node', t: '/' },
    { id: 'bill', x: 920, y: 230, w: 160, h: 64, c: 'svc', t: 'bill' },
    { x: 1110, y: 230, w: 160, h: 64, c: 'svc', t: 'fred' },
    { x: 1300, y: 230, w: 160, h: 64, c: 'svc', t: 'help' },
  ]"
  :lines="[
    { p: [[350, 64], [350, 117], [160, 117], [160, 166]] },
    { p: [[350, 64], [350, 117], [540, 117], [540, 166]] },
    { p: [[540, 234], [540, 376]], until: 1 },
    { p: [[540, 234], [540, 376]], from: 5, seq: 1 },
    { p: [[1190, 144], [1190, 187], [1000, 187], [1000, 226]] },
    { p: [[1190, 144], [1190, 226]] },
    { p: [[1190, 144], [1190, 187], [1380, 187], [1380, 226]] },
    { p: [[640, 202], [850, 202], [850, 112], [1086, 112]], from: 2, seq: 1, until: 4 },
  ]"
  :labels="[
    { x: 745, y: 188, t: 'mount', from: 2, seq: 1, until: 4 },
  ]"
  :marks="[{ at: { 3: { 0: 'root', 1: 'users' }, 4: { 0: 'vroot', 1: 'bill' } }, until: 4 }]"
/>

---
layout: reference
chapter: Ch 4 · Mounting and Sharing
clicks: 1
---

# Mount 的時機

<RevealTable
  :groups="[3]"
  :hl="false"
  :head="['時機', '例子']"
  :rows="[
    ['開機時', '依設定檔 mount 系統所需的 file system'],
    ['執行中自動 mount', '插入 USB 隨身碟後，系統自動 mount'],
    ['執行中手動 mount', '管理者執行 <code>mount /dev/sdb1 /mnt</code>'],
  ]"
/>

---
layout: textbook
chapter: Ch 4 · Mounting and Sharing
clicks: 3
---

# 多使用者的 File Sharing

<div class="deflist">
  <div v-click="1"><b>使用者 ID</b><span>每個使用者有 user ID 與 group ID，他執行的 process 與操作都帶著這兩個 ID。</span></div>
  <div v-click="2"><b>三類使用者</b><span>每個檔案區分 owner、group、others 三類，各有一組權限。</span></div>
  <div v-click="3"><b>誰能設定</b><span>Group 與 others 的權限由 owner 或 root 設定。</span></div>
</div>

::note::

<Note :notes="[
  '',
  '',
  'Owner 是建立檔案的使用者。',
  'Root 是系統管理者帳號。',
]" />

---
layout: compare
chapter: Ch 4 · Mounting and Sharing
corner: 項目
left: 每位使用者一筆 ACL
right: 三類使用者
reveal: true
clicks: 3
rows:
  - [做法, 每個檔案列出每位使用者能做的事, 只記 owner、group、others 三組 RWX]
  - [優點, 可以精確指定任何一位使用者, 長度固定，每類只要 3 個 bit]
  - [缺點, 使用者數量沒有上限，清單可能很長, 無法單獨針對某一位使用者]
---

# Access-Control List 的兩種做法

---
layout: textbook
chapter: Ch 4 · Mounting and Sharing
clicks: 2
---

# `chmod 664 intro.ps` 的權限

<RevealTable
  :groups="[2, 1]"
  :head="['類別', '八進位', 'RWX 位元', '權限']"
  :rows="[
    ['Owner', '6', '110', '讀、寫'],
    ['Group', '6', '110', '讀、寫'],
    ['Others', '4', '100', '只能讀'],
  ]"
  :keep="2"
/>

::note::

<Note :notes="[
  '每一位八進位數字對應一類使用者，依序為 owner、group、others。',
  '6 的二進位為 110：R 與 W 為 1，X 為 0，owner 與 group 相同。',
  '4 的二進位為 100：只有 R 為 1。',
]" />

---
layout: reference
chapter: Ch 4 · Mounting and Sharing
clicks: 3
---

# Consistency Semantics

<RevealTable
  :head="['語意', '其他使用者何時看到寫入的內容', '例子']"
  :rows="[
    ['UNIX semantics', '寫入後立即看到，也可以共用同一個 file pointer', 'UNIX file system'],
    ['Session semantics', '寫入者關閉檔案後，之後才開啟的 session 才看得到', 'AFS'],
    ['Immutable-shared-files', '檔案宣告為共享後就不能修改', '唯讀的共享檔案'],
  ]"
/>

---
layout: textbook
chapter: Ch 4 · Mounting and Sharing
clicks: 3
---

# Remote File Systems

<div class="deflist">
  <div v-click="1"><b>手動</b><span>以 FTP 等程式手動傳輸檔案。</span></div>
  <div v-click="2"><b>半自動</b><span>透過 World Wide Web 以瀏覽器下載。</span></div>
  <div v-click="3"><b>自動</b><span>Distributed file system 讓 client mount server 上的 file system，一般的 file 系統呼叫會轉換成遠端呼叫，例如 UNIX 的 NFS 與 Windows 的 CIFS。</span></div>
</div>

::note::

<Note :notes="[
  '',
  '',
  '',
  'Server 擁有檔案並服務多個 client，client 存取遠端的檔案。',
]" />

---
layout: compare
chapter: Ch 4 · Mounting and Sharing
corner: 項目
left: Stateless
right: Stateful
reveal: true
clicks: 3
rows:
  - [定義, 每個 request 都是獨立的，不依賴先前的 request, Client 與 server 都要保存連線狀態]
  - [例子, HTTP, Server 記錄每個 client 開啟的檔案]
  - [Server 當機後, 重新啟動即可繼續處理 request, 狀態遺失，需要額外的復原步驟]
---

# 遠端存取的兩種 Protocol

---
layout: quiz
chapter: Ch 4 · Mounting and Sharing
question: Q4．report.txt 的權限為 640，group 中的使用者可以做什麼？
clicks: 1
answer: 1
options:
  - 讀與寫
  - 只能讀
  - 只能執行
  - 不能做任何事
---

::given::

<table class="rt given">
  <thead><tr><th>類別</th><th class="num">八進位</th></tr></thead>
  <tbody>
    <tr><td>Owner</td><td class="num">6</td></tr>
    <tr><td>Group</td><td class="num">4</td></tr>
    <tr><td>Others</td><td class="num">0</td></tr>
  </tbody>
</table>

::default::

Group 的數字為 4，二進位為 100，只有讀取權限。Owner 的 6 才有讀與寫，others 的 0 不能做任何事。

---
layout: reference
chapter: Ch 4 · Mounting and Sharing
clicks: 4
---

# 小結：Mounting and Sharing

<RevealTable
  :head="['項目', '內容']"
  :rows="[
    ['Mount', '新的 file system 接在既有 tree 的 mount point'],
    ['Protection', 'ACL 可指定每位使用者；三類使用者各 3 個 bit，例如 664'],
    ['Consistency', 'UNIX semantics 立即看見寫入，session semantics 關閉後才看見'],
    ['Remote', 'Stateless 重新啟動即可繼續，stateful 要額外復原'],
  ]"
/>
