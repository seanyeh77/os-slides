# Deadlocks：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。「變化」欄寫按一下時畫面怎麼變，從出現、標示、移動、成長、數值、輸入選一個或幾個，static 的列留空；最後三欄「過程：跟著的例子」「過程：資料來源（哪次執行）」「過程：每一步什麼變成什麼」只給過程頁填。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 變化（出現／標示／移動／成長／數值／輸入） | 做法 | 步數（clicks） | 多步驟分析 | 版型 | 過程：跟著的例子 | 過程：資料來源（哪次執行） | 過程：每一步什麼變成什麼 |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1 | Deadlocks | static: 封面，只有標題與副標 |  |  | 0 |  | cover |  |  |  |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  |  | 0 |  | objectives |  |  |  |
| 3 | Deadlock Characterization | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 4 | Deadlock | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 5 | Resource Type | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 6 | Deadlock 的四個必要條件 | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | focus |  |  |  |
| 7 | 四個條件必須同時成立，才可能發生 Deadlock | static: 只有一句結論，四個條件已在上一張逐一出現 |  |  | 0 |  | statement |  |  |  |
| 8 | Resource-Allocation Graph | animated | 出現、標示 | 分組揭示表格的值，分組見「多步驟分析」 | 2 | 合併為 2 步：先講兩種節點，再講兩種邊，每列的畫法只有幾個字 | reference |  |  |  |
| 9 | 有 Cycle 且 Deadlock | animated | 成長、標示 | 先讓聽眾找 cycle，再由 accent 沿著 edge 依序畫過（appear） | 3 | 保留多步：一步說明一個 process 在等誰 | figure | 課本的 resource-allocation graph：P1、P2、P3，R1 與 R3 各 1 個 instance，R2 有 2 個 instance（省略沒有 edge 的 R4） | 課本例題（Silberschatz），不是實際執行；NOTES 記載以 deadlock detection 演算法檢查過這些 edge，沒有 process 能完成 | 整張圖，先找 cycle → P1 的 request edge 到 R1，R1 在 P2 手上 → P2 的 request edge 到 R3，R3 在 P3 手上 → P3 的 request edge 到 R2，兩個 instance 在 P1 與 P2 手上 → cycle 閉合，P1、P2、P3 都在等待：deadlock |
| 10 | 有 Cycle 但沒有 Deadlock | animated | 成長、標示 | 先讓聽眾找 cycle，再沿著 cycle 畫過，接著 P4 釋放、P3 取得 instance（appear） | 3 | 保留多步：找到 cycle、釋放、重新分配，順序就是重點 | figure | 課本的 resource-allocation graph：R1、R2 各 2 個 instance，P1 等 R1、P3 等 R2，P2 與 P4 不等待 | 課本例題（Silberschatz），不是實際執行；NOTES 記載以 deadlock detection 演算法檢查，P4、P3、P2、P1 依序可以完成 | 整張圖，先找 cycle → 畫出 cycle P1、R1、P3、R2、P1 → P4 做完，釋放 R2 的一個 instance，P4 淡出 → 這個 instance 分給 P3，request edge 變成 assignment edge，cycle 消失，P3 做完釋放 R1，P1 可以繼續 |
| 11 | 從 Graph 判斷 Deadlock | animated | 出現、標示 | 先列出三種情況，讓聽眾判斷，再逐列揭曉結論 | 3 | 保留多步：每一步都是先讓聽眾判斷的問題 | reference |  |  |  |
| 12 | 處理 Deadlock 的方式 | animated | 出現、標示 | 四種方式逐一說明 | 4 | 保留多步：步驟有先後或因果，順序本身就是重點 | reference |  |  |  |
| 13 | Q1．Graph 有 cycle，且某些資源有多個 instance，結論為何？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 14 | 小結：Deadlock 的條件與判斷 | animated | 出現 | 逐列揭示，一列一個比較項目 | 4 | 保留多步：每一列是不同的概念，先講共同點再講差別 | compare |  |  |  |
| 15 | Deadlock Prevention | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 16 | 逐一破壞四個條件 | animated | 出現、標示 | 逐列揭示表格的值 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | textbook |  |  |  |
| 17 | No Preemption | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 18 | Total Ordering | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 19 | 證明：遞增順序不會形成 Circular Wait | animated | 出現、標示 | 逐列揭示表格的值 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | textbook |  |  |  |
| 20 | Q2．規定 process 執行前一次要齊所有資源，破壞的是哪個條件？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 21 | 小結：四種 Prevention 的異同 | animated | 出現 | 逐列揭示，一列一個比較項目 | 3 | 保留多步：每一列是不同的概念，先講共同點再講差別 | reference |  |  |  |
| 22 | Deadlock Avoidance | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 23 | 兩種 Avoidance 演算法 | animated | 出現 | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 24 | Resource-Allocation Graph Algorithm | animated | 成長、標示、數值 | 逐步出現 | 4 | 保留多步：機制的過程，一步一個動作 | textbook | P1 與 P2 都對 R1、R2 宣告 claim edge，每種資源 1 個 instance：P1 要求 R1，P2 要求 R1，P2 要求 R2 | 課本例題（Silberschatz 的 resource-allocation graph algorithm），不是實際執行 | 四條 claim edge → P1 要求 R1：claim edge 變 request edge，再變 assignment edge，沒有 cycle，分配 → P2 要求 R1：claim edge 變 request edge，R1 在 P1 手上，P2 等待 → P2 要求 R2：request edge 試著變 assignment edge，連同 claim edge 形成 cycle P1、R2、P2、R1、P1，拒絕 → P2 的 edge 回到 request edge，R2 保持空閒，P2 繼續等待 |
| 25 | Safe State：12 台 Tape Drive | animated | 移動、數值、標示、出現 | 逐步出現 | 5 | 保留多步：機制的過程，一步一個動作 | textbook | 12 台 tape drive：Max P0 10、P1 4、P2 9，持有 5、2、2，空閒 3；反例先多給 P2 1 台 | 課本例題（Silberschatz），不是實際執行 | 空閒 3 → P1 拿 2 台後完成，歸還 4 台 → 空閒 5 → P0 拿 5 台後完成，歸還 10 台 → 空閒 10 → P2 拿 7 台後完成 → 空閒 12，safe sequence P1、P0、P2 → 反例：持有 5、2、3，空閒 2 → P1 完成後空閒 4，P0 需 5、P2 需 6，都不夠：unsafe |
| 26 | Banker's Algorithm 的資料 | animated | 出現、標示 | 分組揭示表格的值，分組見「多步驟分析」 | 2 | 合併為 2 步：先列出題目給的三個資料，再出現由它們算出的 Need | reference |  |  |  |
| 27 | Safety Algorithm | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |  |  |  |
| 28 | 範例：Total A 10、B 5、C 7，Available (3, 3, 2) | animated | 出現、標示 | 分組揭示表格的值，分組見「多步驟分析」 | 2 | 合併為 2 步：Need 都是 Max 減 Allocation，第一列示範後其餘四列一起出現 | reference |  |  |  |
| 29 | 執行 Safety Algorithm | animated | 移動、數值、標示、出現 | 逐步出現 | 6 | 保留多步：機制的過程，一步一個動作 | textbook | Total A 10、B 5、C 7，Available (3, 3, 2)，第 26 張的 Allocation 與 Need | 課本例題（Silberschatz 的 banker's algorithm），不是實際執行 | Work (3, 3, 2) → P1 的 Need (1, 2, 2) ≤ Work，加回 (2, 0, 0) → Work (5, 3, 2) → P3 加回 (2, 1, 1) → Work (7, 4, 3) → P4 加回 (0, 0, 2) → Work (7, 4, 5) → P2 加回 (3, 0, 2) → Work (10, 4, 7) → P0 加回 (0, 1, 0) → Work (10, 5, 7)，safe sequence P1、P3、P4、P2、P0 |
| 30 | Resource-Request Algorithm | animated | 標示、出現 | 左側索引逐項前進，先定義 Request，再一次講一個檢查 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |  |  |  |
| 31 | Available (3, 3, 2) 時 P1 要求 (1, 0, 2) | animated | 出現、標示 | 逐列揭示表格的值 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | textbook |  |  |  |
| 32 | 假裝分配後執行 Safety Algorithm：Work 從 (2, 3, 0) 開始 | animated | 出現、標示 | 逐列揭示每一輪的比較與新的 Work，最後一步出現結論 | 5 | 保留多步：機制的過程，一步一個動作 | figure |  |  |  |
| 33 | Q3．Available 為 (3, 3, 2) 時，P4 要求 (3, 3, 0)，能立即分配嗎？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 34 | 小結：兩種 Avoidance 演算法的異同 | animated | 出現 | 逐列揭示，一列一個比較項目 | 4 | 保留多步：每一列是不同的概念，先講共同點再講差別 | compare |  |  |  |
| 35 | Detection and Recovery | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 36 | Wait-for Graph | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 37 | Multiple Instances：以 Request 取代 Need | static: 只有一句結論與它的結果，沒有可以拆開的步驟 |  |  | 0 |  | statement |  |  |  |
| 38 | 範例：Total A 7、B 2、C 6，Available (0, 0, 0) | animated | 出現、標示 | 逐列揭示表格的值 | 5 | 保留多步：步驟有先後或因果，順序本身就是重點 | textbook |  |  |  |
| 39 | Available (0, 0, 0) 時 P2 再要求 (0, 0, 1) | animated | 出現、標示 | 分組揭示表格的值，分組見「多步驟分析」 | 2 | 合併為 2 步：第一列算出 Work，其餘四列的結論相同（都無法完成），一起出現 | textbook |  |  |  |
| 40 | Deadlock Recovery | animated | 出現 | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 41 | Q4．Detection algorithm 用哪個量取代 safety algorithm 的 Need？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 42 | 小結：Prevention、Avoidance、Detection 的異同 | animated | 出現 | 逐列揭示，一列一個比較項目 | 3 | 保留多步：每一列是不同的概念，先講共同點再講差別 | reference |  |  |  |
| 43 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  |  | 0 |  | bento |  |  |  |
| 44 | Deadlocks | static: 結尾頁，只有本份重點與下一份簡報 |  |  | 0 |  | end |  |  |  |

## 過程頁

- 第 9 張：P1 等 R1（P2 持有），P2 等 R3（P3 持有），P3 等 R2（P1、P2 持有）。沒有任何 process 可以先完成。
- 第 10 張：P4 完成並釋放 R2 的 instance，P3 的 request edge 變成 assignment edge，cycle 消失，P3 完成後 P1 也能繼續。
- 兩張圖都是課本的例子，edge 已用 deadlock detection 演算法檢查，結果在 NOTES。Graph 是 OS 內部的模型，不放 terminal。
- 第 24 張：Resource-Allocation Graph Algorithm（Motion Canvas 動畫，表格規則抓不到）
- 第 25 張：Safe State：12 台 Tape Drive（Motion Canvas 動畫，表格規則抓不到）
- 第 29 張：執行 Safety Algorithm（Motion Canvas 動畫，表格規則抓不到）
