---
layout: section
number: 3
chapter: Ch 3 · Kernel I/O Subsystem
---

# Kernel I/O Subsystem

- **3.1** I/O Services
- **3.2** Blocking 與 Nonblocking I/O
- **3.3** I/O Request 的生命週期
- **3.4** 效能

---
layout: focus
chapter: Ch 3 · Kernel I/O Subsystem
clicks: 5
items:
  - label: 服務 1
    title: I/O Scheduling
    text: 調整 I/O queue 中 request 的順序以提升效能，例如 disk scheduling。
  - label: 服務 2
    title: Buffering
    text: 資料在裝置之間傳輸時先暫存在記憶體，用來處理速度不同、傳輸單位大小不同，以及支援 copy semantics。
  - label: 服務 3
    title: Caching
    text: 以較快的記憶體保存資料的複本，是提升效能的關鍵。Cache 永遠只是複本。
  - label: 服務 4
    title: Spooling
    text: 先保存要輸出到某個裝置的資料，例如印表機不能交錯列印多個檔案，就把每個檔案依序送出。
  - label: 服務 5
    title: Error Handling
    text: I/O 發生錯誤時處理錯誤，例如 SCSI 裝置會回傳詳細的錯誤資訊。
  - label: 服務 6
    title: I/O Protection
    text: I/O 指令都是 privileged instruction，使用者程式必須透過系統呼叫請 OS 執行。
---

# Kernel 提供的 I/O 服務

---
layout: compare
chapter: Ch 3 · Kernel I/O Subsystem
corner: 項目
left: Buffer
right: Cache
reveal: true
clicks: 2
rows:
  - [保存的資料, 可能是資料唯一的一份, 永遠是另一處資料的複本]
  - [目的, 處理速度與傳輸單位的差異, 加快之後的存取]
---

# Buffer 與 Cache 的差異

---
layout: statement
chapter: Ch 3 · Kernel I/O Subsystem
---

# UNIX 把所有 I/O 裝置當成檔案

Kernel 以同一套 open-file table 管理一般檔案、socket 與各種裝置，每個 entry 再指向對應的讀寫函式。Kernel 另有一張 device-status table，記錄每個裝置的狀態與等待中的 request。

---
layout: compare
chapter: Ch 3 · Kernel I/O Subsystem
corner: 項目
left: Blocking I/O
right: Nonblocking I/O
reveal: true
clicks: 3
rows:
  - [行為, Process 暫停，直到 I/O 完成, 立即回傳目前能讀寫的 byte 數，可能少於要求，沒有資料時回傳錯誤]
  - [優缺點, 容易使用與理解，但有些情況不夠用, 可以邊等 I/O 邊做其他事，常以 multi-threading 實作]
  - [用於, Synchronous 的通訊與 I/O, 同時處理多個輸入來源，例如搭配 select()]
---

# Blocking 與 Nonblocking I/O

::foot::

<p v-click="3">Asynchronous I/O 不同：呼叫後立即返回，整個傳輸完成後才通知 process。</p>

---
layout: figure
chapter: Ch 3 · Kernel I/O Subsystem
clicks: 15
---

# 一個 I/O Request 的生命週期

