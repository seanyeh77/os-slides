---
layout: section
number: 4
chapter: Ch 4 · Interprocess Communication
---

# Interprocess Communication

- **4.1** Shared Memory
- **4.2** Message Passing
- **4.3** Socket 與 RPC
- **4.4** Pipe

---
layout: definition
chapter: Ch 4 · Interprocess Communication
term: Cooperating Process
kind: TERM
clicks: 1
---

會影響其他 process，或被其他 process 影響的 process，不會互相影響的則是 independent process。合作的目的是 information sharing、computation speedup、convenience 與 modularity。

::example::

Shell 執行 ls | wc -l 時，ls 的輸出交給 wc 計算行數。

---
layout: compare
chapter: Ch 4 · Interprocess Communication
corner: 項目
left: Shared memory
right: Message passing
reveal: true
clicks: 4
rows:
  - [實作方式, 直接存取記憶體, System call]
  - [速度, 較快, 較慢]
  - [Synchronization, 使用者必須自己處理, 沒有衝突問題]
  - [適合, 大量資料, 少量資料、分散式系統]
---

# Shared Memory 與 Message Passing

---
layout: textbook
chapter: Ch 4 · Interprocess Communication
clicks: 2
---

# Producer 與 Consumer 共用一個 Buffer

```c {all|2-3|7-8}
while (1) {                                    /* producer */
    while (((in + 1) % BUFFER_SIZE) == out) ;  /* full: wait */
    buffer[in] = nextProduced;
    in = (in + 1) % BUFFER_SIZE;
}
while (1) {                                    /* consumer */
    while (in == out) ;                        /* empty: wait */
    nextConsumed = buffer[out];
    out = (out + 1) % BUFFER_SIZE;
}
```

::note::

<Note :notes="['Buffer 是大小為 BUFFER_SIZE 的 circular array，in 指向下一個空位，out 指向第一個可以拿的資料。', 'in + 1 追上 out 表示 buffer 已滿。', 'in 等於 out 表示 buffer 是空的。']" />

---
layout: statement
chapter: Ch 4 · Interprocess Communication
---

# 這個 Buffer 最多只能放 BUFFER_SIZE − 1 個 Item

放滿時 in 會等於 out，就無法分辨 buffer 是滿還是空。

---
layout: compare
chapter: Ch 4 · Interprocess Communication
corner: 項目
left: Direct
right: Indirect
reveal: true
clicks: 4
rows:
  - [指名對象, 對方 process，例如 send(P, message), Mailbox，例如 send(A, message)]
  - [Link 建立, 自動建立, 共用同一個 mailbox 才有]
  - [Link 與 process, One-to-one, Many-to-many]
  - [Modularity, 差，process 改名就要改程式, 較好]
---

# Direct 與 Indirect Communication

---
layout: reference
chapter: Ch 4 · Interprocess Communication
clicks: 2
---

# Blocking 與 Non-blocking

<RevealTable
  :head="['操作', 'Blocking', 'Non-blocking']"
  :rows="[
    ['Send', 'Sender 卡住，直到 message 被收到', '送出後立即繼續執行'],
    ['Receive', '卡住，直到有 message 可以拿', '拿到一則 message，或拿到 null'],
  ]"
/>

Buffer 的容量為 zero 時 sender 必須等 receiver，bounded 時 buffer 滿了才卡住，unbounded 時永遠不會卡住。

---
layout: definition
chapter: Ch 4 · Interprocess Communication
term: Socket
kind: TERM
clicks: 1
---

一個網路連線的端點，由 IP address 與 port number 組成。溝通發生在一對 socket 之間，只交換沒有結構的 byte stream，資料由應用程式自己解析。

::example::

161.25.19.8:80 是 IP 161.25.19.8 上 port 80 的 socket，127.0.0.1 代表自己這台機器。

---
layout: reference
chapter: Ch 4 · Interprocess Communication
clicks: 6
---

# Server 與 Client 的呼叫順序

