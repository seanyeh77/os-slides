---
layout: section
number: 1
chapter: Ch 1 · Mainframe Systems
---

# Mainframe Systems

- **1.1** Batch System
- **1.2** Multi-programming System
- **1.3** Time-sharing System

---
layout: definition
chapter: Ch 1 · Mainframe Systems
term: Mainframe
kind: TERM
clicks: 1
---

最早期的電腦，I/O 裝置非常慢，例如讀卡機、印表機、磁帶機。作業系統依序演進為 batch、multi-programming、time-sharing，每一階段都在解決上一階段的問題。

::example::

Mainframe 到今天仍用於需要高可靠度與安全性的領域，例如銀行與醫院的大量資料處理。

---
layout: definition
chapter: Ch 1 · Mainframe Systems
term: Job
kind: TERM
clicks: 1
---

使用者交給電腦執行的一個工作。Batch 時代的 job 由程式、資料與 control card 組成。

::example::

一疊打孔卡：前幾張是程式，接著是資料，control card 告訴系統要如何執行。

---
layout: focus
chapter: Ch 1 · Mainframe Systems
clicks: 2
items:
  - label: 步驟 1
    title: 送出 Job
    text: 使用者送出 job，包含 program、data 與 control card。
  - label: 步驟 2
    title: 排在一起
    text: 操作員把需求相似的 job 排在一起，一批一批送進電腦。
  - label: 步驟 3
    title: 交接控制權
    text: 作業系統只在一個 job 結束後，把控制權交給下一個 job，不需要做任何決策。
---

# Batch System 的處理流程

---
layout: reference
chapter: Ch 1 · Mainframe Systems
clicks: 3
---

# Batch System 的缺點

<RevealTable
  :head="['缺點', '原因']"
  :rows="[
    ['一次只執行一個 job', '記憶體中只放一個 job'],
    ['使用者無法與 job 互動', 'Job 送出後就交給操作員排隊'],
    ['CPU 經常閒置', 'I/O 速度遠小於 CPU，差距至少 1:1000，job 等 I/O 時 CPU 沒事可做'],
  ]"
/>

---
layout: definition
chapter: Ch 1 · Mainframe Systems
term: Multi-programming
kind: TERM
clicks: 1
---

同時把多個 job 放在 main memory 中。執行中的 job 等待 I/O 時，CPU 切換去執行另一個 job，讓 I/O 與計算重疊。

::example::

Job A 讀檔時，CPU 改執行 job B，CPU 與 I/O 裝置的使用率都提高。

---
layout: figure
chapter: Ch 1 · Mainframe Systems
clicks: 1
takeaway: 示意圖。Multi-programming 讓 job B 使用 job A 等待 I/O 的時間，兩個 job 提早 3 個單位做完。
---

# Batch 與 Multi-programming 的 CPU 使用

<Dg :w="1640" :h="300" :steps="2" label="CPU timeline of batch and multi-programming"
  gloss="示意圖。每格為一個時間單位，A 與 B 為兩個 job 使用 CPU，idle 為 CPU 閒置"
  :captions="[
    'Batch：job A 等 I/O 的 2 個單位 CPU 閒置，job B 要等 A 全部做完才能開始，共 10 個單位。',
    'Multi-programming：A 等 I/O 時 CPU 改執行 B，只剩 1 個單位閒置，共 7 個單位。',
  ]"
  :boxes="[
    { x: 0, y: 40, w: 300, h: 90, c: 'node', t: 'Batch' },
    { x: 320, y: 40, w: 260, h: 90, c: 'svc', t: 'A' },
    { x: 580, y: 40, w: 260, h: 90, c: 'plain', t: 'idle' },
    { x: 840, y: 40, w: 130, h: 90, c: 'svc', t: 'A' },
    { x: 970, y: 40, w: 260, h: 90, c: 'bar', t: 'B' },
    { x: 1230, y: 40, w: 260, h: 90, c: 'plain', t: 'idle' },
    { x: 1490, y: 40, w: 130, h: 90, c: 'bar', t: 'B' },
    { x: 0, y: 190, w: 300, h: 90, c: 'node', t: 'Multi-prog', from: 2 },
    { x: 320, y: 190, w: 260, h: 90, c: 'svc', t: 'A', from: 2 },
    { x: 580, y: 190, w: 260, h: 90, c: 'bar', t: 'B', from: 2, hl: [2] },
    { x: 840, y: 190, w: 130, h: 90, c: 'svc', t: 'A', from: 2 },
    { x: 970, y: 190, w: 130, h: 90, c: 'plain', t: 'idle', from: 2 },
    { x: 1100, y: 190, w: 130, h: 90, c: 'bar', t: 'B', from: 2 },
  ]"