<ReadLife :captions="[
  '先用 dd 清掉 page cache 中的 notes.txt，接下來的 read() 必須讀磁碟。',
  'demo 對同一段資料呼叫兩次 read()，strace 的 -T 列出每次花費的秒數。先看第一次。',
  'Kernel 檢查 fd 是否以可讀的方式開啟、buffer 位址是否合法，不符合就回傳錯誤。',
  '資料若已在 page cache 就直接回傳。這次沒有，由 FCB 查出 physical block。',
  'demo 移到 wait queue，CPU 改為執行其他 process，這就是 blocking I/O。',
  'Block layer 要把 volume 上的位置換成磁碟上的位置。磁碟上依序放著 EFI、/boot、root 檔案系統的第 1 段、swap、root 的第 2 段。',
  'ext4 看不到 swap，它看到的是兩段接成一條的 volume，編號從 0 連續排下去。',
  'notes.txt 在 block 38568951，一個 block 是 8 個 sector，所以是 volume 的第 308551608 個 sector。',
  '它在第 2 段，第 2 段從 volume 的第 195133440 個 sector 開始，兩者相減得到距離。',
  '兩段放回磁碟：sda3 從磁碟的第 4001792 個 sector 開始，第 2 段又在 sda3 的第 205654016 個。',
  '磁碟上的位置是第 2 段在磁碟上的起點，加上段內的距離。',
  'Device driver 把 request 換成命令，交給 disk controller 執行。',
  'Disk controller 讀取 8 個 sector，以 DMA 寫入記憶體，完成後發出 interrupt。',
  'Interrupt handler 通知 driver，由 driver 判斷是哪個 request 完成、是否發生錯誤。',
  'Kernel 把 demo 移到 ready queue，輪到它執行時，再把資料複製到它的 buffer。',
  '第一次 read() 等待磁碟，花費 0.000215 秒。第二次在 page cache 找到資料，只花費 0.000013 秒。',
]" />

---
layout: reference
chapter: Ch 3 · Kernel I/O Subsystem
clicks: 4
---

# I/O 影響系統效能的原因

<RevealTable
  :head="['原因', '說明']"
  :rows="[
    ['執行 driver', 'CPU 要執行 device driver 的程式碼'],
    ['Context switch', '頻繁切換會加重 CPU 與 hardware cache 的負擔'],
    ['資料複製', 'Controller 與記憶體之間搬移資料會佔用 memory bus'],
    ['Interrupt', '處理 interrupt 的成本相對高，I/O 時間很短時 busy-waiting 反而更有效率'],
  ]"
/>

---
layout: focus
chapter: Ch 3 · Kernel I/O Subsystem
clicks: 4
items:
  - label: 方法 1
    title: 減少 Context Switch
    text: 例如網路傳輸造成大量 interrupt 與 context switch 時，盡量合併處理。
  - label: 方法 2
    title: 減少資料複製
    text: 避免資料在 kernel 與使用者記憶體之間來回複製。
  - label: 方法 3
    title: 減少 Interrupt
    text: 使用大量一次的傳輸、較聰明的 controller，或改用 polling。
  - label: 方法 4
    title: 使用 DMA
    text: 讓 DMA controller 搬移資料，CPU 不必逐一處理。
  - label: 方法 5
    title: 平衡各元件
    text: 兼顧 CPU、記憶體、bus 與 I/O 的效能，才能得到最高的 throughput。
---

# 提升 I/O 效能的方法

---
layout: quiz
chapter: Ch 3 · Kernel I/O Subsystem
question: Q3．多個 process 同時列印，印表機不能交錯列印，kernel 用哪一種服務處理？
clicks: 1
answer: 2
options:
  - Caching
  - Buffering
  - Spooling
  - Error handling
---

Spooling 先把每個 process 的輸出各自存起來，再依序送到印表機。Buffering 處理的是速度與傳輸單位的差異，caching 保存的是資料的複本。

---
layout: reference
chapter: Ch 3 · Kernel I/O Subsystem
clicks: 4
---

# 小結：Kernel I/O Subsystem

<RevealTable
  :head="['項目', '內容']"
  :rows="[
    ['服務', 'Scheduling、buffering、caching、spooling、error handling、protection'],
    ['Buffer 與 cache', 'Buffer 可能是資料唯一的一份，cache 永遠是複本'],
    ['Blocking 與 nonblocking', 'Blocking 等到完成，nonblocking 立即回傳目前能讀寫的 byte 數'],
    ['效能', 'Driver、context switch、資料複製、interrupt 都會佔用 CPU 與 bus'],
  ]"
/>
