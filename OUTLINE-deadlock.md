# Deadlocks：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 做法 | 步數（clicks） | 多步驟分析 | 版型 |
| --- | --- | --- | --- | ---: | --- | --- |
| 1 | Deadlocks | static: 封面，只有標題與副標 |  | 0 |  | cover |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  | 0 |  | objectives |
| 3 | Deadlock Characterization | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 4 | Deadlock | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 5 | Resource Type | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 6 | Deadlock 的四個必要條件 | animated | 左側索引逐項前進，一次講一個項目 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 7 | 四個條件必須同時成立，才可能發生 Deadlock | static: 只有一句結論，四個條件已在上一張逐一出現 |  | 0 |  | statement |
| 8 | Resource-Allocation Graph | animated | 分組揭示表格的值，分組見「多步驟分析」 | 2 | 合併為 2 步：先講兩種節點，再講兩種邊，每列的畫法只有幾個字 | reference |
| 9 | 有 Cycle 且 Deadlock | animated | 先讓聽眾找 cycle，再由 accent 沿著 edge 依序畫過（appear） | 3 | 保留多步：一步說明一個 process 在等誰 | figure |
| 10 | 有 Cycle 但沒有 Deadlock | animated | 先讓聽眾找 cycle，再沿著 cycle 畫過，接著 P4 釋放、P3 取得 instance（appear） | 3 | 保留多步：找到 cycle、釋放、重新分配，順序就是重點 | figure |
| 11 | 從 Graph 判斷 Deadlock | animated | 先列出三種情況，讓聽眾判斷，再逐列揭曉結論 | 3 | 保留多步：每一步都是先讓聽眾判斷的問題 | reference |
| 12 | 處理 Deadlock 的方式 | animated | 四種方式逐一說明 | 4 | 保留多步：步驟有先後或因果，順序本身就是重點 | reference |
| 13 | Q1．Graph 有 cycle，且某些資源有多個 instance，結論為何？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 14 | Deadlock Prevention | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 15 | 逐一破壞四個條件 | animated | 逐列揭示表格的值 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | textbook |
| 16 | No Preemption | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 17 | Total Ordering | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 18 | 證明：遞增順序不會形成 Circular Wait | animated | 逐列揭示表格的值 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | textbook |
| 19 | Q2．規定 process 執行前一次要齊所有資源，破壞的是哪個條件？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 20 | Deadlock Avoidance | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 21 | 兩種 Avoidance 演算法 | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 22 | Resource-Allocation Graph Algorithm | animated | 逐步出現 | 4 | 保留多步：機制的過程，一步一個動作 | textbook |
| 23 | Safe State：12 台 Tape Drive | animated | 逐步出現 | 5 | 保留多步：機制的過程，一步一個動作 | textbook |
| 24 | Banker's Algorithm 的資料 | animated | 分組揭示表格的值，分組見「多步驟分析」 | 2 | 合併為 2 步：先列出題目給的三個資料，再出現由它們算出的 Need | reference |
| 25 | Safety Algorithm | animated | 左側索引逐項前進，一次講一個項目 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |
| 26 | 範例：Total A 10、B 5、C 7，Available (3, 3, 2) | animated | 分組揭示表格的值，分組見「多步驟分析」 | 2 | 合併為 2 步：Need 都是 Max 減 Allocation，第一列示範後其餘四列一起出現 | reference |
| 27 | 執行 Safety Algorithm | animated | 逐步出現 | 6 | 保留多步：機制的過程，一步一個動作 | textbook |
| 28 | Resource-Request Algorithm | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |
| 29 | Available (3, 3, 2) 時 P1 要求 (1, 0, 2) | animated | 逐列揭示表格的值 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | textbook |
| 30 | Q3．Available 為 (3, 3, 2) 時，P4 要求 (3, 3, 0)，能立即分配嗎？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 31 | Detection and Recovery | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 32 | Wait-for Graph | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 33 | Multiple Instances：以 Request 取代 Need 執行 Safety Algorithm | static: 只有一句結論與它的結果，沒有可以拆開的步驟 |  | 0 |  | statement |
| 34 | 範例：Total A 7、B 2、C 6，Available (0, 0, 0) | animated | 逐列揭示表格的值 | 5 | 保留多步：步驟有先後或因果，順序本身就是重點 | textbook |
| 35 | Available (0, 0, 0) 時 P2 再要求 (0, 0, 1) | animated | 分組揭示表格的值，分組見「多步驟分析」 | 2 | 合併為 2 步：第一列算出 Work，其餘四列的結論相同（都無法完成），一起出現 | textbook |
| 36 | Deadlock Recovery | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 37 | Q4．Detection algorithm 用哪個量取代 safety algorithm 的 Need？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 38 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  | 0 |  | bento |
| 39 | Deadlocks | static: 結尾頁，只有本份重點與下一份簡報 |  | 0 |  | end |

## 過程頁

- 第 9 張：P1 等 R1（P2 持有），P2 等 R3（P3 持有），P3 等 R2（P1、P2 持有）。沒有任何 process 可以先完成。
- 第 10 張：P4 完成並釋放 R2 的 instance，P3 的 request edge 變成 assignment edge，cycle 消失，P3 完成後 P1 也能繼續。
- 兩張圖都是課本的例子，edge 已用 deadlock detection 演算法檢查，結果在 NOTES。Graph 是 OS 內部的模型，不放 terminal。
