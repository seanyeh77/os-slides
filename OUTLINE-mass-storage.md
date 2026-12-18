# Mass Storage System：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。「變化」欄寫按一下時畫面怎麼變，從出現、標示、移動、成長、數值、輸入選一個或幾個，static 的頁面留空；最後三欄「過程：跟著的例子」「過程：資料來源（哪次執行）」「過程：每一步什麼變成什麼」只給過程頁，圖在講結果而不是過程時第一欄寫「不是過程」。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 變化（出現／標示／移動／成長／數值／輸入） | 做法 | 步數（clicks） | 多步驟分析 | 版型 | 過程：跟著的例子 | 過程：資料來源（哪次執行） | 過程：每一步什麼變成什麼 |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1 | Mass Storage System | static: 封面，只有標題與副標 |  |  | 0 |  | cover |  |  |  |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  |  | 0 |  | objectives |  |  |  |
| 3 | Disk Structure | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 4 | Logical Block | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 5 | 每條 Track 的 Sector 數 | animated | 出現 | 逐列揭示兩邊的值，做法之後才是好處、代價與應用 | 6 | 保留多步：步驟有先後或因果，先看做法才看得出取捨 | compare |  |  |  |
| 6 | Disk I/O | animated | 出現 | 重點逐點出現 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | textbook |  |  |  |
| 7 | 小結：Disk Structure | animated | 出現 | 逐列揭示，一列一個比較項目 | 3 | 保留多步：每一列是不同的概念，逐列對照 | reference |  |  |  |
| 8 | Disk Scheduling | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 9 | Disk Access Time 的三個組成 | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |  |  |  |
| 10 | Disk Bandwidth | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 11 | 以磁頭移動的 cylinder 數比較演算法 | static: 只有一句結論與後面共用的例子，例子要一開始完整出現 |  |  | 0 |  | statement |  |  |  |
| 12 | FCFS：依到達順序服務 | animated | 移動、成長、數值 | 逐步出現 | 8 | 保留多步：機制的過程，一步一個動作 | textbook | FCFS，cylinder 0 到 199，磁頭在 53，queue 98、183、37、122、14、124、65、67 | 課本例題，不是實際執行（投影片寫「示意例子」） | 53 → 98（移動 45）→ 183（85）→ 37（146）→ 122（85）→ 14（108）→ 124（110）→ 65（59）→ 67（2），每一步的位置是下一步的起點，Total 累計為 640 |
| 13 | SSTF：先服務最近的 Request | animated | 移動、成長、數值 | 逐步出現 | 8 | 保留多步：機制的過程，一步一個動作 | textbook | SSTF，同一組 queue，磁頭在 53 | 課本例題，不是實際執行（投影片寫「示意例子」） | 53 → 65（12）→ 67（2）→ 37（30）→ 14（23）→ 98（84）→ 122（24）→ 124（2）→ 183（59），每次由目前位置選最近的 request，Total 累計為 236 |
| 14 | SCAN：從一端掃到另一端 | animated | 移動、成長、數值 | 逐步出現 | 9 | 保留多步：機制的過程，一步一個動作 | textbook | SCAN，同一組 queue，磁頭在 53，先往 0 移動 | 課本例題，不是實際執行（投影片寫「示意例子」） | 53 → 37（16）→ 14（23）→ 0（14）→ 65（65）→ 67（2）→ 98（31）→ 122（24）→ 124（2）→ 183（59），走到 0 後反向，Total 累計為 236 |
| 15 | C-SCAN：只在一個方向服務 | animated | 移動、成長、數值 | 逐步出現 | 10 | 保留多步：機制的過程，一步一個動作 | textbook | C-SCAN，同一組 queue，磁頭在 53，往 199 服務 | 課本例題，不是實際執行（投影片寫「示意例子」） | 53 → 65（12）→ 67（2）→ 98（31）→ 122（24）→ 124（2）→ 183（59）→ 199（16）→ 跳回 0（199）→ 14（14）→ 37（23），Total 累計為 382 |
| 16 | C-LOOK：只走到最後一個 Request | animated | 移動、成長、數值 | 逐步出現 | 8 | 保留多步：機制的過程，一步一個動作 | textbook | C-LOOK，同一組 queue，磁頭在 53，往 199 服務 | 課本例題，不是實際執行（投影片寫「示意例子」） | 53 → 65（12）→ 67（2）→ 98（31）→ 122（24）→ 124（2）→ 183（59）→ 跳回 14（169）→ 37（23），Total 累計為 322 |
| 17 | 六種演算法的總移動量 | static: 總結前面六張逐一算過的結果，重點是同時比較六個總量 |  |  | 0 |  | reference |  |  |  |
| 18 | 選擇 Disk Scheduling 演算法 | animated | 出現 | 各演算法逐一說明特性 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | reference |  |  |  |
| 19 | Q1．依下表的條件使用 SSTF，磁頭總共移動多少個 cylinder？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 20 | Q2．哪一個演算法可能讓遠處的 request 一直等不到服務？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 21 | 小結：Disk Scheduling 演算法的異同 | animated | 出現 | 逐列揭示，一列一個比較項目 | 5 | 保留多步：每一列是不同的概念，逐列對照 | reference |  |  |  |
| 22 | Disk Management | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 23 | Disk Formatting 的三個步驟 | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |  |  |  |
| 24 | ECC | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 25 | 從磁碟開機 | animated | 出現、成長、標示、數值 | 分步圖：每一步把磁碟上的一段程式讀入記憶體，箭頭與記憶體中的方塊一起出現，或標示 active 的 partition | 4 | 保留多步：步驟有先後或因果，順序本身就是重點 | figure | MBR 開機：ROM 的 bootstrap 讀入 MBR，找到 active 的 Partition 2，載入 boot sector 與 kernel | 課本例題，不是實際執行：這台主機以 UEFI 與 GPT 開機；MBR 結尾的 55 AA 與 active 標示以 sfdisk 在一般檔案中建立的 MBR 確認，見 NOTES | ROM 的 bootstrap → MBR 讀入記憶體（結尾 55 AA 才執行）→ MBR boot code 在 partition table 找到 Partition 2, active（找不到就停止）→ boot sector 讀入記憶體並執行 → 載入 kernel |
| 26 | Sector Sparing：以備用 Sector 取代 Bad Block | animated | 成長、數值、標示 | 分步圖：read、error、replace、write、read 的箭頭依序出現，block 87 變成損壞，之後由 spare 存放 | 5 | 保留多步：機制的過程，一步一個動作 | figure | Block 87 損壞，以 spare sector 取代 | 課本例題，不是實際執行：替換在 disk controller 內進行，這台主機是虛擬磁碟，沒有損壞的 sector | read 87 → ECC 不符且無法更正，block 87 變成 bad 87 → 回報 error → replace 87 → write 87 寫到 spare（spare 變成 block 87）→ read 87 由 controller 轉到 spare |
| 27 | 處理 Bad Block 的兩種方式 | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 28 | Swap Space 放在哪裡 | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 29 | Swap Space 的配置方式 | animated | 出現 | 依時代逐一說明配置方式 | 5 | 保留多步：步驟有先後或因果，順序本身就是重點 | reference |  |  |  |
| 30 | 小結：Disk Management | animated | 出現 | 逐列揭示，一列一個比較項目 | 3 | 保留多步：每一列是不同的概念，逐列對照 | reference |  |  |  |
| 31 | RAID | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 32 | RAID | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 33 | 四顆磁碟的三種排法 | animated | 數值、標示 | 分步圖，每一步加入或標示一個元素 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | figure | 不是過程 | 示意：4 顆磁碟，每顆 3 個 block | RAID 0：A1 到 A12 輪流放在 4 顆；RAID 1：Disk 3、4 為 Disk 1、2 的複本（A1 copy、A2 copy …）；RAID 5：每列 3 個 data block 加 1 個 parity，parity A、B、C 輪流放在 Disk 4、3、2 |
| 34 | RAID 各等級的比較 | animated | 出現 | 逐列揭示表格的值 | 6 | 保留多步：每一步是不同的概念，各自需要解說 | textbook |  |  |  |
| 35 | RAID 5 寫入一個 Block | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 36 | RAID 0+1 與 RAID 1+0 | animated | 數值、標示 | 分步圖，每一步加入或標示一個元素 | 1 | 只有一步 | figure | 不是過程 | 示意：4 顆磁碟，A1 到 A4 四個 block | RAID 0+1：Stripe set A（Disk 1、2）與 B（Disk 3、4）互為 mirror，Disk 1 故障整個 set A 失效；RAID 1+0：Mirror pair A（Disk 1、2）與 B（Disk 3、4）再 stripe，Disk 1 與 Disk 3 同時故障仍可運作 |
| 37 | Q3．依下表的設定組成 RAID 5，可以存放多少資料？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 38 | 小結：RAID 的兩種備援方式 | animated | 出現 | 逐列揭示，一列一個比較項目 | 3 | 保留多步：每一列是不同的概念，逐列對照 | reference |  |  |  |
| 39 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  |  | 0 |  | bento |  |  |  |
| 40 | Mass Storage System | static: 結尾頁，只有本份重點與下一份簡報 |  |  | 0 |  | end |  |  |  |