/>

---
layout: focus
chapter: Ch 1 · Mainframe Systems
clicks: 2
items:
  - label: 功能 1
    title: Memory Management
    text: 多個 job 同時在記憶體中，作業系統要決定每個 job 放在哪裡。
  - label: 功能 2
    title: CPU Scheduling
    text: 有多個 job 可以執行時，作業系統要選出下一個使用 CPU 的 job。
  - label: 功能 3
    title: I/O System
    text: 提供 I/O routine 並分配裝置，I/O 進行時不需要 CPU 介入。
---

# Multi-programming 需要的作業系統功能

---
layout: definition
chapter: Ch 1 · Mainframe Systems
term: Spooling
kind: TERM
clicks: 1
---

Simultaneous Peripheral Operation On-Line。I/O 不需要 CPU 介入，資料先暫存在磁碟，I/O 完成時才通知 CPU。

::example::

印表機很慢，要列印的資料先寫到磁碟，印表機依序取出列印，CPU 不必等待。

---
layout: definition
chapter: Ch 1 · Mainframe Systems
term: Time-sharing
kind: TERM
clicks: 1
---

又稱 multi-tasking。CPU 在多個 job 之間非常頻繁地切換，使用者可以直接與執行中的程式互動，多位使用者也能同時共用一台電腦。

::example::

使用者輸入指令後在 1 秒內看到結果，這段時間稱為 response time。

---
layout: reference
chapter: Ch 1 · Mainframe Systems
clicks: 3
---

# Time-sharing 切換 Job 的時機

<RevealTable
  :head="['時機', '說明']"
  :rows="[
    ['Job 執行結束', '換下一個 job'],
    ['Job 等待 I/O', '和 multi-programming 相同'],
    ['Job 已執行一小段時間', 'Time-sharing 新增的時機，讓每個使用者都能定期得到 CPU'],
  ]"
/>

---
layout: focus
chapter: Ch 1 · Mainframe Systems
clicks: 2
items:
  - label: 功能 1
    title: Virtual Memory
    text: 讓 job 在記憶體與磁碟之間 swap in 與 swap out，維持合理的 response time。
  - label: 功能 2
    title: File System 與 Disk Management
    text: 管理多位使用者的檔案與磁碟空間。
  - label: 功能 3
    title: Synchronization 與 Deadlock
    text: 多個程式並行執行，需要協調共用的資料與資源。
---

# Time-sharing 需要的作業系統功能

---
layout: reference
chapter: Ch 1 · Mainframe Systems
clicks: 3
---

# 三個階段的比較

<RevealTable
  :head="['項目', 'Batch', 'Multi-programming', 'Time-sharing']"
  :rows="[
    ['System model', '單一使用者、單一 job', '多個程式', '多個使用者、多個程式'],
    ['目的', '簡單', 'Resource utilization', '互動，縮短 response time'],
    ['作業系統功能', '無', 'CPU scheduling、memory management、I/O system', 'Virtual memory、file system、synchronization、deadlock'],
  ]"
/>

---
layout: quiz
chapter: Ch 1 · Mainframe Systems
question: Q1．Multi-programming 主要的目的是什麼？
clicks: 1
answer: 1
options:
  - 縮短使用者的 response time
  - 提高 CPU 與 I/O 裝置的使用率
  - 讓多位使用者同時互動
  - 保證在 deadline 前完成
---

Multi-programming 讓 I/O 與計算重疊，目的是 resource utilization。縮短 response time、讓多位使用者互動是 time-sharing 的目的，兩者容易對調。
