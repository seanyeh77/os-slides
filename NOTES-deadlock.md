# Deadlocks 講稿

每張投影片列出 NOTE 欄的逐步重點，以及講者要說的內容。

## 第 1 張：Deadlocks

講稿：

- 一組 process 互相等待對方的資源

## 第 2 張：學習目標

講稿：

- 說明 deadlock 的四個必要條件，並從 resource-allocation graph 判斷 deadlock；比較 prevention、avoidance、detection 三種處理方式；以 banker's algorithm 判斷 safe state 與能否分配資源

## 第 3 張：Deadlock Characterization

講稿：

- 1.1 System Model；1.2 Necessary Conditions；1.3 Resource-Allocation Graph

## 第 4 張：Deadlock (TERM)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Deadlock：一組被 block 的 process，每個都持有某些資源，並等待集合中另一個 process 持有的資源。
- 例子：P1 持有 semaphore B、等待 A；P2 持有 A、等待 B。兩者都無法繼續，也都不會釋放手上的資源。

## 第 5 張：Resource Type (TERM)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Resource Type：資源分成多種 type，例如 CPU、memory page、I/O device，每種 type 有若干個可以互相替代的 instance。Process 依 request、use、release 的順序使用資源。
- 例子：一台電腦有 2 顆 CPU：resource type 是 CPU，有 2 個 instance。

## 第 6 張：Deadlock 的四個必要條件

講稿：

- Mutual Exclusion：一個資源同一時間只能給一個 process 使用。
- Hold and Wait：Process 持有一些資源，同時在等待其他資源。
- No Preemption：資源只能由持有的 process 自願釋放，不能被搶走。
- Circular Wait：P0 等 P1、P1 等 P2、直到 Pn 等 P0，形成一個循環。

## 第 7 張：四個條件必須同時成立，才可能發生 Deadlock

講稿：

- 只要破壞其中一個條件，就一定不會發生 deadlock。

## 第 8 張：Resource-Allocation Graph

動畫：合併為 2 步：先講兩種節點，再講兩種邊，每列的畫法只有幾個字。

講稿：

- | 元素 | 畫法 | 意義 |；| --- | --- | --- |；| Process | 圓形 | P1、P2、P3 |；| Resource type | 方形，裡面的點是 instance | R2 有 2 個點代表 2 個 instance |；| Request edge | Pi 指向 Rj | Pi 正在等待 Rj |；| Assignment edge | Rj 指向 Pi | Rj 的一個 instance 已分配給 Pi |

## 第 9 張：有 Cycle 且 Deadlock

動畫：先讓聽眾在圖上找 cycle，接著 accent 沿著 edge 畫過，一步說明一個 process 在等誰。

講稿：

- 步驟 1：圓形指向方形是 request，點指向圓形是 assignment。請聽眾先找 cycle。
- 步驟 2：P1 等 R1，R1 在 P2 手上。
- 步驟 3：P2 等 R3，R3 在 P3 手上。
- 步驟 4：P3 等 R2，兩個 instance 在 P1 與 P2 手上。三個 process 都在等待。
- 結論：R2 雖然有 2 個 instance，但持有者 P1 與 P2 也都在 cycle 上等待：deadlock。

例子來源：課本（Silberschatz）的 resource-allocation graph，省略沒有 edge 的 R4。以 deadlock detection 演算法檢查這些 edge：沒有任何 process 可以完成，P1、P2、P3 都 deadlock。

被問到時：

- 圖上有兩個 cycle：P1、R1、P2、R3、P3、R2、P1，以及 P2、R3、P3、R2、P2。
- R2 有 2 個 instance，所以不能只憑「有 cycle」就下結論，要看持有者是否都在等待。

## 第 10 張：有 Cycle 但沒有 Deadlock

動畫：先讓聽眾在圖上找 cycle，接著 accent 沿著 cycle 畫過，最後 P4 釋放 instance，P3 取得它。

講稿：

- 步驟 1：R1 與 R2 各有 2 個 instance。請聽眾先找 cycle。
- 步驟 2：cycle 為 P1、R1、P3、R2、P1。
- 步驟 3：P4 不等任何資源，做完後釋放 R2 的一個 instance。
- 步驟 4：這個 instance 分給 P3，request edge 變成 assignment edge，cycle 消失。P3 做完後釋放 R1，P1 也能繼續。
- 結論：P2 與 P4 不在 cycle 上，也不等待任何資源，做完就會釋放 R1 與 R2：沒有 deadlock。