## 過程頁

表格規則抓不到的過程頁（課本版型上的 Motion Canvas 逐步動畫）：

- 第 12 張：FCFS：依到達順序服務
- 第 13 張：SSTF：先服務最近的 Request
- 第 14 張：SCAN：從一端掃到另一端
- 第 15 張：C-SCAN：只在一個方向服務
- 第 16 張：C-LOOK：只走到最後一個 Request

### 第 25 張　從磁碟開機

- 使用 Dg，不用 terminal。課本的 MBR 開機在這台主機上沒有執行紀錄可用：主機以 UEFI 與 GPT 開機，一般使用者也看不到 kernel log，開機過程更不是一個可以在 terminal 輸入後觀察的指令。
- 資料的變化：ROM 的 bootstrap → MBR boot code → active 的 partition → boot sector code → kernel，每一段程式先讀入記憶體，再接著執行。
- 檢查與失敗：MBR 結尾的 55 AA、partition table 的 active 標示。兩個欄位用 `sfdisk` 在一般檔案中建立的 MBR 確認過，見 NOTES。

### 第 26 張　Sector Sparing：以備用 Sector 取代 Bad Block

- 使用 Dg，不用 terminal。替換發生在磁碟的 controller 內，這台主機是虛擬磁碟，沒有損壞的 sector，也沒有 root 權限可以送出替換指令，沒有真實的執行可以顯示。
- 資料的變化：read 87 → ECC 不符 → error → replace 87 → write 87 寫到 spare → read 87 讀取 spare。
- 檢查與失敗：ECC 可以更正時是 soft error，不會回報損壞。無法更正時資料遺失，要從備份寫回。
