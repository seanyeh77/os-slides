# Process Concept：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 做法 | 步數（clicks） | 多步驟分析 | 版型 |
| --- | --- | --- | --- | ---: | --- | --- |
| 1 | Process Concept | static: 封面，只有標題與副標 |  | 0 |  | cover |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  | 0 |  | objectives |
| 3 | Process Concept | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 4 | Program 與 Process | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 5 | Process 的組成 | animated | 分組揭示表格的值，分組見「多步驟分析」 | 2 | 合併為 2 步：text、data、heap、stack 都在 address space 中，一起出現，再出現不在 address space 的兩項 | reference |
| 6 | Thread | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 7 | Process 的五種 State | animated | 分步圖：畫出轉換的箭頭，標記 P 移到新的 state（appear、move） | 6 | 保留多步：六種轉換各一步，順序就是重點 | figure |
| 8 | PCB | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 9 | Context Switch | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 10 | Mode Switch 與 Context Switch | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 11 | Q1．Process 的 I/O 完成後，會進入哪一個 state？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 12 | Process Scheduling | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 13 | Scheduling Queues | animated | 三種 queue 逐一對應到 process state | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 14 | 三種 Scheduler | animated | 三種 scheduler 逐一說明負責的轉換與頻率 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 15 | Degree of Multiprogramming | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 16 | Short-term Scheduler 必須有效率 | animated | 重點逐點出現 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |
| 17 | Medium-term Scheduler | animated | 重點逐點出現 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |
| 18 | Operations on Processes | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 19 | Parent 與 Child 的三個選擇 | animated | 三個面向逐一說明 parent 與 child 的選擇 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 20 | UNIX 建立 Process 的 System Call | animated | 依 fork、exec、wait 的使用順序逐列出現 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | reference |
| 21 | Child 執行 ls，Parent 等它結束 | animated | 程式碼逐段標示 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |
| 22 | fork() 繼承的內容 | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 23 | 繼承是 fork 當下複製一份，之後各自獨立 | static: 只有一句結論與一個例外，沒有可以拆開的步驟 |  | 0 |  | statement |
| 24 | fork 在迴圈中 | animated | 程式碼逐段標示 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |
| 25 | Copy-on-write | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 26 | Process Termination | animated | 重點逐點出現 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |
| 27 | Q2．迴圈執行 3 次 fork()，最後共有幾個 process？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 28 | Interprocess Communication | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 29 | Cooperating Process | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 30 | Shared Memory 與 Message Passing | animated | 逐列揭示兩邊的值 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 31 | Producer 與 Consumer 共用一個 Buffer | animated | 程式碼逐段標示 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |
| 32 | 這個 Buffer 最多只能放 BUFFER_SIZE − 1 個 Item | static: 只有一句結論與它的原因，沒有可以拆開的步驟 |  | 0 |  | statement |
| 33 | Direct 與 Indirect Communication | animated | 逐列揭示兩邊的值 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 34 | Blocking 與 Non-blocking | animated | 先講 send，再講 receive 的兩種行為 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 35 | Socket | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 36 | Server 與 Client 的呼叫順序 | animated | 依呼叫順序逐步出現，對照 server 與 client 在同一步做什麼 | 6 | 保留多步：步驟有先後或因果，順序本身就是重點 | reference |
| 37 | RPC | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 38 | 一次 RPC 的過程 | animated | 左側索引逐項前進，一次講一個項目 | 4 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |
| 39 | RPC 的三個問題 | animated | 先列出問題，再逐列揭曉例子與解法 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 40 | 兩種 Pipe | animated | 逐列揭示兩邊的值 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 41 | Parent 寫入、Child 讀出 | animated | 程式碼逐段標示 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |
| 42 | Q3．傳送大量資料、速度要快，適合哪一種 IPC？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 43 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  | 0 |  | bento |
| 44 | Process Concept | static: 結尾頁，只有本份重點與下一份簡報 |  | 0 |  | end |

## 過程頁

- 第 7 張：跟著一個 process P 走過六種轉換：admitted、dispatch、I/O wait、I/O done、interrupt、exit。第 6、7 步 P 必須先再次被 dispatch，標記因此先移到 running。這是模型，OS 不會逐步印出這些轉換，所以不放 terminal。
