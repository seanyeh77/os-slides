# Memory Management：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 做法 | 步數（clicks） | 多步驟分析 | 版型 |
| --- | --- | --- | --- | ---: | --- | --- |
| 1 | Memory Management | static: 封面，只有標題與副標 |  | 0 |  | cover |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  | 0 |  | objectives |
| 3 | Address Binding | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 4 | Address Binding | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 5 | 三個 Binding 時間點 | animated | 三個時間點逐列說明，同一個變數 data 的位址如何變化 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | reference |
| 6 | MMU | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 7 | Logical 與 Physical Address | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 8 | Dynamic Loading 與 Dynamic Linking | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 9 | 執行時才載入 Math Library | animated | 程式碼逐段標示 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |
| 10 | Q1．Relocation register 為 14000，logical address 346 會對應到哪裡？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 11 | Swapping 與 Contiguous Allocation | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 12 | Swapping | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 13 | Swapping 的限制 | animated | 重點逐點出現 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |
| 14 | 兩種 Contiguous Allocation | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 15 | 從 Hole 中分配記憶體 | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 16 | 三種策略的配置結果 | animated | 先給請求大小，讓聽眾自己配置，再逐列揭曉三種策略的結果 | 4 | 保留多步：每一步都是先讓聽眾判斷的問題 | reference |
| 17 | 兩種 Fragmentation | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 18 | Compaction 只能用在 Execution Time Binding | static: 只有一句結論與它的原因，沒有可以拆開的步驟 |  | 0 |  | statement |
| 19 | Paging | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 20 | Page 與 Frame | animated | 重點逐點出現 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |
| 21 | Paging 的位址轉換 | animated | 跟著 load 讀取兩個位址的一次執行：terminal 輸入指令後進入硬體內部，一次一個結構，每一步的結果移到上方成為下一步的輸入，最後 terminal 顯示第一個位址的內容與第二個位址的 Segmentation fault | 8 | 保留多步：每一步查詢或組成的東西不同，順序就是重點，最後兩步是 valid bit 為 0 的對照 | figure |
| 22 | 計算 Physical Address | animated | 重點逐點出現 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | textbook |
| 23 | 32 bit Logical 與 36 bit Physical Address | animated | 先列出計算式，再逐列揭曉結果 | 5 | 保留多步：步驟有先後或因果，順序本身就是重點 | reference |
| 24 | TLB | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 25 | Effective Memory-Access Time | animated | 先列出計算式，再逐列揭曉 EMAT | 3 | 保留多步：每一步都是先讓聽眾判斷的問題 | reference |
| 26 | Valid-Invalid Bit | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 27 | Shared Page | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 28 | Q2．TLB 搜尋 20 ns、記憶體存取 100 ns、hit ratio 80%，EMAT 是多少？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 29 | Page Table Structure | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 30 | 一份 Page Table 可能需要 4 MB 的連續記憶體 | static: 只有一句結論與它的計算，沒有可以拆開的步驟 |  | 0 |  | statement |
| 31 | Two-level Paging | animated | 三個欄位由高位到低位逐一說明 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 32 | 64 bit 位址的兩種切法 | animated | 先列出兩種切法，再逐列揭曉表的大小與存取次數 | 2 | 保留多步：每一步都是先讓聽眾判斷的問題 | reference |
| 33 | Hashed Page Table | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 34 | Inverted Page Table | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 35 | 三種結構的比較 | animated | 三種結構逐一比較 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 36 | Segmentation | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 37 | Segmentation | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 38 | Segmentation 的位址轉換 | animated | 重點逐點出現 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |
| 39 | Paging 與 Segmentation | animated | 逐列揭示兩邊的值 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 40 | Segmentation with Paging | animated | 左側索引逐項前進，一次講一個項目 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |
| 41 | 轉換 Logical Address 0x448 | animated | 轉換的四個步驟依序出現 | 4 | 保留多步：步驟有先後或因果，順序本身就是重點 | reference |
| 42 | Q3．Base 4300、limit 400 的 segment 2，存取（2, 500）的結果？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 43 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  | 0 |  | bento |
| 44 | Memory Management | static: 結尾頁，只有本份重點與下一份簡報 |  | 0 |  | end |

## 過程頁

### 第 21 張　Paging 的位址轉換

- 跟著的例子：load 讀取變數 data 的位址 0x4a40d0，再讀取沒有對應的 0x3a40d0
- 哪次執行：2026-12-14，Debian 13（Linux 6.12.63），uid 1000，指令 `./load 0x4a40d0 0x3a40d0`
- 什麼變成什麼：logical address 0x4a40d0 → page 0x4a4 與 offset 0x0d0 → frame f 與 offset 0x0d0 → f × 0x1000 + 0x0d0 → A。第二個位址：page 0x3a4 → trap
- 檢查與失敗：Valid bit 為 0 或 access 不允許時 trap。讀取 0x3a40d0 與寫入唯讀的 page 都實際得到 Segmentation fault。Frame number 在 /proc/self/pagemap 對一般使用者顯示為 0，所以寫成 f
