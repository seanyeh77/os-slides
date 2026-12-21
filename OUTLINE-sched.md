# Process Scheduling：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。「變化」欄用出現、標示、移動、成長、數值、輸入六個詞寫按一下時畫面怎麼變（static 留空），最後三欄「過程：跟著的例子」「過程：資料來源（哪次執行）」「過程：每一步什麼變成什麼」寫過程頁跟著的例子、資料出處與每一步的前後變化。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 變化（出現／標示／移動／成長／數值／輸入） | 做法 | 步數（clicks） | 多步驟分析 | 版型 | 過程：跟著的例子 | 過程：資料來源（哪次執行） | 過程：每一步什麼變成什麼 |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1 | Process Scheduling | static: 封面，只有標題與副標 |  |  | 0 |  | cover |  |  |  |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  |  | 0 |  | objectives |  |  |  |
| 3 | Basic Concepts | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 4 | Process 等待時，把 CPU 交給另一個 process | static: 章節開頭的一句主旨，沒有可以拆開的步驟 |  |  | 0 |  | statement |  |  |  |
| 5 | CPU Burst | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 6 | CPU-I/O Burst Cycle | animated | 出現、移動 | 逐段畫出 Gantt chart | 3 | 保留多步：機制的過程，一步一個動作 | figure | 一個 process：CPU 0 到 3、I/O 3 到 8、CPU 8 到 10、I/O 10 到 15、CPU 15 到 16 | 示意：投影片自訂的時間軸（slides/pages/sched/01-basic.md），不是實際執行 | 開始時 CPU burst 0 到 3 → 發出 I/O request，I/O burst 3 到 8 不需要 CPU → I/O 完成回到 CPU，8 到 10 → 再一次 I/O 10 到 15，最後 CPU 15 到 16，process 結束 |
| 7 | 兩種 Process | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 8 | CPU Scheduler | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 9 | Scheduling 的四個時機 | animated | 成長、移動 | 分步圖：畫出轉換的箭頭，標記由原本的 state 移到新的 state（appear、move） | 4 | 保留多步：四個時機各一步 | figure | P1 running、P2 在 ready：P1 等 I/O，P2 被 timer interrupt 換下，P1 的 I/O 完成，P2 再次執行並結束 | 課本（Silberschatz）scheduling 的四個時機，編號相同；P1、P2 的順序是說明用的例子，不是實際執行（NOTES-sched.md 第 9 張） | P1 running → 時機 1：P1 running 轉 waiting（I/O wait），CPU 空出，P2 進 running → 時機 2：P2 running 轉 ready（interrupt） → 時機 3：P1 waiting 轉 ready（I/O done） → 時機 4：P2 再次 running 後轉 terminated（exit） |
| 10 | Non-preemptive 與 Preemptive | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 11 | Preemptive Scheduling 的問題 | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 1 | 只有一步 | focus |  |  |  |
| 12 | Dispatcher | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 13 | Timer Interrupt：Process 沒有呼叫 System Call 也會被換下 | animated | 出現、移動、標示 | 分步圖：user mode、hardware、kernel mode 三層，外框 CPU 跟著 CPU 正在執行的程式碼移動，最後一步對照 read() 的 system call | 5 | 保留多步：機制的過程，一步一個動作 | figure，Dg | P2 只做計算，P1 在 ready；對照 P1 呼叫 read() | 示意：課本的 timer interrupt 與 dispatcher 流程，不是實際執行 | P2 在 user mode 計算 → timer 發出 interrupt → CPU 切到 kernel mode，存 P2 的 PC 與 register，跳到 timer handler → time slice 用完，P2 回 ready，呼叫 scheduler → dispatcher 做 context switch，P1 在 user mode 執行 → 對照：P1 的 read() 以 trap 進入 syscall handler，再到 scheduler |
| 14 | 實際執行：只做計算的 Process 也被換下 | animated | 輸入 | 終端機逐一輸入指令，每個指令一次點擊，右側 NOTE 說明輸出的意思 | 6 | 保留多步：每個指令是不同的動作，順序就是實驗的順序 | textbook，TerminalTyping |  |  |  |
| 15 | Scheduling Criteria | animated | 出現、標示 | 五個指標逐一說明定義與目標 | 5 | 保留多步：每一步是不同的概念，各自需要解說 | reference |  |  |  |
| 16 | 三種時間的計算方式 | animated | 出現、標示 | 逐列揭示表格的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | textbook |  |  |  |
| 17 | Q1．哪一個時機只有 preemptive scheduler 才會換 process？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 18 | Scheduling Algorithms | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 19 | Gantt Chart | animated | 出現 | 先講定義，點擊後出現例子：一張畫好的 Gantt chart（三格與時間刻度），讓聽眾先試著自己想像圖的樣子 | 1 | 只有一步 | definition | P1、P2、P3 依序使用 CPU 24、3、3 ms | 示意：與第 21 張相同的例題數字（slides/pages/sched/02-algorithms.md），不是實際執行 |  |
| 20 | FCFS | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 21 | 畫 Gantt Chart 的步驟 | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus | 不是過程：四個步驟是畫 Gantt chart 的通用方法，沒有跟著一組資料執行，第 20 張起才用例題數字 | 無：投影片只列方法，沒有數字 | Step 1 列出已到達的 process、Step 2 依演算法選一個、Step 3 決定這一格的結束時間、Step 4 回到 Step 1 直到全部完成 |
| 22 | 範例：FCFS，到達時間不同 | animated | 出現、移動 | 逐段畫出 Gantt chart | 3 | 保留多步：機制的過程，一步一個動作 | figure | P1 0 / 5、P2 1 / 3、P3 2 / 2（arrival / burst，ms），FCFS | 示意：投影片上的例題數字（slides/pages/sched/02-algorithms.md），不是實際執行 | t = 0 只有 P1 → P1 0 到 5 ms → t = 5 P2、P3 都已到，選先到的 P2，5 到 8 ms → t = 8 只剩 P3，8 到 10 ms → waiting P1 0、P2 4、P3 6 ms，平均 3.33 ms |
| 23 | FCFS：到達順序 P1、P2、P3 | animated | 出現、移動 | 逐段畫出 Gantt chart | 3 | 保留多步：機制的過程，一步一個動作 | figure | P1 24、P2 3、P3 3 ms，都在 0 ms 依 P1、P2、P3 到達，FCFS | 示意：投影片上的例題數字（slides/pages/sched/02-algorithms.md，burst P1 24、P2 3、P3 3 ms），不是實際執行 | P1 0 到 24 ms，waiting 0 ms → P2 24 到 27 ms，waiting 24 ms → P3 27 到 30 ms，waiting 27 ms → 平均 17 ms |
| 24 | FCFS：到達順序 P2、P3、P1 | animated | 出現、移動 | 逐段畫出 Gantt chart | 3 | 保留多步：機制的過程，一步一個動作 | figure | 同第 21 張的三個 process，到達順序改為 P2、P3、P1 | 示意：投影片上的例題數字（slides/pages/sched/02-algorithms.md，burst P1 24、P2 3、P3 3 ms），不是實際執行 | P2 0 到 3 ms，waiting 0 ms → P3 3 到 6 ms，waiting 3 ms → P1 6 到 30 ms，waiting 6 ms → 平均 3 ms |
| 25 | Convoy effect：短的 process 排在長的後面 | static: 只有一句結論，數字已在前面的例子算出，這裡完整重述 |  |  | 0 |  | statement |  |  |  |
| 26 | SJF | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 27 | Non-preemptive SJF | animated | 出現、移動 | 逐段畫出 Gantt chart，process 完成時上方表格同時出現它的完成時間與 waiting time | 4 | 保留多步：機制的過程，一步一個動作 | figure | P1 0 / 7、P2 2 / 4、P3 4 / 1、P4 5 / 4（arrival / burst，ms，同一組範例資料，列在 Gantt chart 上方的表格），non-preemptive SJF | 示意：投影片上的例題數字（slides/pages/sched/02-algorithms.md），不是實際執行 | t = 0 只有 P1 → P1 0 到 7 ms → t = 7 ready queue 有 P2 4、P3 1、P4 4，選 P3，7 到 8 ms → t = 8 P2 與 P4 都是 4，先到的 P2，8 到 12 ms → t = 12 P4，12 到 16 ms |
| 28 | Preemptive SJF | animated | 出現、標示、移動 | 逐段畫出 Gantt chart，process 完成時上方表格同時出現它的完成時間與 waiting time | 6 | 保留多步：機制的過程，一步一個動作 | figure | P1 0 / 7、P2 2 / 4、P3 4 / 1、P4 5 / 4（arrival / burst，ms，同一組範例資料，列在 Gantt chart 上方的表格），preemptive SJF | 示意：投影片上的例題數字（slides/pages/sched/02-algorithms.md），不是實際執行 | t = 0 P1 剩 7，P1 執行 → t = 2 P2 的 4 小於 P1 剩下的 5，P2 搶走 → t = 4 P3 的 1 最短，P3 搶走 → t = 5 P3 完成、P4 到達，P2 剩 2 最短 → t = 7 P2 完成，P4 的 4 小於 P1 的 5 → t = 11 P4 完成，P1 執行剩下的 5 ms 到 16 ms |
| 29 | Q2．Preemptive SJF 只在哪些時間點重新選擇 process？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 30 | 預測下一個 CPU Burst | animated | 出現、標示 | 逐列揭示表格的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | textbook |  |  |  |
| 31 | Exponential Average：α = 1/2、τ<sub>0</sub> = 10 ms | animated | 出現、標示 | 分組揭示表格的值，分組見「多步驟分析」 | 3 | 合併為 3 步：初始值與第一次計算各一步，其餘五列是同一個公式的重複，一起出現 | textbook |  |  |  |
| 32 | Priority Scheduling | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |  |  |  |
| 33 | Round-Robin | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 34 | Round-Robin：Time Quantum 20 ms | animated | 移動、成長、數值 | 逐步出現 | 4 | 保留多步：機制的過程，一步一個動作 | textbook | P1 53、P2 17、P3 68、P4 24 ms，都在 0 ms 到達，time quantum 20 ms | 示意：Motion Canvas scene rr（motion/src/scenes/rr.tsx）的數字，不是實際執行 | 剩餘 53、17、68、24 → 第一輪：P1 剩 33，P2 用完 17 於 37 ms 結束，P3 剩 48，P4 剩 4（到 77 ms） → 第二輪：P1 剩 13，P3 剩 28，P4 用完於 121 ms 結束 → P1 用完 13 於 134 ms 結束 → P3 134 到 154 ms 剩 8，再用 8 ms 於 162 ms 結束 |
| 35 | Time Quantum 的大小 | animated | 出現 | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 36 | Multilevel Queue | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 37 | Multilevel Feedback Queue | animated | 出現、標示 | 逐列揭示表格的值 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | textbook |  |  |  |
| 38 | 定義 Multilevel Feedback Queue 的參數 | animated | 出現 | 分組揭示表格的值，分組見「多步驟分析」 | 1 | 只有一步 | reference |  |  |  |
| 39 | Evaluation Methods | animated | 出現、標示 | 四種方法逐一說明做法與特性 | 4 | 保留多步：步驟有先後或因果，順序本身就是重點 | reference |  |  |  |
| 40 | Q3．RR 的 time quantum 設得非常大時，行為等同哪個演算法？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 41 | Special Scheduling Issues | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 42 | Multi-Processor Scheduling | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 43 | Multi-Processor 的考量 | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |  |  |  |
| 44 | Memory Stall | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 45 | 以 Hardware Thread 填補 Memory Stall | animated | 出現 | 分步圖，每一步加入或標示一個元素 | 1 | 只有一步 | figure |  |  |  |
| 46 | Coarse-grained Multithreading：Stall 時才換 Thread | animated | 出現、標示 | 時序表（指令 × cycle，PipeTimeline）：每按一下加入一條指令，它的 F、D、E、M、W 依序出現；最上面兩列 T0 PC 與 T1 PC 跟著出現，Fetch 用的那個塗色。接著標示 cache miss、T0 的指令變灰 (flush)、T0 PC 退回 0x104 並改用 T1 PC、T1 i1 補進來，最後標示 Memory 空著的 3 個 cycle | 7 | 保留多步：每一步是 pipeline 的一個動作（抓一條指令、miss、flush、換 PC），順序就是重點 | figure | T0 的 load、i2、i3、i4 依序進入 Fetch，load 在 Memory stage cache miss，之後換 T1 i1 | 示意：五個 stage 的 pipeline，每個 stage 1 cycle，不是實際執行 | cycle 1 到 4：T0 load、i2、i3、i4 依序進 Fetch，pipeline 填滿 → cycle 4：load 在 Memory cache miss → cycle 5：T0 i2、i3、i4 被 flush，PC 改成 T1，T1 i1 進 Fetch → cycle 6 到 9：T1 i1 走到 Memory 再寫回，Memory stage 在 cycle 5 到 7 沒有產出（3 個 cycle） |
| 47 | Fine-grained Multithreading：每個 Cycle 換 Thread | animated | 出現、標示 | 與第 44 張同一個時序表：Fetch 輪流用 T0 PC 與 T1 PC 抓指令（用到的塗色），標示 cache miss，只有 T0 i2 變灰，T1 i3 補進來，最後標示 Memory 空著的 1 個 cycle | 7 | 保留多步：每一步是 pipeline 的一個動作，與第 44 張逐步對照 | figure | Fetch 依序抓 T0 load、T1 i1、T0 i2、T1 i2，load 在 Memory stage cache miss，之後只從 T1 抓 | 示意：五個 stage 的 pipeline，每個 stage 1 cycle，不是實際執行 | cycle 1 到 4：T0 load、T1 i1、T0 i2、T1 i2 輪流進 Fetch → cycle 4：load 在 Memory cache miss → cycle 5：只丟掉 T0 i2，Fetch 抓 T1 i3，Memory 由 T1 i1 產出 → cycle 6：Memory 只空 1 個 cycle |
| 48 | SMT：同一個 Cycle 發出兩個 Thread 的指令 | animated | 出現、標示 | Issue slot 表（slot × cycle，IssueSlots），每組上面有 T0 PC 與 T1 PC 兩列，有指令發出的塗色：先出現 fine-grained 的兩列 slot，標示空著的 slot 並寫出 12 − 6 = 6，再出現 SMT 的兩列 slot，標示 cycle 2 到 4 空著的 slot，最後寫出 12 − 9 = 3 | 4 | 保留多步：先看 fine-grained 的結果與空著的 slot，再看 SMT 怎麼填滿，最後兩個算式對照，每一步是不同的內容 | figure |  |  |  |
| 49 | Coarse-grained 與 Fine-grained 的比較 | animated | 出現 | 逐列揭示兩邊的值，最後一列是同一個例子裡 Memory stage 空著的 cycle 數（3 與 1） | 4 | 保留多步：每一列是不同的比較面向（何時換 thread、pipeline 裡有幾個 thread、換的代價、硬體需求） | compare |  |  |  |
| 50 | Real-Time：重點是趕上 Deadline，不是速度 | animated | 出現 | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 51 | Rate-Monotonic | animated | 出現 | 先講定義；第一下出現 T1、T2、T3 的 period 與 execution 表格（priority 欄空著），第二下出現 period、execution、deadline 的意思，第三下填入 priority 並寫出 4 < 5 < 20 | 3 | 保留多步：先看資料、再懂欄位意思、最後依規則推出 priority，三步各是不同的內容 | definition |  |  |  |
| 52 | Rate-Monotonic 的排程 | animated | 出現、移動 | 逐段畫出 Gantt chart | 4 | 保留多步：機制的過程，一步一個動作 | figure | T1 (4, 1)、T2 (5, 2)、T3 (20, 5)，(period, execution) ms，rate-monotonic | 示意：投影片上的例題數字（slides/pages/sched/03-special.md），不是實際執行 | 一開始：0 ms 三個 task 釋放，T1 0 到 1、T2 1 到 3、T3 3 到 4 → T1 4 到 5、T2 5 到 7、T3 7 到 8（T3 累計 2 ms） → T1 8 到 9、T3 9 到 10（累計 3 ms） → T2 10 到 12、T1 12 到 13、T3 13 到 15（累計 5 ms，趕上 deadline 20 ms） → T2 15 到 16、T1 16 到 17、T2 17 到 18，18 到 20 ms 閒置 |
| 53 | Earliest-Deadline-First | animated | 出現 | 先講定義；第一下出現 T1、T2 的 period 與 execution 表格（deadline 欄空著），第二下出現 period、execution、deadline 的意思，第三下填入第一個 deadline 並說明誰的 priority 較高 | 3 | 保留多步：先看資料、再懂欄位意思、最後推出 deadline 與 priority，三步各是不同的內容 | definition |  |  |  |
| 54 | Earliest-Deadline-First 的排程 | animated | 出現、移動 | 逐段畫出 Gantt chart | 3 | 保留多步：機制的過程，一步一個動作 | figure | T1 (2, 0.9)、T2 (5, 2.3)，(period, execution) ms，EDF | 示意：投影片上的例題數字（slides/pages/sched/03-special.md），不是實際執行 | 一開始：T1 0 到 0.9、T2 0.9 到 2、T1 2 到 2.9 → 4 ms 時 T2 的 deadline 5 早於 T1 的 6，T2 2.9 到 4.1 做完第一個 job，T1 4.1 到 5 → 5 ms T2 第二個 job（deadline 10）5 到 6，T1 6 到 6.9，T2 6.9 到 8 → T1 8 到 8.9，T2 8.9 到 9.1 做完 2.3 ms，9.1 到 10 ms 閒置 |
| 55 | Q4．EDF 與 Rate-Monotonic 的主要差別是什麼？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 56 | Operating System Examples | animated | 出現、標示 | 各作業系統逐一說明 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |  |  |  |
| 57 | Linux Scheduler 的兩個 Priority 範圍 | animated | 出現 | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 58 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  |  | 0 |  | bento |  |  |  |
| 59 | Process Scheduling | static: 結尾頁，只有本份重點與下一份簡報 |  |  | 0 |  | end |  |  |  |

## 過程頁

- 第 9 張：P1 因 I/O 離開 running，P2 接手後用完 CPU 時間，P1 的 I/O 完成，P2 再次執行並結束。時機 1 與 4 的 CPU 空出來，必須選下一個，時機 2 與 3 由 scheduler 決定要不要換。編號與課本相同。這是模型，不放 terminal。
- 第 13 張：Timer Interrupt：P2 只做計算，timer 的 interrupt 讓 CPU 進入 kernel，timer handler 呼叫 scheduler，dispatcher 換成 P1；對照 P1 以 read() 的 trap 進入 kernel。
- 第 34 張：Round-Robin：Time Quantum 20 ms
