# Virtual Memory Management：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 做法 | 步數（clicks） | 多步驟分析 | 版型 |
| --- | --- | --- | --- | ---: | --- | --- |
| 1 | Virtual Memory Management | static: 封面，只有標題與副標 |  | 0 |  | cover |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  | 0 |  | objectives |
| 3 | Demand Paging | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 4 | Virtual Memory | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 5 | Demand Paging | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 6 | Swapper 與 Pager | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 7 | 處理 Page Fault 的步驟 | animated | 跟著 load 依序讀取三個位址的一次執行：terminal 輸入指令後進入硬體與 OS，一次一個結構，每一步的結果移到上方成為下一步的輸入，最後 terminal 顯示 page fault 次數與不合法參照的 Segmentation fault | 10 | 保留多步：每一步查詢或修改的結構不同，順序就是重點，最後兩步是不合法參照的對照，不會讀取磁碟 | figure |
| 8 | Effective Access Time | animated | 重點逐點出現 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | textbook |
| 9 | 效能下降 10% 以內，每 399,990 次存取只能有 1 次 Page Fault | static: 只有一句結論與它的計算，沒有可以拆開的步驟 |  | 0 |  | statement |
| 10 | Q1．Page fault 處理完之後，process 從哪裡繼續執行？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 11 | Process Creation | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 12 | Copy-on-Write | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 13 | Memory-Mapped File | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 14 | Memory-Mapped File 的好處與疑慮 | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 15 | Page Replacement | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 16 | Page Replacement 的步驟 | animated | 左側索引逐項前進，一次講一個項目 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |
| 17 | Dirty Bit | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 18 | 三種 Replacement 演算法 | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 19 | 不同 Frame 數的 Page Fault 次數 | animated | 分組揭示表格的值，分組見「多步驟分析」 | 2 | 合併為 2 步：先出現有 Belady's anomaly 的 FIFO，再一起出現作為比較的 Optimal 與 LRU | reference |
| 20 | FIFO 的 Frame 從 3 個增加到 4 個，Page Fault 反而從 9 次變成 10 次 | static: 只有一句結論，數字已在上一張逐列算出，這裡完整重述 |  | 0 |  | statement |
| 21 | Stack Algorithm | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 22 | LRU 的兩種實作 | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 23 | LRU 的近似做法 | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 24 | Reference Bit | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 25 | Counting Algorithms | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 26 | Q2．哪一種演算法可能發生 Belady's anomaly？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 27 | Allocation of Frames 與 Thrashing | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 28 | Minimum Frames | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 29 | Frame 的分配方式 | animated | 三種分配方式逐一說明並舉例 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 30 | Local 與 Global Allocation | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 31 | Thrashing | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 32 | Thrashing 的惡性循環 | animated | 左側索引逐項前進，一次講一個項目 | 5 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |
| 33 | Working Set | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 34 | 用 Working Set 防止 Thrashing | animated | 先看情況，再揭曉意義與作業系統的處理 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 35 | 兩種防止 Thrashing 的方法 | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 36 | Q3．WSS 為 20、30、40 個 page，記憶體只有 80 個 frame，該怎麼做？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 37 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  | 0 |  | bento |
| 38 | Virtual Memory Management | static: 結尾頁，只有本份重點與下一份簡報 |  | 0 |  | end |

## 過程頁

### 第 7 張　處理 Page Fault 的步驟

- 跟著的例子：load 讀取 data.txt 的 page 2，page 一開始只在磁碟上，再讀取一次，最後讀取範圍外的位址
- 哪次執行：2026-12-14，Debian 13（Linux 6.12.63），uid 1000，ext4，指令 `./load data.txt 0x10002010 0x10002010 0x10005010`
- 什麼變成什麼：load 0x10002010 → page fault → data.txt 的 page 2 → frame f → frame f 存放 page 2 → page table entry 為 valid → 重新執行 load，讀到 C。第三個位址：page fault → 不合法的參照
- 檢查與失敗：位址不在任何範圍內或 access 不允許時終止 process，兩種都實際得到 Segmentation fault。沒有空的 frame 時先做 page replacement，這一點只寫在 caption