例子來源：課本（Silberschatz）的例子。以 deadlock detection 演算法檢查這些 edge：P4、P3、P2、P1 依序可以完成。

被問到時：

- P2 先做完也可以：它釋放 R1 的一個 instance，P1 取得後不再等待，cycle 同樣消失。
- 前提是 P2 與 P4 之後不再要求其他資源。

## 第 11 張：從 Graph 判斷 Deadlock

動畫：先列出三種情況，讓聽眾判斷，再逐列揭曉結論。

講稿：

- | 情況 | 結論 |；| --- | --- |；| 沒有 cycle | 一定沒有 deadlock |；| 有 cycle，每種資源只有 1 個 instance | 一定 deadlock |；| 有 cycle，某些資源有多個 instance | 可能 deadlock |

## 第 12 張：處理 Deadlock 的方式

動畫：四種方式逐一說明。

講稿：

- | 方式 | 做法 |；| --- | --- |；| Prevention | 確保四個必要條件中至少一個不成立 |；| Avoidance | 分配前動態檢查，不讓系統進入 unsafe state |；| Detection 與 recovery | 允許進入 deadlock，偵測到之後再復原 |；| 忽略 | 假裝 deadlock 不會發生，包括 UNIX 在內的大多數系統採用 |

## 第 13 張：Q1．Graph 有 cycle，且某些資源有多個 instance，結論為何？

講稿：

- 先讓大家選，再按下一步公布答案：C。多個 instance 時，cycle 外的 process 可能做完並釋放資源，打破等待，所以只是可能 deadlock。

## 第 14 張：小結：Deadlock 的條件與判斷

講稿：

- 四個條件同時成立才可能 deadlock；graph 沒有 cycle 就沒有 deadlock，有 cycle 時要看每種資源有幾個 instance。
- 最後一列預告後面三段：prevention、avoidance、detection 各從哪裡下手。

## 第 15 張：Deadlock Prevention

講稿：

- 2.1 破壞四個必要條件；2.2 Circular Wait 的證明

## 第 16 張：逐一破壞四個條件

講稿：

- 逐列說明：條件，破壞方法，限制；Mutual exclusion，可共享的資源不要求 ME，例如 read-only file，印表機等資源本質上不能共享；Hold and wait，執行前一次配置所有資源，Utilization 低，可能 starvation；No preemption，Process 等待時，搶走它持有的資源，只適用於 CPU register、memory；Circular wait，資源編號，只能依遞增順序要求，要事先排好順序

## 第 17 張：No Preemption (破壞方法的例子)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- No Preemption：P1 要求 R1，而 R1 分配給了 P2，P2 又在等 R2。因為 P2 正在等待，可以把 R1 從 P2 搶過來交給 P1。
- 例子：適用於狀態容易儲存與還原的資源，例如 CPU register 與 memory，不適用於印表機與 tape drive。

## 第 18 張：Total Ordering (破壞 circular wait)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Total Ordering：給每種資源一個編號，例如 F(tape drive) = 1、F(disk drive) = 5、F(printer) = 12。Process 只能依編號遞增的順序要求資源。
- 例子：同時需要 tape drive 與 printer 的 process，必須先要 tape drive，再要 printer。

## 第 19 張：證明：遞增順序不會形成 Circular Wait

講稿：

- 逐列說明：步驟，推論；1，假設有 circular wait：P0 持有 R0 等 R1，P1 持有 R1 等 R2，直到 PN 持有 RN 等 R0；2，依規則每個 process 等的資源編號都比手上的大，得到 R0 小於 R1 小於 … 小於 RN 小於 R0；3，R0 小於 R0 矛盾，所以 circular wait 不可能發生

## 第 20 張：Q2．規定 process 執行前一次要齊所有資源，破壞的是哪個條件？

講稿：

- 先讓大家選，再按下一步公布答案：B。一開始就拿齊，執行中不會一邊持有一邊等待，代價是資源被長時間佔住，utilization 低。

## 第 21 張：小結：四種 Prevention 的異同

講稿：

- 四種做法的共同點：都在事先限制要求資源的方式，所以不需要 process 事先宣告最大需求，這點和下一段的 avoidance 不同。
- 差別在破壞哪一個條件；代價都是限制多、資源使用率低。

## 第 22 張：Deadlock Avoidance

講稿：

- 3.1 Resource-Allocation Graph Algorithm；3.2 Safe State；3.3 Banker's Algorithm

