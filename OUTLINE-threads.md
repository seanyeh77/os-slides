# Multithreaded Programming：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 做法 | 步數（clicks） | 多步驟分析 | 版型 |
| --- | --- | --- | --- | ---: | --- | --- |
| 1 | Multithreaded Programming | static: 封面，只有標題與副標 |  | 0 |  | cover |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  | 0 |  | objectives |
| 3 | Thread Introduction | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 4 | Thread 的組成 | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 5 | 為什麼需要 Thread | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 6 | Multithreading 的四個好處 | animated | 四個好處逐一說明 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 7 | 建立 Process 與 Thread 的時間 | animated | 分組揭示表格的值，分組見「多步驟分析」 | 1 | 只有一步 | reference |
| 8 | Thread 切換不必切換 Address Space | static: 只有一句結論與它的原因，沒有可以拆開的步驟 |  | 0 |  | statement |
| 9 | Multicore Programming 的挑戰 | animated | 五個挑戰逐一說明 | 5 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 10 | Concurrency 與 Parallelism | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 11 | Amdahl's Law | animated | 同一個程式在 1、2、4 個核心上的執行時間長條：平行部分從 1 核心的長條切開，移到各核心的列，循序部分長度不變，右側同時算出 T 與 speedup，最後出現一般式 | 3 | 保留多步：先 2 個核心，再 4 個核心，看出加倍不等於兩倍快，才歸納出公式 | figure |
| 12 | Speedup 的上限是 1/S | animated | Speedup 對核心數的曲線：先 S = 0 的直線，再畫 S = 0.25 的曲線與它的上限線，最後對照 S = 0.4 | 3 | 保留多步：先看曲線變平，再說明上限的來源，最後換 S 對照 | figure |
| 13 | Q1．程式的 60% 可以平行，用 4 個核心執行，speedup 最多幾倍？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 14 | Multithreading Models | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 15 | User-level 與 Kernel-level Thread | animated | 逐列揭示兩邊的值 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 16 | Kernel Thread | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 17 | Many-to-one Model | animated | 先畫三個 user thread 與一個 kernel thread，再畫對應 | 1 | 保留兩步：先看兩邊各有幾個 thread，再看對應方式 | figure |
| 18 | One-to-one Model | animated | 先畫三個 user thread 與三個 kernel thread，再畫對應 | 1 | 保留兩步：先看兩邊各有幾個 thread，再看對應方式 | figure |
| 19 | Many-to-many Model | animated | 先畫三個 user thread 與兩個 kernel thread，再畫對應 | 1 | 保留兩步：先看兩邊各有幾個 thread，再看對應方式 | figure |
| 20 | 三種 Model 的比較 | animated | 三種 model 逐個面向比較 | 5 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 21 | Q2．一個 thread 呼叫 blocking system call，整個 process 都停下，是哪一種 model？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 22 | Thread Libraries | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 23 | Pthreads | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 24 | pthread_create 的四個參數 | animated | 依參數順序逐一說明 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 25 | 建立 5 個 Thread | animated | 程式碼逐段標示 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |
| 26 | Join 與 Detach | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 27 | Join 所有 Thread 就是一個 Barrier | static: 只有一句結論，沒有可以拆開的步驟 |  | 0 |  | statement |
| 28 | Linux 不區分 Process 與 Thread | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 29 | Java 與 Windows 的 Thread | animated | Java 與 Windows 逐一說明 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 30 | Threading Issues | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 31 | 一個 Thread 呼叫 fork() | animated | 重點逐點出現 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |
| 32 | Thread Cancellation | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 33 | Signal 要送給哪個 Thread | animated | 一個實際執行的 process 有四個 thread，方框列出各自遮蔽的 signal；每個 signal 兩次點擊：先送到 thread 或 process pending，再由 kernel 依 mask 交給某個 thread 並執行對應的動作 | 8 | 保留多步：先看送到哪裡，再看 kernel 依 mask 的選擇，四個 signal 各對應課本的一種選項 | figure |
| 34 | Thread Pool | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 35 | Thread-Specific Data | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 36 | Scheduler Activation | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 37 | Q3．哪一種 cancellation 可能在 thread 更新共用資料到一半時把它終止？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 38 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  | 0 |  | bento |
| 39 | Multithreaded Programming | static: 結尾頁，只有本份重點與下一份簡報 |  | 0 |  | end |
