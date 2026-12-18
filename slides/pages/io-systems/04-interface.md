---
layout: section
number: 4
chapter: Ch 4 · Application I/O Interface
---

# Application I/O Interface

- **4.1** Kernel I/O Structure
- **4.2** Device Class
- **4.3** Block、Character 與 Network Device
- **4.4** STREAMS

---
layout: figure
chapter: Ch 4 · Application I/O Interface
takeaway: Device driver 隱藏各種 controller 的差異，kernel I/O subsystem 只需要面對一致的介面。
clicks: 3
---

# Kernel I/O Structure

<Dg :steps="4" :captions="['Kernel I/O subsystem 只面對一致的介面。', '每種裝置各有一個 driver，隱藏 controller 的差異。', 'Driver 操作各自的 controller。', 'Controller 再控制實際的裝置。']" :w="1600" :h="430" label="Kernel I/O subsystem above device drivers, controllers and devices"
  :boxes="[
    { x: 0, y: 0, from: 1, w: 1600, h: 64, c: 'svc', t: 'Kernel I/O subsystem' },
    { x: 0, y: 130, from: 2, w: 370, h: 64, c: 'node', t: 'SCSI driver' },
    { x: 410, y: 130, from: 2, w: 370, h: 64, c: 'node', t: 'Keyboard driver' },
    { x: 820, y: 130, from: 2, w: 370, h: 64, c: 'node', t: 'Mouse driver' },
    { x: 1230, y: 130, from: 2, w: 370, h: 64, c: 'node', t: 'PCI bus driver' },
    { x: 0, y: 250, from: 3, w: 370, h: 64, c: 'plain', t: 'SCSI controller' },
    { x: 410, y: 250, from: 3, w: 370, h: 64, c: 'plain', t: 'Keyboard controller' },
    { x: 820, y: 250, from: 3, w: 370, h: 64, c: 'plain', t: 'Mouse controller' },
    { x: 1230, y: 250, from: 3, w: 370, h: 64, c: 'plain', t: 'PCI bus controller' },
    { x: 0, y: 370, from: 4, w: 370, h: 60, c: 'bar', t: 'Disks' },
    { x: 410, y: 370, from: 4, w: 370, h: 60, c: 'bar', t: 'Keyboard' },
    { x: 820, y: 370, from: 4, w: 370, h: 60, c: 'bar', t: 'Mouse' },
    { x: 1230, y: 370, from: 4, w: 370, h: 60, c: 'bar', t: 'PCI bus' },
  ]"
  :lines="[
    { from: 2, p: [[185, 68], [185, 126]], arrow: 'both' },
    { from: 2, p: [[595, 68], [595, 126]], arrow: 'both' },
    { from: 2, p: [[1005, 68], [1005, 126]], arrow: 'both' },
    { from: 2, p: [[1415, 68], [1415, 126]], arrow: 'both' },
    { from: 3, p: [[185, 198], [185, 246]], arrow: 'both' },
    { from: 3, p: [[595, 198], [595, 246]], arrow: 'both' },
    { from: 3, p: [[1005, 198], [1005, 246]], arrow: 'both' },
    { from: 3, p: [[1415, 198], [1415, 246]], arrow: 'both' },
    { from: 4, p: [[185, 318], [185, 366]], arrow: 'both' },
    { from: 4, p: [[595, 318], [595, 366]], arrow: 'both' },
    { from: 4, p: [[1005, 318], [1005, 366]], arrow: 'both' },
    { from: 4, p: [[1415, 318], [1415, 366]], arrow: 'both' },
  ]"
/>

---
layout: reference
chapter: Ch 4 · Application I/O Interface
clicks: 1
---

# Device Class

<RevealTable
  :groups="[6]"
  :hl="false"
  :head="['類別', '說明']"
  :rows="[
    ['Block I/O', '以 block 為單位讀寫，例如磁碟'],
    ['Character-stream I/O', '一次一個字元，例如鍵盤、滑鼠'],
    ['Memory-mapped file access', '把檔案對應到記憶體後直接存取'],
    ['Network sockets', '網路通訊'],
    ['Clock 與 timer', '取得時間、設定計時器'],
    ['Back-door interface', '<code>ioctl()</code>，不必新增系統呼叫就能使用 driver 的任何功能'],
  ]"
/>

---
layout: compare
chapter: Ch 4 · Application I/O Interface
corner: 項目
left: Block device
right: Character-stream device
reveal: true
clicks: 3
rows:
  - [例子, 磁碟, 滑鼠、鍵盤、serial port]
  - [系統呼叫, '<code>read()</code>、<code>write()</code>、<code>seek()</code>', '<code>get()</code>、<code>put()</code>']
  - [上層功能, 可以在上面再建立 memory-mapped file, 函式庫在上面提供整行編輯等功能]
