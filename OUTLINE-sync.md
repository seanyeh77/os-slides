# Process Synchronization：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。「變化」欄用出現、標示、移動、成長、數值、輸入六個詞寫按一下時畫面怎麼變（static 留空），最後三欄「過程：跟著的例子」「過程：資料來源（哪次執行）」「過程：每一步什麼變成什麼」寫過程頁跟著的例子、資料出處與每一步的前後變化。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 變化（出現／標示／移動／成長／數值／輸入） | 做法 | 步數（clicks） | 多步驟分析 | 版型 | 過程：跟著的例子 | 過程：資料來源（哪次執行） | 過程：每一步什麼變成什麼 |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1 | Process Synchronization | static: 封面，只有標題與副標 |  |  | 0 |  | cover |  |  |  |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  |  | 0 |  | objectives |  |  |  |
| 3 | Race Condition | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 4 | Shared Data | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 5 | 一行程式是多個指令 | animated | 標示 | 程式碼逐段標示 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 6 | Counter 初始為 5 的一種 Interleaving | animated | 標示、移動、數值 | 逐步出現 | 6 | 保留多步：機制的過程，一步一個動作 | textbook | counter 初始 5，producer 做 counter++、consumer 做 counter--，順序 P1 P2 C1 C2 P3 C3 | 示意：Motion Canvas scene race（motion/src/scenes/race.tsx）的例子，不是實際執行 | counter 5 → P1：ax 5 → P2：ax 6，context switch → C1：counter 仍是 5，bx 5 → C2：bx 4 → P3：ax 的 6 寫回，counter 6 → C3：bx 的 4 寫回，counter 4（正確應為 5） |
| 7 | Race Condition | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 8 | Critical Section | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 9 | 程式的四個 Section | animated | 標示 | 程式碼逐段標示 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | textbook |  |  |  |
| 10 | 解法必須滿足的三個 Requirement | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |  |  |  |
| 11 | 判斷 Requirement 時找反例 | animated | 出現、標示 | 先列出三個 requirement，再逐列揭曉要找的反例 | 3 | 保留多步：每一步都是先讓聽眾判斷的問題 | reference |  |  |  |
| 12 | Q1．CS 沒有人在用，兩個想進入的 process 卻都在等，違反哪一項？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 13 | Software Solutions | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 14 | P0 與 P1 依 turn 輪流進入 CS | animated | 移動、數值 | Motion Canvas 動畫，在程式碼之前先走一遍演算法 | 4 | 保留多步：機制的過程，一步一個動作 | textbook | P0 與 P1，turn 初始 0，P1 先到 | 示意：Motion Canvas scene turn（motion/src/scenes/turn.tsx）的例子，不是實際執行 | turn 0 → P1 等待 → P0 進入 CS → P0 離開：turn 1，P1 進入 → P1 離開：turn 0 |
| 15 | 以 turn 輪流進入 | animated | 標示 | 程式碼逐段標示 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 16 | 以 turn 輪流的分析 | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步都是先讓聽眾判斷的問題 | compare |  |  |  |
| 17 | Peterson：P0 與 P1 同時想進入 | animated | 移動、數值 | Motion Canvas 動畫，在程式碼之前先走一遍演算法 | 6 | 保留多步：機制的過程，一步一個動作 | textbook | P0 與 P1 同時想進入，turn 初始 0 | 示意：Motion Canvas scene peterson（motion/src/scenes/peterson.tsx）的例子，不是實際執行 | flag [F, F] → P0：flag[0] TRUE → P1：flag[1] TRUE → P0：turn 1 → P1：turn 0 → P0 進入 CS，P1 等待 → P0 離開：flag[0] FALSE，P1 進入 |
| 18 | Peterson's Solution | animated | 標示 | 程式碼逐段標示 | 4 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 19 | Peterson's Solution 的證明 | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |  |  |  |
| 20 | 對調前兩行：turn = j 先於 flag[i] = TRUE | animated | 出現、標示 | 表格上方是等待條件的那一行程式，逐列揭示表格的值 | 5 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 21 | Q2．Peterson 中 P0 等待時，P1 離開又立刻想再進入，結果為何？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 22 | Producer 與 Consumer 的 CS 範圍 | animated | 出現、標示 | 上方是 producer 與 consumer 的程式，下方表格先列出三種 CS 範圍；每次點擊在程式上標示一種範圍並揭示它的結果 | 3 | 保留多步：每一步都是先讓聽眾判斷的問題 | textbook |  |  |  |
| 23 | Bakery Algorithm | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 24 | Bakery：P0 先到，P1 與 P2 同時到 | animated | 移動、數值 | Motion Canvas 動畫，在程式碼之前先走一遍演算法 | 6 | 保留多步：機制的過程，一步一個動作 | textbook | P0 先到，P1 與 P2 同時到 | 示意：Motion Canvas scene bakery（motion/src/scenes/bakery.tsx）的例子，不是實際執行 | num [0, 0, 0] → P0 拿到 1 → P1、P2 的 choosing 為 T → num [1, 2, 2] → P0 進入 CS → P0 離開：num[0] 0，P1 進入 → P1 離開：num[1] 0，P2 進入 |
| 25 | Bakery Algorithm | animated | 標示 | 程式碼逐段標示 | 4 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 26 | 少了 choosing 的問題 | animated | 出現、標示 | 表格上方是等待條件的那一行程式，逐列揭示表格的值 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 27 | Q3．P2 與 P5 都拿到號碼 3，且沒有更小的號碼，誰先進入 CS？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 28 | Synchronization Tools | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 29 | Pthread Mutex | animated | 標示 | 程式碼逐段標示 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 30 | Condition Variable | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 31 | CV 的操作都在 Mutex 鎖住時進行 | animated | 移動、數值 | Motion Canvas 動畫，在程式碼之前先走一遍演算法 | 6 | 保留多步：機制的過程，一步一個動作 | textbook | x 初始 1，T1 等 x 為 0，T2 把 x 減 1 | 示意：Motion Canvas scene condVar（motion/src/scenes/condVar.tsx）的例子，不是實際執行 | mutex free → T1 取得 mutex，x 是 1 → T1 wait：mutex free，T1 asleep → T2 取得 mutex，x 0 → T2 signal：T1 awake → T2 unlock，T1 重新取得 mutex → T1 行動並 unlock |
| 32 | 以 CV 等待 x 等於 0 | animated | 標示 | 程式碼逐段標示 | 4 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 33 | Hardware Support | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |  |  |  |
| 34 | TestAndSet：P0 先拿到 lock | animated | 出現、移動、數值 | Motion Canvas 動畫，在程式碼之前先走一遍演算法 | 4 | 保留多步：機制的過程，一步一個動作 | textbook | P0 與 P1，lock 初始 FALSE | 示意：Motion Canvas scene testAndSet（motion/src/scenes/testAndSet.tsx）的例子，不是實際執行 | lock FALSE → P0 取回 FALSE，lock TRUE，進入 CS → P1 取回 TRUE，重試 → P0 離開：lock FALSE → P1 取回 FALSE，lock TRUE，進入 CS |
| 35 | TestAndSet | animated | 標示 | 程式碼逐段標示 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 36 | Swap：P0 先拿到 lock | animated | 移動、數值 | Motion Canvas 動畫，在程式碼之前先走一遍演算法 | 4 | 保留多步：機制的過程，一步一個動作 | textbook | P0 與 P1，lock 初始 FALSE，key 都是 TRUE | 示意：Motion Canvas scene swapLock（motion/src/scenes/swapLock.tsx）的例子，不是實際執行 | lock FALSE → P0 交換：key FALSE，lock TRUE，進入 CS → P1 交換：key 仍 TRUE → P0 離開：lock FALSE → P1 交換：key FALSE，lock TRUE，進入 CS |
| 37 | Swap | animated | 標示 | 程式碼逐段標示 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 38 | Hardware 解法的分析 | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步都是先讓聽眾判斷的問題 | compare |  |  |  |
| 39 | Semaphore | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 40 | Spinlock：S 初始為 2，三個 Process | animated | 移動、數值 | Motion Canvas 動畫，在程式碼之前先走一遍演算法 | 5 | 保留多步：機制的過程，一步一個動作 | textbook | S 初始 2，P0、P1、P2 依序 wait | 示意：Motion Canvas scene spinlock（motion/src/scenes/spinlock.tsx）的例子，不是實際執行 | S 2 → P0 wait：S 1 → P1 wait：S 0 → P2 wait：空轉 → P0 signal：S 1 → P2 通過：S 0 |
| 41 | Spinlock 實作 | animated | 標示 | 程式碼逐段標示 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 42 | POSIX Semaphore | animated | 出現 | 分組揭示表格的值，分組見「多步驟分析」 | 1 | 只有一步 | reference |  |  |  |
| 43 | 以 Semaphore 解 n 個 Process 的 CS | animated | 標示 | 程式碼逐段標示 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 44 | S.value 初始為 1，FIFO Queue | animated | 移動、數值 | 逐步出現 | 5 | 保留多步：機制的過程，一步一個動作 | textbook | S.value 初始 1、S.L 為 FIFO：P0、P1、P2 依序 wait，再由 P0、P1 signal | 示意：Motion Canvas scene semaphore（motion/src/scenes/semaphore.tsx）的例子，不是實際執行 | value 1 → P0 wait：value 0，P0 進入 CS → P1 wait：value -1，P1 進入 S.L → P2 wait：value -2，P2 排在 P1 後 → P0 signal：value -1，叫醒 P1 進入 CS → P1 signal：value 0，叫醒 P2 |
| 45 | Busy 與 Non-busy Waiting 的實作 | animated | 標示 | 兩種實作並排，每次點擊同時標示兩邊的 wait 或 signal | 2 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 46 | 如何讓 wait 與 signal 成為 Atomic | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |  |  |  |
| 47 | sync 初始為 0，P2 先執行 | animated | 移動、數值 | Motion Canvas 動畫，在程式碼之前先走一遍演算法 | 4 | 保留多步：機制的過程，一步一個動作 | textbook | S2 要在 S1 之後執行，P2 先執行 | 示意：Motion Canvas scene semOrder（motion/src/scenes/semOrder.tsx）的例子，不是實際執行 | sync 0 → P2 等待 → P1 執行 S1 → P1 signal：sync 1 → P2 通過：sync 0，執行 S2 |
| 48 | 以 Semaphore 控制執行順序 | animated | 標示 | 程式碼逐段標示 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 49 | Precedence Graph 與對應的程式 | animated | 標示 | 圖與程式並排，整張圖先以 muted 畫出；每次點擊標示圖的一列與它的入邊，程式標示同時移到對應的行 | 4 | 保留多步：步驟有先後或因果，順序本身就是重點 | figure |  |  |  |
| 50 | Deadlock 與 Starvation | animated | 出現 | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 51 | Q4．Non-busy waiting semaphore 的 S.value 為 −3，代表什麼？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 52 | Classical Problems and Monitors | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 53 | 測試同步機制的三個問題 | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |  |  |  |
| 54 | First Readers-Writers：R1 先讀，W 與 R2 後到 | animated | 移動、數值 | Motion Canvas 動畫，在程式碼之前先走一遍演算法 | 5 | 保留多步：機制的過程，一步一個動作 | textbook | R1 先讀，W 要寫，R2 最後到 | 示意：Motion Canvas scene readersWriters（motion/src/scenes/readersWriters.tsx）的例子，不是實際執行 | readcount 0、wrt 1 → R1：readcount 1，wrt 0 → W 等待 → R2：readcount 2 → R1 離開：readcount 1 → R2 離開：readcount 0，wrt 1，W 取得：wrt 0 |
| 55 | First Readers-Writers | animated | 標示 | 程式碼逐段標示 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 56 | Semaphore 的正確性依賴程式設計者 | static: 只有一句結論與它的原因，沒有可以拆開的步驟 |  |  | 0 |  | statement |  |  |  |
| 57 | Monitor | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 58 | Condition | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 59 | 兩種 signal 的差異 | animated | 出現 | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 60 | P1 與 P2 是鄰居，先後呼叫 pickup | animated | 移動、標示 | Motion Canvas 動畫，在程式碼之前先走一遍演算法 | 5 | 保留多步：機制的過程，一步一個動作 | textbook | P1 與 P2 相鄰，先後呼叫 pickup | 示意：Motion Canvas scene dining（motion/src/scenes/dining.tsx）的例子，不是實際執行 | 全部 thinking → P1 eating，拿起兩支筷子 → P2 hungry 並 wait → P1 thinking，放回筷子 → P2 eating → P2 thinking |
| 61 | Dining Philosophers 的 Monitor | animated | 標示 | 程式碼逐段標示 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 62 | Java 的同步工具 | animated | 出現 | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 63 | Q5．沒有 process 在等待時呼叫 monitor 的 x.signal()，會怎樣？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 64 | Atomic Transaction | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 65 | Log-Based Recovery | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 1 | 只有一步 | focus |  |  |  |
| 66 | 故障後依 Log 決定 Undo 或 Redo | animated | 出現、標示 | 上方是 log，下方逐列揭曉每個 transaction 的動作，log 同時標示它的記錄 | 2 | 保留多步：每一步都是先讓聽眾判斷的問題 | textbook |  |  |  |
| 67 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  |  | 0 |  | bento |  |  |  |
| 68 | Process Synchronization | static: 結尾頁，只有本份重點與下一份簡報 |  |  | 0 |  | end |  |  |  |

