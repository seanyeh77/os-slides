# Mass Storage System：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 做法 | 步數（clicks） | 多步驟分析 | 版型 |
| --- | --- | --- | --- | ---: | --- | --- |
| 1 | Mass Storage System | static: 封面，只有標題與副標 |  | 0 |  | cover |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  | 0 |  | objectives |
| 3 | Disk Structure | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 4 | Logical Block | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 5 | 每條 Track 的 Sector 數 | animated | 逐列揭示兩邊的值 | 5 | 保留多步：步驟有先後或因果，順序本身就是重點 | compare |
| 6 | Disk I/O | animated | 重點逐點出現 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | textbook |
| 7 | Disk Scheduling | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 8 | Disk Access Time 的三個組成 | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 9 | Disk Bandwidth | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 10 | 以磁頭移動的 cylinder 數比較演算法 | static: 只有一句結論與後面共用的例子，例子要一開始完整出現 |  | 0 |  | statement |
| 11 | FCFS：依到達順序服務 | animated | 逐步出現 | 8 | 保留多步：機制的過程，一步一個動作 | textbook |
| 12 | SSTF：先服務最近的 Request | animated | 逐步出現 | 8 | 保留多步：機制的過程，一步一個動作 | textbook |
| 13 | SCAN：從一端掃到另一端 | animated | 逐步出現 | 9 | 保留多步：機制的過程，一步一個動作 | textbook |
| 14 | C-SCAN：只在一個方向服務 | animated | 逐步出現 | 10 | 保留多步：機制的過程，一步一個動作 | textbook |
| 15 | C-LOOK：只走到最後一個 Request | animated | 逐步出現 | 8 | 保留多步：機制的過程，一步一個動作 | textbook |
| 16 | 六種演算法的總移動量 | static: 總結前面六張逐一算過的結果，重點是同時比較六個總量 |  | 0 |  | reference |
| 17 | 選擇 Disk Scheduling 演算法 | animated | 各演算法逐一說明特性 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 18 | Q1．依下表的條件使用 SSTF，磁頭總共移動多少個 cylinder？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 19 | Q2．哪一個演算法可能讓遠處的 request 一直等不到服務？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 20 | Disk Management | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 21 | Disk Formatting 的三個步驟 | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |
| 22 | ECC | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 23 | 從磁碟開機 | animated | 分步圖：每一步把磁碟上的一段程式讀入記憶體，箭頭與記憶體中的方塊一起出現，或標示 active 的 partition | 4 | 保留多步：步驟有先後或因果，順序本身就是重點 | figure |
| 24 | Sector Sparing：以備用 Sector 取代 Bad Block | animated | 分步圖：read、error、replace、write、read 的箭頭依序出現，block 87 變成損壞，之後由 spare 存放 | 5 | 保留多步：機制的過程，一步一個動作 | figure |
| 25 | 處理 Bad Block 的兩種方式 | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 26 | Swap Space 放在哪裡 | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 27 | Swap Space 的配置方式 | animated | 依時代逐一說明配置方式 | 5 | 保留多步：步驟有先後或因果，順序本身就是重點 | reference |
| 28 | RAID | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 29 | RAID | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 30 | 四顆磁碟的三種排法 | animated | 分步圖，每一步加入或標示一個元素 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | figure |
| 31 | RAID 各等級的比較 | animated | 逐列揭示表格的值 | 6 | 保留多步：每一步是不同的概念，各自需要解說 | textbook |
| 32 | RAID 5 寫入一個 Block | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 33 | RAID 0+1 與 RAID 1+0 | animated | 分步圖，每一步加入或標示一個元素 | 1 | 只有一步 | figure |
| 34 | Q3．依下表的設定組成 RAID 5，可以存放多少資料？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 35 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  | 0 |  | bento |
| 36 | Mass Storage System | static: 結尾頁，只有本份重點與下一份簡報 |  | 0 |  | end |

## 過程頁

### 第 23 張　從磁碟開機

- 使用 Dg，不用 terminal。課本的 MBR 開機在這台主機上沒有執行紀錄可用：主機以 UEFI 與 GPT 開機，一般使用者也看不到 kernel log，開機過程更不是一個可以在 terminal 輸入後觀察的指令。
- 資料的變化：ROM 的 bootstrap → MBR boot code → active 的 partition → boot sector code → kernel，每一段程式先讀入記憶體，再接著執行。
- 檢查與失敗：MBR 結尾的 55 AA、partition table 的 active 標示。兩個欄位用 `sfdisk` 在一般檔案中建立的 MBR 確認過，見 NOTES。

### 第 24 張　Sector Sparing：以備用 Sector 取代 Bad Block

- 使用 Dg，不用 terminal。替換發生在磁碟的 controller 內，這台主機是虛擬磁碟，沒有損壞的 sector，也沒有 root 權限可以送出替換指令，沒有真實的執行可以顯示。
- 資料的變化：read 87 → ECC 不符 → error → replace 87 → write 87 寫到 spare → read 87 讀取 spare。
- 檢查與失敗：ECC 可以更正時是 soft error，不會回報損壞。無法更正時資料遺失，要從備份寫回。