---

# Block 與 Character Device

---
layout: definition
chapter: Ch 4 · Application I/O Interface
term: select()
kind: Network devices
clicks: 1
---

網路裝置與 block、character 裝置差異大，有自己的介面，系統呼叫包括 `send()`、`recv()`、`select()`。`select()` 回傳哪些 socket 已經可以傳送或接收，程式不必 busy-waiting。

::example::

伺服器同時連線 100 個 client，以一次 `select()` 找出有資料的 socket，再逐一處理。其他方式還有 pipe、FIFO、STREAMS、message queue。

---
layout: figure
chapter: Ch 4 · Application I/O Interface
takeaway: STREAMS 是 process 與裝置之間的全雙工通道，modules 之間以 message passing 溝通。
clicks: 2
---

# STREAMS 的結構

<Dg :steps="3" :captions="['STREAM head 連接 process，driver end 連接裝置，中間是處理資料的 module。每一段都有 write queue 與 read queue。', '寫入時，message 由 process 經過每一段的 write queue 送到裝置。', '讀取時，message 由裝置經過每一段的 read queue 回到 process。']" :w="1640" :h="260" label="A STREAM with head, modules and driver end"
  :boxes="[
    { x: 0, y: 0, w: 240, h: 260, c: 'plain', t: 'User process' },
    { x: 280, y: 0, w: 240, h: 260, c: 'outer', t: 'STREAM head', at: 'top' },
    { x: 300, y: 70, w: 200, h: 70, c: 'svc', t: 'write queue' },
    { x: 300, y: 170, w: 200, h: 70, c: 'svc', t: 'read queue' },
    { x: 560, y: 0, w: 240, h: 260, c: 'outer', t: 'Module', at: 'top' },
    { x: 580, y: 70, w: 200, h: 70, c: 'svc', t: 'write queue' },
    { x: 580, y: 170, w: 200, h: 70, c: 'svc', t: 'read queue' },
    { x: 840, y: 0, w: 240, h: 260, c: 'outer', t: 'Module', at: 'top' },
    { x: 860, y: 70, w: 200, h: 70, c: 'svc', t: 'write queue' },
    { x: 860, y: 170, w: 200, h: 70, c: 'svc', t: 'read queue' },
    { x: 1120, y: 0, w: 240, h: 260, c: 'outer', t: 'Driver end', at: 'top' },
    { x: 1140, y: 70, w: 200, h: 70, c: 'svc', t: 'write queue' },
    { x: 1140, y: 170, w: 200, h: 70, c: 'svc', t: 'read queue' },
    { x: 1400, y: 0, w: 240, h: 260, c: 'bar', t: 'Device' },
  ]"
  :lines="[
    { from: 2, p: [[240, 105], [296, 105]] },
    { from: 2, p: [[500, 105], [576, 105]] },
    { from: 2, p: [[780, 105], [856, 105]] },
    { from: 2, p: [[1060, 105], [1136, 105]] },
    { from: 2, p: [[1340, 105], [1396, 105]] },
    { from: 3, p: [[1400, 205], [1344, 205]] },
    { from: 3, p: [[1140, 205], [1064, 205]] },
    { from: 3, p: [[860, 205], [784, 205]] },
    { from: 3, p: [[580, 205], [504, 205]] },
    { from: 3, p: [[300, 205], [244, 205]] },
  ]"
/>

---
layout: quiz
chapter: Ch 4 · Application I/O Interface
question: Q4．程式要使用 driver 的特殊功能，又不想新增系統呼叫，應該用哪一個？
clicks: 1
answer: 3
options:
  - <code>read()</code>
  - <code>select()</code>
  - <code>seek()</code>
  - <code>ioctl()</code>
---

`ioctl()` 是 back-door interface，透過它可以使用 device driver 實作的任何功能，不必為每個功能發明新的系統呼叫。

---
layout: reference
chapter: Ch 4 · Application I/O Interface
clicks: 4
---

# 小結：Application I/O Interface

<RevealTable
  :head="['項目', '內容']"
  :rows="[
    ['分層', 'Kernel I/O subsystem 只和 driver 溝通，每種裝置有自己的 driver'],
    ['Block device', '<code>read()</code>、<code>write()</code>、<code>seek()</code>，例如磁碟'],
    ['Character device', '<code>get()</code>、<code>put()</code>，例如鍵盤'],
    ['Back-door', '<code>ioctl()</code>，不必新增系統呼叫就能使用 driver 的功能'],
  ]"
/>