## 主題與任務

先寫任務再分頁：每個主題先寫「聽眾看完能做到什麼」，再列出做這件事必須同時看到的內容。必須同時看到的內容放在同一頁，放不下才拆。完成後由沒看過這份簡報的讀者只看投影片截圖實際做一次，做不到或需要翻頁的地方就是要改的地方。

| 主題 | 投影片 | 聽眾看完能做到什麼 | 必須同時看到什麼 |
| --- | --- | --- | --- |
| Race condition | 3–7 | 說明 `counter++` 與 `counter--` 同時執行為什麼會得到 4，並指出另一種錯誤結果怎麼產生 | 每條機器指令、兩個 register 與 counter 的值 |
| Critical section | 8–12 | 拿到一個解法時，逐項判斷它違反哪一個 requirement | 三個 requirement 與各自要找的反例 |
| 以 turn 輪流 | 14–16 | 寫出 Pi 的 entry 與 exit section，並舉出它不滿足 Progress 的情況 | turn 的值、兩個 process 的位置 |
| Peterson's solution | 17–21 | 寫出 Pi 的程式，並說明前兩行對調後為什麼兩者會同時進入 | flag、turn 與兩個 process 的位置 |
| Producer 與 Consumer 的 CS | 22 | 決定 CS 要包住哪幾行，並說明包太多的後果 | 兩段程式與三種範圍 |
| Bakery algorithm | 23–27 | 給定每個 process 的號碼，排出進入 CS 的順序，並說明 choosing 的用途 | choosing、num 與比較規則 |
| Condition variable | 29–32 | 寫出「等待某個條件成立」的程式，等待的一方與改變條件的一方都要寫 | 條件變數、mutex、兩個 thread 的程式 |
| TestAndSet 與 Swap | 33–38 | 用這兩個指令各寫出一個 lock，並說明為什麼不滿足 Bounded Waiting | 指令的作用與使用它的迴圈 |
| Semaphore | 39–46 | 寫出 busy waiting 與 non-busy waiting 兩種 wait 和 signal，並由 value 算出等待的 process 數 | value、waiting list 與程式的判斷式 |
| 以 Semaphore 控制順序 | 47–49 | 給一張新的 precedence graph，寫出每個 process 的 wait 與 signal | 圖、邊的名稱與對應的程式 |
| Deadlock 與 Starvation | 50–51 | 判斷一個情況是 deadlock 還是 starvation | 兩者的定義與例子 |
| First Readers-Writers | 53–55 | 寫出 reader 與 writer 的程式，並說明 writer 為什麼可能 starvation | readcount、wrt 與程式 |
| Monitor | 56–63 | 說明 dining philosophers 的 monitor 為什麼不會 deadlock，並比較 monitor 與 semaphore 的 signal | state、self 與三個 procedure |
| Atomic transaction | 64–66 | 故障後看一段 log，判斷每個 transaction 要 undo 還是 redo | log 記錄的內容、checkpoint 的位置 |