<RevealTable
  :head="['順序', 'Server', 'Client']"
  :rows="[
    ['1', '<code>socket()</code>', '<code>socket()</code>'],
    ['2', '<code>bind()</code> 到 well-known port，例如 80', '系統自動分配 port'],
    ['3', '<code>listen()</code>', '無'],
    ['4', '<code>accept()</code>', '<code>connect()</code>'],
    ['5', '<code>read()</code> 收請求，<code>write()</code> 回應', '<code>write()</code> 送請求，<code>read()</code> 收回應'],
    ['6', '<code>close()</code>', '<code>close()</code>'],
  ]"
/>

---
layout: definition
chapter: Ch 4 · Interprocess Communication
term: RPC
kind: TERM
clicks: 1
---

Remote procedure call。程式像呼叫一般 function 一樣，呼叫位於其他機器的 procedure，參數與回傳值透過 message 傳遞。兩端各有一個代理程式 stub，負責打包、傳送與解包。

::example::

Client 執行 val = server.add(3, 4)，實際上是把 add、3、4 送到 server 執行，再把 7 傳回來。

---
layout: focus
chapter: Ch 4 · Interprocess Communication
clicks: 4
items:
  - label: 步驟 1
    title: Client 呼叫
    text: Client 程式呼叫 add(3, 4)，實際上呼叫到的是 client stub。
  - label: 步驟 2
    title: Marshaling
    text: Client stub 把 add 與 3、4 打包成 message 送到 server，接著等待回覆。
  - label: 步驟 3
    title: Unmarshaling
    text: Server stub 收到 message，解開得到 add、3、4。
  - label: 步驟 4
    title: 執行
    text: Server stub 呼叫真正的 add(3, 4)，得到 7，打包成 reply 送回。
  - label: 步驟 5
    title: 回傳
    text: Client stub 解開 reply，把 7 當作 add() 的回傳值。
---

# 一次 RPC 的過程

---
layout: reference
chapter: Ch 4 · Interprocess Communication
clicks: 3
---

# RPC 的三個問題

<RevealTable
  :head="['問題', '例子', '解法']"
  :rows="[
    ['Data representation', 'Little endian 送出的整數 1，big endian 讀成 16777216', '轉成中立格式 XDR'],
    ['Address space', 'Pointer 送到 server 後指向不相干的資料', '不傳 pointer，或複製指到的資料'],
    ['Communication', 'Message 遺失或重複，扣款被扣兩次', 'At most once 用 timestamp 濾掉重複，exactly once 再加上 ACK 與重送'],
  ]"
/>

---
layout: compare
chapter: Ch 4 · Interprocess Communication
corner: 項目
left: Ordinary pipe
right: Named pipe
reveal: true
clicks: 4
rows:
  - [Parent-child 關係, 需要，child 透過 fork 繼承兩端, 不需要]
  - [使用者, 一對 process, 多個 process]
  - [生命週期, Process 結束就消失, Process 結束後仍然存在]
  - [方向, 單向，雙向要用兩個 pipe, UNIX 單向，Windows 雙向]
---

# 兩種 Pipe

---
layout: textbook
chapter: Ch 4 · Interprocess Communication
clicks: 3
---

# Parent 寫入、Child 讀出

```c {all|2|4-5|8-9}
int fd[2];
pipe(fd);                        /* fd[0] read-end, fd[1] write-end */
if (fork() == 0) {               /* child: reader */
    close(fd[1]);
    read(fd[0], buf, sizeof(buf));
    return 0;
}
close(fd[0]);                    /* parent: writer */
write(fd[1], "hello", 5);
```

::note::

<Note :notes="['', 'pipe() 把兩端的 file descriptor 填進 fd。', 'Child 只讀，先關掉 write-end。', 'Parent 只寫，先關掉 read-end。所有 write-end 都關閉後，read() 才會回傳 0 表示 EOF。']" />

---
layout: quiz
chapter: Ch 4 · Interprocess Communication
question: Q3．傳送大量資料、速度要快，適合哪一種 IPC？
clicks: 1
answer: 0
options:
  - Shared memory
  - Message passing
  - Socket
  - RPC
---

Shared memory 建立後直接存取記憶體，不必每次都進入 kernel，最快，但 synchronization 要由使用者自己處理。Message passing 每次 send 與 receive 都是 system call。
