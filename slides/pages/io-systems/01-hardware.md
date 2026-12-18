---
layout: section
number: 1
chapter: Ch 1 · I/O Hardware
---

# I/O Hardware

- **1.1** I/O Subsystem
- **1.2** Port、Bus、Controller
- **1.3** I/O Port 的 Register
- **1.4** Port-Mapped 與 Memory-Mapped I/O

---
layout: textbook
chapter: Ch 1 · I/O Hardware
clicks: 3
---

# I/O Subsystem

<div class="deflist">
  <div v-click="1"><b>兩件工作</b><span>電腦的主要工作是計算與 I/O，I/O subsystem 負責控制所有 I/O 裝置。</span></div>
  <div v-click="2"><b>兩個趨勢</b><span>軟硬體介面越來越標準化，但 I/O 裝置的種類也越來越多。</span></div>
  <div v-click="3"><b>Device driver</b><span>提供 I/O subsystem 一致的存取介面，角色類似應用程式與 OS 之間的系統呼叫。</span></div>
</div>

::note::

<Note :notes="[
  '',
  'I/O 裝置包括磁帶、硬碟、滑鼠、搖桿、網路卡、螢幕、隨身碟。',
  '',
  'Driver 隱藏不同 controller 之間的差異。',
]" />

---
layout: reference
chapter: Ch 1 · I/O Hardware
clicks: 1
---

# I/O 裝置的分類

<RevealTable
  :groups="[4]"
  :hl="false"
  :head="['類別', '例子']"
  :rows="[
    ['Storage devices', '磁碟、磁帶'],
    ['Transmission devices', '網路卡、數據機'],
    ['Human-interface devices', '鍵盤、螢幕、滑鼠'],
    ['Specialized devices', '搖桿、觸控板'],
  ]"
/>

---
layout: reference
chapter: Ch 1 · I/O Hardware
clicks: 3
---

# Port、Bus、Controller

<RevealTable
  :head="['名詞', '意義', '例子']"
  :rows="[
    ['Port', 'I/O 裝置與主機之間的連接點', 'USB port'],
    ['Bus', '一組線路，加上規定線路上訊息格式的 protocol', 'PCI bus'],
    ['Controller', '操作 port、bus 或裝置的電子元件，可能有自己的處理器與記憶體', 'SCSI controller'],
  ]"
/>

---
layout: figure
chapter: Ch 1 · I/O Hardware
takeaway: CPU 與記憶體經由 bridge 接到 PCI bus，各種 controller 再接在 PCI bus 上。
clicks: 3
---

# 典型的 PC Bus 架構

<Dg :steps="4" :captions="['CPU 經由 bridge（連接兩種 bus 的元件）存取記憶體。', 'Bridge 連接 PCI bus。', '各種 controller 接在 PCI bus 上。', 'Controller 再連接實際的裝置。']" :w="1600" :h="520" label="A typical PC bus structure"
  :boxes="[
    { x: 0, y: 0, from: 1, w: 260, h: 70, c: 'node', t: 'CPU' },
    { x: 420, y: 0, from: 1, w: 420, h: 70, c: 'node', t: 'Bridge and memory controller' },
    { x: 1000, y: 0, from: 1, w: 260, h: 70, c: 'bar', t: 'Memory' },
    { x: 0, y: 170, from: 2, w: 1600, h: 50, c: 'bar', t: 'PCI bus' },
    { x: 0, y: 320, from: 3, w: 330, h: 70, c: 'svc', t: 'Graphics controller' },
    { x: 420, y: 320, from: 3, w: 330, h: 70, c: 'svc', t: 'SCSI controller' },
    { x: 840, y: 320, from: 3, w: 330, h: 70, c: 'svc', t: 'IDE controller' },
    { x: 1260, y: 320, from: 3, w: 340, h: 70, c: 'svc', t: 'Expansion bus interface' },
    { x: 0, y: 460, from: 4, w: 330, h: 60, c: 'plain', t: 'Monitor' },
    { x: 420, y: 460, from: 4, w: 330, h: 60, c: 'plain', t: 'SCSI disks' },
    { x: 840, y: 460, from: 4, w: 330, h: 60, c: 'plain', t: 'IDE disks' },
    { x: 1260, y: 460, from: 4, w: 340, h: 60, c: 'plain', t: 'Keyboard, serial port' },
  ]"
  :lines="[
    { from: 1, p: [[264, 35], [416, 35]], arrow: 'both' },
    { from: 1, p: [[844, 35], [996, 35]], arrow: 'both' },
    { from: 2, p: [[630, 74], [630, 166]], arrow: 'both' },
    { from: 3, p: [[165, 224], [165, 316]], arrow: 'both' },
    { from: 3, p: [[585, 224], [585, 316]], arrow: 'both' },
    { from: 3, p: [[1005, 224], [1005, 316]], arrow: 'both' },
    { from: 3, p: [[1430, 224], [1430, 316]], arrow: 'both' },
    { from: 4, p: [[165, 394], [165, 456]], arrow: 'both' },
    { from: 4, p: [[585, 394], [585, 456]], arrow: 'both' },
    { from: 4, p: [[1005, 394], [1005, 456]], arrow: 'both' },
    { from: 4, p: [[1430, 394], [1430, 456]], arrow: 'both' },
  ]"
/>

---
layout: reference
chapter: Ch 1 · I/O Hardware
clicks: 2
---

# I/O Port 的四個 Register

<RevealTable
  :groups="[2, 2]"
  :head="['Register', '誰讀寫', '用途']"
  :rows="[
    ['Data-in', 'Host 讀取', '取得輸入的資料'],
    ['Data-out', 'Host 寫入', '送出輸出的資料'],
    ['Status', 'Host 讀取', '檢查裝置的狀態，例如是否忙碌、是否完成'],
    ['Control', 'Host 寫入', '下命令控制裝置'],
  ]"
/>

---
layout: compare
chapter: Ch 1 · I/O Hardware
corner: 項目
left: Port-mapped I/O
right: Memory-mapped I/O
reveal: true
clicks: 4
rows:
  - [位址空間, 與記憶體分開的 I/O 位址空間, 保留一段記憶體位址給裝置]
  - [存取方式, '特殊的 I/O 指令，例如 x86 的 <code>IN</code>、<code>OUT</code>', '一般的資料搬移指令，例如 <code>MOV</code>']
  - [優點, 不會誤改到裝置的 register, 大量資料的 I/O 較有效率，例如顯示卡]
  - [缺點, 需要專用指令, 程式錯誤可能意外改到裝置]
---

# 定址裝置的兩種方式

---
layout: quiz
chapter: Ch 1 · I/O Hardware
question: Q1．顯示卡要在記憶體與裝置之間搬移大量畫面資料，適合哪一種方式？
clicks: 1
answer: 1
options:
  - Port-mapped I/O
  - Memory-mapped I/O
  - Polling
  - Spooling
---

Memory-mapped I/O 把裝置的記憶體對應到一般的位址，CPU 用一般的搬移指令即可寫入，處理大量資料較有效率。Polling 與 spooling 不是定址方式。

---
layout: reference
chapter: Ch 1 · I/O Hardware
clicks: 3
---

# 小結：I/O Hardware

<RevealTable
  :head="['項目', '內容']"
  :rows="[
    ['連接', '裝置經 port 接到 bus，由 controller 操作'],
    ['I/O port', 'Data-in、data-out、status、control 四個 register'],
    ['定址', 'Port-mapped 用專用指令；memory-mapped 用一般指令，適合大量資料'],
  ]"
/>
