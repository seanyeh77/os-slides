# File System Implementation：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 做法 | 步數（clicks） | 多步驟分析 | 版型 |
| --- | --- | --- | --- | ---: | --- | --- |
| 1 | File System Implementation | static: 封面，只有標題與副標 |  | 0 |  | cover |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  | 0 |  | objectives |
| 3 | File-System Structure | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 4 | Block 與 Sector | animated | 重點逐點出現 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | textbook |
| 5 | Layered File System | animated | terminal 輸入 dd 後進入 OS 內部，一次一層顯示它查詢的資料結構，每層的結果移到上方成為下一層的輸入，最後回到 terminal 顯示輸出 | 7 | 保留多步：每一層查詢的資料結構與結果都不同，順序本身就是重點 | figure |
| 6 | On-Disk 結構 | animated | 四種結構逐一說明 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 7 | In-Memory 結構 | animated | 四種結構逐一說明 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 8 | open() 與 read() 的流程 | animated | 跟著 demo 對 grades.txt 的一次執行（2026-12-14，Debian 13，ext4，`strace -e open,chmod,read ./demo`）：terminal 輸入指令後進入 OS 內部，一次一個結構，每一步的結果移到上方成為下一步的輸入。open()：grades.txt → inode 3415197 → owner 1000 的 rw- 允許 read → system-wide table 的 entry → fd 3，回到 terminal 顯示 open 與 chmod 000 的回傳值。read()：fd 3 → 同一個 inode，不再檢查檔案權限 → block 38583120 的前 9 bytes，最後 terminal 顯示 read 回傳 9，重新 open() 回傳 -1 EACCES | 9 | 保留多步：每一步查詢或建立的結構不同，順序就是重點，最後一次點擊同時顯示 read() 成功與重新 open() 失敗，讓兩者直接對照 | figure |
| 9 | 建立檔案的步驟 | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |
| 10 | VFS | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 11 | VFS 的架構 | animated | 由上往下逐層畫出：system call、VFS、各個 file system 與裝置 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | figure |
| 12 | Linux VFS 的四種物件 | animated | 四種物件逐一說明 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 13 | Directory 的實作方式 | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 14 | Q1．UNIX 的 inode 屬於哪一種 on-disk 結構？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 15 | Allocation Methods | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 16 | Contiguous Allocation | animated | 分步圖，每一步加入或標示一個元素 | 2 | 保留多步：機制的過程，一步一個動作 | figure |
| 17 | Contiguous Allocation 的優缺點 | animated | 先講 directory entry 與優點，再逐一揭曉兩個問題 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 18 | Extent | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 19 | Linked Allocation | animated | 分步圖：畫出指標，標記移到下一個 block（appear、move） | 6 | 保留多步：讀出一個 block 才知道下一個，次數本身就是重點，最後一步是反例 | figure |
| 20 | Linked Allocation 的問題 | animated | 問題逐一說明 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 21 | FAT：把所有指標集中在一張表 | animated | 分步圖：標記在 FAT 中移動，每查一格就多知道一個 block（move、appear） | 5 | 保留多步：查出的值就是下一步要查的格子 | figure |
| 22 | Q2．FAT 主要改善了 linked allocation 的哪一個問題？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 23 | Indexed Allocation | animated | 分步圖，每一步加入或標示一個元素 | 1 | 只有一步 | figure |
| 24 | Indexed Allocation 的優缺點 | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 25 | Index Block 不夠大時 | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 26 | Combined Scheme：UNIX Inode | animated | 分步圖：標記往下移一格，接著依序畫出經過的 index 與 data（move、appear） | 3 | 保留多步：每一步多一層 index | figure |
| 27 | 32 位元的 file pointer 只能表示 4 GB | static: 只有一句結論與它的計算，沒有可以拆開的步驟 |  | 0 |  | statement |
| 28 | Q3．依下表的設定，single indirect 能多表示多少資料？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 29 | Free-Space Management | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 30 | Bit Vector | animated | 分步圖，每一步加入或標示一個元素 | 1 | 只有一步 | figure |
| 31 | 1 TB 磁碟的 Bitmap 有多大 | animated | 逐列揭示表格的值 | 4 | 保留多步：步驟有先後或因果，順序本身就是重點 | textbook |
| 32 | 另外三種方法 | animated | 三種方法逐一說明 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 33 | Bit Vector 與 Linked List 的比較 | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 34 | File system 用管理檔案的方式管理空間 | static: 只有一句結論與它的對應關係，沒有可以拆開的步驟 |  | 0 |  | statement |
| 35 | Q4．依下表的設定，bit vector 需要多少空間？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 36 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  | 0 |  | bento |
| 37 | File System Implementation | static: 結尾頁，只有本份重點與下一份簡報 |  | 0 |  | end |

## 過程頁

- 第 19 張：讀取 jeep 的 5 個 block。每一步收到一個 block 編號，讀出那個 block，交出它的 next，也就是下一步的編號。失敗情況是 block 1 損壞，next 一起遺失。例子是課本的編號，不是實際執行。
- 第 21 張：同一個檔案改用 FAT。Directory 的 start 9 是第一個 index，查到的 next 是下一個 index，遇到 EOF 停止。例子是課本的編號，不是實際執行。
- 第 26 張：四種指標依序多經過 0、1、2、3 層 index block。12 個 direct pointer 與每個 index block 1024 個指標，以 ext2 映像檔和 debugfs 確認，輸出在 NOTES。
