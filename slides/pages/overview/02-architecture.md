---
layout: section
number: 2
chapter: Ch 2 · Computer-System Architecture
---

# Computer-System Architecture

- **2.1** Desktop System
- **2.2** Parallel System
- **2.3** Distributed 與 Clustered System

---
layout: definition
chapter: Ch 2 · Computer-System Architecture
term: Desktop System
kind: TERM
---

給單一使用者使用的 personal computer，重視使用便利性與反應速度，因此有 GUI。早期 PC 的作業系統缺少檔案與系統保護，容易受 worm 與 virus 攻擊。

::example::

Windows、macOS、Linux。

---
layout: definition
chapter: Ch 2 · Computer-System Architecture
term: Parallel System
kind: TERM
clicks: 1
---

又稱 multiprocessor 或 tightly coupled system，有一顆以上的 CPU 或 core，通常透過 shared memory 溝通。目的是提高 throughput、比多台電腦省成本，以及提高 reliability。

::example::

一台伺服器插兩顆各 32 core 的 CPU，共用同一組記憶體。

---
layout: textbook
chapter: Ch 2 · Computer-System Architecture
clicks: 2
---

# Tightly Coupled 與 Loosely Coupled

<div class="deflist">
  <div v-click="1"><b>Tightly coupled</b><span>多顆處理器共用同一塊記憶體與 bus，彼此溝通很快，例如 parallel system。</span></div>
  <div v-click="2"><b>Loosely coupled</b><span>每顆處理器有自己的記憶體，透過網路或 I/O bus 傳遞訊息，例如 distributed system。</span></div>
</div>

---
layout: compare
chapter: Ch 2 · Computer-System Architecture
corner: 項目
left: Symmetric（SMP）
right: Asymmetric
reveal: true
clicks: 3
rows:
  - [分工, 每顆處理器執行同一份作業系統，地位相同, 每顆處理器負責特定工作，一顆 master 管理多顆 slave]
  - [使用範圍, 最常見的多處理器架構, 較常見於非常大型的系統]
  - [代價, 需要大量 synchronization 保護共用資料, Master 可能成為瓶頸]
---

# 兩種 Multiprocessor

---
layout: definition
chapter: Ch 2 · Computer-System Architecture
term: Multi-core Processor
kind: TERM
clicks: 1
---

同一顆晶片（die）上有多個 core。晶片內的溝通比晶片之間快，一顆多核心晶片的耗電量也遠低於多顆單核心晶片。

::example::

Blade server 的機箱插著多張處理器板，每張 blade 各自開機、執行自己的作業系統。

---
layout: figure
chapter: Ch 2 · Computer-System Architecture
clicks: 1
takeaway: UMA 存取任何記憶體的時間都相同，NUMA 存取別的 node 的記憶體要經過連結，比較慢。
---

# UMA 與 NUMA