## 第 23 張：兩種 Avoidance 演算法

講稿：

- 演算法：只有 1 個 instance Resource-allocation graph algorithm；有多個 instance Banker's algorithm
- 依據：只有 1 個 instance Cycle detection；有多個 instance Safe sequence detection

## 第 24 張：Resource-Allocation Graph Algorithm

NOTE 欄：

- 第 0 次點擊：每種資源只有 1 個 instance。P1 與 P2 事先宣告將來可能使用 R1 與 R2，以虛線的 claim edge 表示。
- 第 1 次點擊：P1 要求 R1：claim edge 轉成 request edge。假設轉成 assignment edge 後沒有 cycle，因此分配。
- 第 2 次點擊：P2 要求 R1：R1 已分配給 P1，P2 等待。
- 第 3 次點擊：P2 要求 R2：R2 雖然空閒，但轉成 assignment edge 後，連同虛線形成 cycle P1、R2、P2、R1、P1，因此拒絕。
- 第 4 次點擊：P2 繼續等待，R2 保持空閒。P1 之後取得 R2 並完成，釋放 R1 後 P2 即可繼續。檢查 cycle 需要 O(n²)。

講稿：

- 先建立直覺：avoidance 是在每次分配前先想一步，判斷現在給了之後會不會讓系統走向 deadlock。
- Claim edge 是虛線，代表將來可能要求；真的要求時變成實線的 request edge，分配後箭頭反向成為 assignment edge，釋放後再變回 claim edge。
- 判斷方式：假裝把 request edge 轉成 assignment edge，連同虛線檢查是否有 cycle。沒有就分配，有就讓它等待。
- 第 3 步的重點：R2 明明空著卻不給，因為一旦給了，P1 將來要 R2 時就會形成循環等待。

## 第 25 張：Safe State：12 台 Tape Drive

NOTE 欄：

- 第 0 次點擊：空格是 process 將來最多還會要求的數量。Safe state 表示存在一個順序，能依序滿足每個 process 的最大需求。
- 第 1 次點擊：P1 還需 2 台，空閒 3 台足夠。完成後歸還 4 台，空閒 5 台。
- 第 2 次點擊：P0 還需 5 台，空閒 5 台足夠。完成後空閒 10 台。
- 第 3 次點擊：P2 還需 7 台，空閒 10 台足夠。safe sequence 為 P1、P0、P2，因此是 safe state，一定沒有 deadlock。
- 第 4 次點擊：反例：若先多分配 1 台給 P2，空閒只剩 2 台。
- 第 5 次點擊：P1 完成後空閒 4 台，P0 需 5 台、P2 需 6 台皆不足，找不到 safe sequence，是 unsafe state，只是可能 deadlock。Avoidance 因此拒絕這次分配。

講稿：

- 每一列的格數是 Max，實心格是目前持有，空格是將來可能再要的數量。
- 判斷能否完成只看一件事：空格數是否小於等於 Free 的數量。完成後持有的全部歸還，Free 變多，下一個 process 更容易完成。
- Safe 一定沒有 deadlock；unsafe 只是可能，因為 process 不一定真的要求到 Max。
- 反例說明：當下雖然還有空閒的 tape drive，多給 P2 一台仍會讓系統進入 unsafe state，所以 avoidance 不允許。

## 第 26 張：Banker's Algorithm 的資料

動畫：合併為 2 步：先列出題目給的三個資料，再出現由它們算出的 Need。

講稿：

- | 名稱 | 意義 |；| --- | --- |；| Available | 每種資源目前可用的數量 |；| Max | 每個 process 對每種資源的最大需求 |；| Allocation | 每個 process 目前持有的數量 |；| Need | Max − Allocation，還可能再要的數量 |；X 小於等於 Y 表示每一個分量都滿足，例如 (1, 2, 2) 小於等於 (3, 3, 2)。

## 第 27 張：Safety Algorithm

講稿：

- 假設要到最大需求：Work 從 Available 開始，每個 process 都還需要 Need。
- 找能完成的 Process：找一個 Need 小於等於 Work 的 process。
- 歸還資源：假設它執行完成，把它的 Allocation 加回 Work。
- 重複：全部完成就是 safe，找不到能完成的 process 就是 unsafe。

## 第 28 張：範例：Total A 10、B 5、C 7，Available (3, 3, 2)

