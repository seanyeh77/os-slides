# Process Scheduling：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 做法 | 步數（clicks） | 多步驟分析 | 版型 |
| --- | --- | --- | --- | ---: | --- | --- |
| 1 | Process Scheduling | static: 封面，只有標題與副標 |  | 0 |  | cover |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  | 0 |  | objectives |
| 3 | Basic Concepts | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 4 | Process 等待時，把 CPU 交給另一個 process | static: 章節開頭的一句主旨，沒有可以拆開的步驟 |  | 0 |  | statement |
| 5 | CPU Burst | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 6 | CPU-I/O Burst Cycle | animated | 逐段畫出 Gantt chart | 3 | 保留多步：機制的過程，一步一個動作 | figure |
| 7 | 兩種 Process | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 8 | CPU Scheduler | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 9 | Scheduling 的四個時機 | animated | 分步圖：畫出轉換的箭頭，標記由原本的 state 移到新的 state（appear、move） | 4 | 保留多步：四個時機各一步 | figure |
| 10 | Non-preemptive 與 Preemptive | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 11 | Preemptive Scheduling 的問題 | animated | 左側索引逐項前進，一次講一個項目 | 1 | 只有一步 | focus |
| 12 | Dispatcher | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 13 | Scheduling Criteria | animated | 五個指標逐一說明定義與目標 | 5 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 14 | 三種時間的計算方式 | animated | 逐列揭示表格的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | textbook |
| 15 | Q1．哪一個時機只有 preemptive scheduler 才會換 process？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 16 | Scheduling Algorithms | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 17 | Gantt Chart | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 18 | FCFS | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 19 | 畫 Gantt Chart 的步驟 | animated | 左側索引逐項前進，一次講一個項目 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |
| 20 | 範例：FCFS，到達時間不同 | animated | 逐段畫出 Gantt chart | 3 | 保留多步：機制的過程，一步一個動作 | figure |
| 21 | FCFS：到達順序 P1、P2、P3 | animated | 逐段畫出 Gantt chart | 3 | 保留多步：機制的過程，一步一個動作 | figure |
| 22 | FCFS：到達順序 P2、P3、P1 | animated | 逐段畫出 Gantt chart | 3 | 保留多步：機制的過程，一步一個動作 | figure |
| 23 | Convoy effect：短的 process 排在長的後面 | static: 只有一句結論，數字已在前面的例子算出，這裡完整重述 |  | 0 |  | statement |
| 24 | SJF | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 25 | 範例資料 | static: 範例資料：後面的 SJF 例子都要同時用到四個 process 的到達與執行時間，一開始就要全部看到 |  | 0 |  | reference |
| 26 | Non-preemptive SJF | animated | 逐段畫出 Gantt chart | 4 | 保留多步：機制的過程，一步一個動作 | figure |
| 27 | Non-preemptive SJF 的 Waiting Time | animated | 分組揭示表格的值，分組見「多步驟分析」 | 2 | 合併為 2 步：四列都是同一個公式代入不同數字，第一列示範後其餘三列一起出現 | textbook |
| 28 | Preemptive SJF | animated | 逐段畫出 Gantt chart | 6 | 保留多步：機制的過程，一步一個動作 | figure |
| 29 | Preemptive SJF 的 Waiting Time | animated | 分組揭示表格的值，分組見「多步驟分析」 | 2 | 合併為 2 步：四列都是同一個公式代入不同數字，第一列示範後其餘三列一起出現 | textbook |
| 30 | Q2．Preemptive SJF 只在哪些時間點重新選擇 process？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 31 | 預測下一個 CPU Burst | animated | 逐列揭示表格的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | textbook |
| 32 | Exponential Average：α = 1/2、τ<sub>0</sub> = 10 ms | animated | 分組揭示表格的值，分組見「多步驟分析」 | 3 | 合併為 3 步：初始值與第一次計算各一步，其餘五列是同一個公式的重複，一起出現 | textbook |
| 33 | Priority Scheduling | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 34 | Round-Robin | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 35 | Round-Robin：Time Quantum 20 ms | animated | 逐步出現 | 4 | 保留多步：機制的過程，一步一個動作 | textbook |
| 36 | Time Quantum 的大小 | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 37 | Multilevel Queue | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 38 | Multilevel Feedback Queue | animated | 逐列揭示表格的值 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | textbook |
| 39 | 定義 Multilevel Feedback Queue 的參數 | animated | 分組揭示表格的值，分組見「多步驟分析」 | 1 | 只有一步 | reference |
| 40 | Evaluation Methods | animated | 四種方法逐一說明做法與特性 | 4 | 保留多步：步驟有先後或因果，順序本身就是重點 | reference |
| 41 | Q3．RR 的 time quantum 設得非常大時，行為等同哪個演算法？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 42 | Special Scheduling Issues | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 43 | Multi-Processor Scheduling | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 44 | Multi-Processor 的考量 | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 45 | Memory Stall | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 46 | 以 Hardware Thread 填補 Memory Stall | animated | 分步圖，每一步加入或標示一個元素 | 1 | 只有一步 | figure |
| 47 | Multithread 一個 Core 的兩種方式 | animated | 分步圖，每一步加入或標示一個元素 | 1 | 只有一步 | figure |
| 48 | Real-Time：重點是趕上 Deadline，不是速度 | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 49 | Rate-Monotonic | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 50 | Rate-Monotonic 的排程 | animated | 逐段畫出 Gantt chart | 4 | 保留多步：機制的過程，一步一個動作 | figure |
| 51 | Earliest-Deadline-First | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 52 | Earliest-Deadline-First 的排程 | animated | 逐段畫出 Gantt chart | 3 | 保留多步：機制的過程，一步一個動作 | figure |
| 53 | Q4．EDF 與 Rate-Monotonic 的主要差別是什麼？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 54 | Operating System Examples | animated | 各作業系統逐一說明 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 55 | Linux Scheduler 的兩個 Priority 範圍 | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 56 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  | 0 |  | bento |
| 57 | Process Scheduling | static: 結尾頁，只有本份重點與下一份簡報 |  | 0 |  | end |

## 過程頁

- 第 9 張：P1 因 I/O 離開 running，P2 接手後用完 CPU 時間，P1 的 I/O 完成，P2 再次執行並結束。時機 1 與 4 的 CPU 空出來，必須選下一個，時機 2 與 3 由 scheduler 決定要不要換。編號與課本相同。這是模型，不放 terminal。
