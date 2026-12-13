# Process Synchronization：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 做法 | 步數（clicks） | 多步驟分析 | 版型 |
| --- | --- | --- | --- | ---: | --- | --- |
| 1 | Process Synchronization | static: 封面，只有標題與副標 |  | 0 |  | cover |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  | 0 |  | objectives |
| 3 | Race Condition | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 4 | Shared Data | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 5 | 一行程式是多個指令 | animated | 程式碼逐段標示 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |
| 6 | Counter 初始為 5 的一種 Interleaving | animated | 逐步出現 | 6 | 保留多步：機制的過程，一步一個動作 | textbook |
| 7 | Race Condition | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 8 | Critical Section | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 9 | 程式的四個 Section | animated | 程式碼逐段標示 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | textbook |
| 10 | 解法必須滿足的三個 Requirement | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 11 | 判斷 Requirement 時找反例 | animated | 先列出三個 requirement，再逐列揭曉要找的反例 | 3 | 保留多步：每一步都是先讓聽眾判斷的問題 | reference |
| 12 | Q1．CS 沒有人在用，兩個想進入的 process 卻都在等，違反哪一項？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 13 | Software Solutions | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 14 | 以 turn 輪流進入 | animated | 程式碼逐段標示 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |
| 15 | 以 turn 輪流的分析 | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步都是先讓聽眾判斷的問題 | compare |
| 16 | Peterson's Solution | animated | 程式碼逐段標示 | 4 | 保留多步：機制的過程，一步一個動作 | textbook |
| 17 | Peterson's Solution 的證明 | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 18 | 對調前兩行：turn = j 先於 flag[i] = TRUE | animated | 逐列揭示表格的值 | 5 | 保留多步：機制的過程，一步一個動作 | textbook |
| 19 | Q2．Peterson 中 P0 等待時，P1 離開又立刻想再進入，結果為何？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 20 | Producer 與 Consumer 的 CS 範圍 | animated | 逐列揭示表格的值 | 3 | 保留多步：每一步都是先讓聽眾判斷的問題 | textbook |
| 21 | Bakery Algorithm | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 22 | Bakery Algorithm | animated | 程式碼逐段標示 | 4 | 保留多步：機制的過程，一步一個動作 | textbook |
| 23 | 少了 choosing 的問題 | animated | 逐列揭示表格的值 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |
| 24 | Bakery：P0 先到，P1 與 P2 同時到 | animated | 逐列揭示表格的值 | 6 | 保留多步：機制的過程，一步一個動作 | textbook |
| 25 | Q3．P2 與 P5 都拿到號碼 3，且沒有更小的號碼，誰先進入 CS？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 26 | Synchronization Tools | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 27 | Pthread Mutex | animated | 程式碼逐段標示 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |
| 28 | Condition Variable | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 29 | CV 的操作都在 Mutex 鎖住時進行 | animated | 逐列揭示表格的值 | 5 | 保留多步：機制的過程，一步一個動作 | textbook |
| 30 | Hardware Support | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |
| 31 | TestAndSet | animated | 程式碼逐段標示 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |
| 32 | Swap | animated | 程式碼逐段標示 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |
| 33 | Hardware 解法的分析 | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步都是先讓聽眾判斷的問題 | compare |
| 34 | Semaphore | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 35 | Spinlock 實作 | animated | 程式碼逐段標示 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |
| 36 | POSIX Semaphore | animated | 分組揭示表格的值，分組見「多步驟分析」 | 1 | 只有一步 | reference |
| 37 | 以 Semaphore 解 n 個 Process 的 CS | animated | 程式碼逐段標示 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |
| 38 | Non-busy Waiting 實作 | animated | 程式碼逐段標示 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |
| 39 | S.value 初始為 1，FIFO Queue | animated | 逐步出現 | 5 | 保留多步：機制的過程，一步一個動作 | textbook |
| 40 | 如何讓 wait 與 signal 成為 Atomic | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 41 | 以 Semaphore 控制執行順序 | animated | 程式碼逐段標示 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |
| 42 | Precedence Graph | animated | 依執行順序逐層畫出 statement，聽眾跟著看出哪些可以同時執行 | 4 | 保留多步：步驟有先後或因果，順序本身就是重點 | figure |
| 43 | Precedence Graph 的程式 | animated | 程式碼逐段標示 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |
| 44 | Deadlock 與 Starvation | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 45 | Q4．Non-busy waiting semaphore 的 S.value 為 −3，代表什麼？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 46 | Classical Problems and Monitors | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 47 | 測試同步機制的三個問題 | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 48 | First Readers-Writers | animated | 程式碼逐段標示 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |
| 49 | Semaphore 的正確性依賴程式設計者 | static: 只有一句結論與它的原因，沒有可以拆開的步驟 |  | 0 |  | statement |
| 50 | Monitor | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 51 | Condition | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 52 | 兩種 signal 的差異 | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 53 | Dining Philosophers 的 Monitor | animated | 程式碼逐段標示 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |
| 54 | P1 與 P2 是鄰居，先後呼叫 pickup | animated | 逐列揭示表格的值 | 4 | 保留多步：機制的過程，一步一個動作 | textbook |
| 55 | Java 的同步工具 | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 56 | Q5．沒有 process 在等待時呼叫 monitor 的 x.signal()，會怎樣？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 57 | Atomic Transaction | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 58 | Log-Based Recovery | animated | 左側索引逐項前進，一次講一個項目 | 1 | 只有一步 | focus |
| 59 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  | 0 |  | bento |
| 60 | Process Synchronization | static: 結尾頁，只有本份重點與下一份簡報 |  | 0 |  | end |