動畫：合併為 2 步：Need 都是 Max 減 Allocation，第一列示範後其餘四列一起出現。

講稿：

- | Process | Max (A B C) | Allocation (A B C) | Need (A B C) |；| --- | --- | --- | --- |；| P0 | 7 5 3 | 0 1 0 | 7 4 3 |；| P1 | 3 2 2 | 2 0 0 | 1 2 2 |；| P2 | 9 0 2 | 3 0 2 | 6 0 0 |；| P3 | 2 2 2 | 2 1 1 | 0 1 1 |；| P4 | 4 3 3 | 0 0 2 | 4 3 1 |

## 第 29 張：執行 Safety Algorithm

NOTE 欄：

- 第 0 次點擊：Work 從 Available (3, 3, 2) 開始，每一輪找一個 Need ≤ Work 的 process，有多個符合時任選一個。
- 第 1 次點擊：P1：(1, 2, 2) ≤ (3, 3, 2)，歸還 (2, 0, 0)，Work 為 (5, 3, 2)。
- 第 2 次點擊：P3：(0, 1, 1) ≤ (5, 3, 2)，歸還 (2, 1, 1)，Work 為 (7, 4, 3)。
- 第 3 次點擊：P4：(4, 3, 1) ≤ (7, 4, 3)，歸還 (0, 0, 2)，Work 為 (7, 4, 5)。
- 第 4 次點擊：P2：(6, 0, 0) ≤ (7, 4, 5)，歸還 (3, 0, 2)，Work 為 (10, 4, 7)。
- 第 5 次點擊：P0：(7, 4, 3) ≤ (10, 4, 7)，歸還 (0, 1, 0)，Work 為 (10, 5, 7)。
- 第 6 次點擊：全部完成，safe sequence 為 P1、P3、P4、P2、P0，系統是 safe state。

講稿：

- 依投影片內容說明。

## 第 30 張：Resource-Request Algorithm

講稿：

- Request：process 這一次要求的各種資源數量。前面的 Max、Allocation、Need 描述的是整體，Request 是這一刻提出的要求，要決定能不能馬上給。
- Request ≤ Need：超過宣告的最大需求就是錯誤。
- Request ≤ Available：資源不夠，process 必須等待。
- 假裝分配再檢查：Available 減去 Request、Allocation 加上、Need 減去，再執行 safety algorithm，safe 才真的分配，否則還原並等待。

## 第 31 張：Available (3, 3, 2) 時 P1 要求 (1, 0, 2)

NOTE 欄：

- 第 0 次點擊：P1 要求 A 1 個、B 0 個、C 2 個，目前 Available (3, 3, 2)。
- 第 1 次點擊：空白
- 第 2 次點擊：空白
- 第 3 次點擊：P1 的 Allocation 加上 (1, 0, 2)，Need 減去 (1, 0, 2)，表中標色的兩格。接著檢查這個狀態是否 safe。

講稿：

- Request ≤ Need：(1, 0, 2) ≤ P1 的 Need (1, 2, 2)，沒有超過宣告的最大需求。
- Request ≤ Available：(1, 0, 2) ≤ (3, 3, 2)，資源夠。
- 假裝分配：Available (3, 3, 2) − (1, 0, 2) = (2, 3, 0)；P1 的 Allocation (2, 0, 0) + (1, 0, 2) = (3, 0, 2)，Need (1, 2, 2) − (1, 0, 2) = (0, 2, 0)。下一張檢查這個狀態是否 safe。

## 第 32 張：假裝分配後執行 Safety Algorithm：Work 從 (2, 3, 0) 開始

NOTE 欄：無（版型沒有 NOTE 欄，結論在表格下方）。

講稿：

- Work 從假裝分配後的 Available (2, 3, 0) 開始。每一列找一個 Need ≤ Work 的 process，假設它做完並歸還資源，Work 加上它的 Allocation。
- P1 的 Allocation 與 Need 已是假裝分配後的值 (3, 0, 2)、(0, 2, 0)。
- 順序依課本，P1、P3、P4、P0、P2；有多個 process 符合時任選一個，例如 P3 之後先選 P0 也能全部完成。
- 五個都完成，所以假裝分配後仍是 safe state，可以立即分配給 P1。

## 第 33 張：Q3．Available 為 (3, 3, 2) 時，P4 要求 (3, 3, 0)，能立即分配嗎？

講稿：