## 過程頁

- 第 6 張：Counter 初始為 5 的一種 Interleaving（Motion Canvas 動畫，表格規則抓不到）
- 第 14 張：P0 與 P1 依 turn 輪流進入 CS（Motion Canvas 動畫，表格規則抓不到）
- 第 17 張：Peterson：P0 與 P1 同時想進入（Motion Canvas 動畫，表格規則抓不到）
- 第 24 張：Bakery：P0 先到，P1 與 P2 同時到（Motion Canvas 動畫，表格規則抓不到）
- 第 31 張：CV 的操作都在 Mutex 鎖住時進行（Motion Canvas 動畫，表格規則抓不到）
- 第 34 張：TestAndSet：P0 先拿到 lock（Motion Canvas 動畫，表格規則抓不到）
- 第 36 張：Swap：P0 先拿到 lock（Motion Canvas 動畫，表格規則抓不到）
- 第 40 張：Spinlock：S 初始為 2，三個 Process（Motion Canvas 動畫，表格規則抓不到）
- 第 44 張：S.value 初始為 1，FIFO Queue（Motion Canvas 動畫，表格規則抓不到）
- 第 47 張：sync 初始為 0，P2 先執行（Motion Canvas 動畫，表格規則抓不到）
- 第 54 張：First Readers-Writers：R1 先讀，W 與 R2 後到（Motion Canvas 動畫，表格規則抓不到）
- 第 60 張：P1 與 P2 是鄰居，先後呼叫 pickup（Motion Canvas 動畫，表格規則抓不到）