<Dg :w="1640" :h="460" :steps="2" label="Uniform and non-uniform memory access"
  gloss="UMA 為 uniform memory access，NUMA 為 non-uniform memory access，System bus 為系統匯流排，Local memory 為各 node 自己的記憶體，Interconnect 為 node 之間的連結"
  :captions="[
    'UMA：所有 CPU 透過同一條 system bus 共用一塊記憶體，最常見於 SMP。',
    'NUMA：每個 SMP node 有自己的 local memory，存取另一個 node 的記憶體要經過 interconnect。',
  ]"
  :boxes="[
    { x: 0, y: 0, w: 640, h: 460, c: 'outer', t: 'UMA', at: 'top' },
    { x: 30, y: 70, w: 180, h: 80, c: 'svc', t: 'CPU 0' },
    { x: 230, y: 70, w: 180, h: 80, c: 'svc', t: 'CPU 1' },
    { x: 430, y: 70, w: 180, h: 80, c: 'svc', t: 'CPU 2' },
    { x: 30, y: 230, w: 580, h: 60, c: 'node', t: 'System bus' },
    { x: 130, y: 360, w: 380, h: 80, c: 'bar', t: 'Memory' },
    { x: 760, y: 0, w: 880, h: 460, c: 'outer', t: 'NUMA', at: 'top', from: 2 },
    { x: 790, y: 70, w: 320, h: 370, c: 'node', t: 'Node 0', at: 'top', from: 2 },
    { x: 810, y: 140, w: 140, h: 80, c: 'svc', t: 'CPU 0', from: 2 },
    { x: 960, y: 140, w: 140, h: 80, c: 'svc', t: 'CPU 1', from: 2 },
    { x: 810, y: 340, w: 290, h: 80, c: 'bar', t: 'Local memory', from: 2 },
    { x: 1290, y: 70, w: 320, h: 370, c: 'node', t: 'Node 1', at: 'top', from: 2 },
    { x: 1310, y: 140, w: 140, h: 80, c: 'svc', t: 'CPU 2', from: 2 },
    { x: 1460, y: 140, w: 140, h: 80, c: 'svc', t: 'CPU 3', from: 2 },
    { x: 1310, y: 340, w: 290, h: 80, c: 'bar', t: 'Local memory', from: 2 },
  ]"
  :lines="[
    { p: [[120, 150], [120, 226]], arrow: 'both' },
    { p: [[320, 150], [320, 226]], arrow: 'both' },
    { p: [[520, 150], [520, 226]], arrow: 'both' },
    { p: [[320, 290], [320, 356]], arrow: 'both' },
    { p: [[880, 220], [880, 336]], arrow: 'both', from: 2 },
    { p: [[1030, 220], [1030, 336]], arrow: 'both', from: 2 },
    { p: [[1380, 220], [1380, 336]], arrow: 'both', from: 2 },
    { p: [[1530, 220], [1530, 336]], arrow: 'both', from: 2 },
    { p: [[1114, 300], [1286, 300]], arrow: 'both', from: 2, hl: [2] },
  ]"
  :labels="[
    { x: 1200, y: 284, t: 'Interconnect', a: 'middle', from: 2, size: 22 },
  ]"
/>

---
layout: definition
chapter: Ch 2 · Computer-System Architecture
term: Distributed System
kind: TERM
clicks: 1
---

又稱 loosely coupled system。每顆處理器有自己的 local memory，透過 I/O bus 或網路溝通，容易擴充到非常多的 node。目的是 resource sharing、load sharing 與 reliability。

::example::

Internet 上的服務由許多各自獨立的電腦一起提供。

---
layout: compare
chapter: Ch 2 · Computer-System Architecture
corner: 項目
left: Client-server
right: Peer-to-peer
reveal: true
clicks: 3
rows:
  - [做法, 由 server 提供服務給多個 client, 每台機器角色相同，去中心化]
  - [優缺點, 容易管理資源，但 server 是瓶頸與單一故障點, 沒有單一故障點]
  - [例子, FTP、Web, BitTorrent]
---

# Distributed System 的兩種架構

---
layout: compare
chapter: Ch 2 · Computer-System Architecture
corner: 項目
left: Asymmetric clustering
right: Symmetric clustering
reveal: true
clicks: 3
rows:
  - [連接, 共用 storage，透過 LAN 或 InfiniBand 等高速 interconnect 連接]
  - [做法, 一台 server 執行應用程式，其他 server 待命, 兩台以上的 host 都執行應用程式]
  - [故障時, 待命的 server 接手, 互相監控，由其他 host 接手]
---

# Clustered System

---
layout: reference
chapter: Ch 2 · Computer-System Architecture
clicks: 5
---

# 由 Tightly 到 Loosely Coupled

<RevealTable
  :head="['架構', '處理器的位置', '溝通方式']"
  :rows="[
    ['Single core', '一顆晶片上一個 core', '無'],
    ['Multi-core', '一顆晶片上多個 core', '晶片內部'],
    ['Multiprocessor', '一台電腦多顆晶片', 'Shared memory 與 bus'],
    ['Cluster', '多台電腦，共用 storage', 'LAN 或高速 interconnect'],
    ['Distributed', '多台各自獨立的電腦', '網路'],
  ]"
/>

---
layout: quiz
chapter: Ch 2 · Computer-System Architecture
question: Q2．每顆處理器有自己的記憶體、透過網路傳訊息，屬於哪一種系統？
clicks: 1
answer: 2
options:
  - Symmetric multiprocessor
  - Multi-core processor
  - Distributed system
  - UMA
---

Distributed system 是 loosely coupled：每個 node 有自己的記憶體，透過網路或 I/O bus 溝通。SMP、multi-core 與 UMA 都共用記憶體，屬於 tightly coupled。