- 先讓大家選，再按下一步公布答案：C。P4 的 Need 為 (4, 3, 1)、Available 為 (3, 3, 2)，雖然前兩項檢查都符合，但假裝分配後 Available 剩 (0, 0, 2)，P0 到 P4 的 Need 都不小於等於它，會進入 unsafe state，所以 P4 必須等待。

## 第 34 張：小結：兩種 Avoidance 演算法的異同

講稿：

- 兩種演算法都要事先知道 process 可能的需求，也都只在分配後仍是 safe state 時才分配。
- 差別在資源有幾個 instance：1 個用 graph 看 cycle，多個用 Banker 的 safety algorithm。

## 第 35 張：Detection and Recovery

講稿：

- 4.1 Wait-for Graph；4.2 Multiple Instances；4.3 Recovery

## 第 36 張：Wait-for Graph (single instance)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Wait-for Graph：每種資源只有 1 個 instance 時，把 Pi 指向 Rq、Rq 指向 Pj 合併成 Pi 指向 Pj，表示 Pi 在等 Pj。Wait-for graph 有 cycle 就有 deadlock。
- 例子：P1 等 R1，而 R1 在 P2 手上，就畫成 P1 指向 P2。

## 第 37 張：Multiple Instances：以 Request 取代 Need

講稿：

- 最後無法完成的 process，就是 deadlock 的成員。

## 第 38 張：範例：Total A 7、B 2、C 6，Available (0, 0, 0)

NOTE 欄：

- 第 0 次點擊：列依完成順序排列。Work 從 Available (0, 0, 0) 開始，找 Request ≤ Work 的 process。
- 第 1 次點擊：P0 不需要資源，完成後歸還 (0, 1, 0)。
- 第 2 次點擊：P2 完成，歸還 (3, 0, 3)。
- 第 3 次點擊：P3 完成，歸還 (2, 1, 1)。
- 第 4 次點擊：P1 完成，歸還 (2, 0, 0)。
- 第 5 次點擊：全部可以完成，沒有 deadlock。

講稿：

- Allocation 與 Request 一開始就顯示，每次點擊揭露一個 process 的比較與完成後的 Work。
- 和 safety algorithm 的差別只在比較的對象：detection 用目前的 Request，不用 Need。

## 第 39 張：Available (0, 0, 0) 時 P2 再要求 (0, 0, 1)

動畫：合併為 2 步：第一列算出 Work，其餘四列的結論相同（都無法完成），一起出現。

NOTE 欄：

- 第 0 次點擊：P2 的 Request 由 (0, 0, 0) 變為 (0, 0, 1)，其餘不變。
- 第 1 到 4 次點擊：空白
- 第 5 次點擊：P0 完成後 Work 只有 (0, 1, 0)，其他 process 都無法完成：P1、P2、P3、P4 deadlock。

講稿：

- 只多要一個 C，P2 就無法完成，也拿不回它持有的 (3, 0, 3)，其他 process 跟著卡住。

## 第 40 張：Deadlock Recovery

講稿：

- 做法：Process termination 終止所有 deadlock 的 process，或一次終止一個直到 cycle 消失；Resource preemption 從某些 process 搶走資源交給其他 process
- 要決定的事：Process termination 先終止哪一個；Resource preemption 選哪個 victim、rollback 多少、同一個 process 會不會一直被選中而 starvation

## 第 41 張：Q4．Detection algorithm 用哪個量取代 safety algorithm 的 Need？

講稿：

- 先讓大家選，再按下一步公布答案：B。Detection 只看 process 目前正在要求的量，只要把 Max 定義為 Request 加上 Allocation，Need 就等於 Request，所以可以重用 safety algorithm。

## 第 42 張：小結：Prevention、Avoidance、Detection 的異同

講稿：

- 三種方式的差別在處理的時間點：prevention 事先限制、avoidance 每次要求時檢查、detection 允許發生再偵測。
- Avoidance 和 detection 在多個 instance 時用同一套 safety algorithm，只差在比 Need 還是比 Request。

## 第 43 張：重點整理

講稿：

- Mutual exclusion、hold and wait、no preemption、circular wait。；單一 instance 一定 deadlock，多個 instance 可能。；例如資源編號、依遞增順序要求。；假裝分配後仍 safe 才分配。；以 Request 取代 Need 執行 safety algorithm。

## 第 44 張：Deadlocks

講稿：

- 四個必要條件與 resource-allocation graph；Prevention、avoidance 與 banker's algorithm；Detection、wait-for graph 與 recovery
