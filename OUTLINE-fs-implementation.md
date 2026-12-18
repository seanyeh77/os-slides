# File System Implementation：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。「變化」欄寫按一下時畫面怎麼變，從出現、標示、移動、成長、數值、輸入選一個或幾個，static 的頁面留空；最後三欄「過程：跟著的例子」「過程：資料來源（哪次執行）」「過程：每一步什麼變成什麼」只給過程頁，圖在講結果而不是過程時第一欄寫「不是過程」。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 變化（出現／標示／移動／成長／數值／輸入） | 做法 | 步數（clicks） | 多步驟分析 | 版型 | 過程：跟著的例子 | 過程：資料來源（哪次執行） | 過程：每一步什麼變成什麼 |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1 | File System Implementation | static: 封面，只有標題與副標 |  |  | 0 |  | cover |  |  |  |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  |  | 0 |  | objectives |  |  |  |
| 3 | File-System Structure | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 4 | Block 與 Sector | animated | 出現 | 重點逐點出現 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | textbook |  |  |  |
| 5 | Layered File System | animated | 輸入、移動、標示、出現 | terminal 輸入 dd 後進入 OS 內部，一次一層顯示它查詢的資料結構，每層的結果移到上方成為下一層的輸入，最後回到 terminal 顯示輸出 | 7 | 保留多步：每一層查詢的資料結構與結果都不同，順序本身就是重點 | figure | dd 讀取 report.txt（12000 bytes）第 9000 byte 起的 100 bytes | `dd if=report.txt bs=100 skip=90 count=1 status=none`，2026-12-14，Debian 13，ext4（4 KB block）；physical block 由 filefrag 查得，其他檔案與快取中的 block 是示意 | report.txt, byte 9000 → logical block 2 → physical block 29663278 → read block 29663278 → 8 sectors from 237306224 → 4096 bytes → terminal 輸出 line 091 的 100 bytes |
| 6 | 開機：誰從哪個 Partition 載入誰 | animated | 出現 | 前兩欄（步驟、誰在執行）一開始就在，每次點擊揭示一列讀的位置與交出的結果，最後一步同時出現結論 | 4 | 保留多步：每一列是不同的程式，順序就是開機的順序 | reference |  |  |  |
| 7 | Kernel 在 Root File System 找到 systemd | animated | 標示、出現 | 上方是磁碟配置圖與 sda3 裡 root file system 的配置；每一步先在圖上標出讀的位置，再顯示讀到的內容，最後是交給下一步的結果 | 4 | 保留多步：每一步讀的是不同的結構，順序就是開機的順序 | figure | 一台 Debian 13 主機從開機到執行 systemd | 2026-12-16，Debian 13 主機 service（QEMU 磁碟，UEFI）：lsblk、fdisk -l、dd sector 0、dumpe2fs -h、debugfs ls -l /、readlink -f /sbin/init、ls -i、filefrag -v | Kernel 已在記憶體 → root file system 的 superblock（4096 bytes 的 block）→ root directory inode 2 → /usr/lib/systemd/systemd → inode 3023798，extent 0 在 23249728 → 33 個 block → PID 1 |
| 8 | On-Disk 結構 | animated | 出現 | 四種結構逐一說明 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | reference |  |  |  |
| 9 | In-Memory 結構 | animated | 出現 | 四種結構逐一說明 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | reference |  |  |  |
| 10 | open() 與 read() 的流程 | animated | 輸入、移動、標示、出現、數值 | 跟著 demo 對 grades.txt 的一次執行（2026-12-14，Debian 13，ext4，`strace -e open,chmod,read ./demo`）：terminal 輸入指令後進入 OS 內部，一次一個結構，每一步的結果移到上方成為下一步的輸入。open()：grades.txt → inode 號碼 3415197 → 由號碼算出 group 416 的 inode table 中 block 13631977、offset 3072，把 inode 讀進記憶體 → owner 1000 的 rw- 允許 read → system-wide table 的 entry → fd 3，回到 terminal 顯示 open 與 chmod 000 的回傳值。read()：fd 3 → 同一個 inode，不再檢查檔案權限 → FCB 記錄檔案的 block 0 在磁碟 block 38583120（offset 0 落在 block 0）→ 讀出前 9 bytes，最後 terminal 顯示 read 回傳 9，重新 open() 回傳 -1 EACCES | 10 | 保留多步：每一步查詢或建立的結構不同，順序就是重點，最後一次點擊同時顯示 read() 成功與重新 open() 失敗，讓兩者直接對照 | figure | demo 對 grades.txt 執行 open()、chmod 000、read 9 bytes，再 open() 一次 | `strace -e open,chmod,read ./demo`，2026-12-14，Debian 13（Linux 6.12.63），ext4，strace 6.13，uid 1000；inode 由 ls -i、block 38583120 由 filefrag -v 查得；inode 位置由 dumpe2fs 與 debugfs imap 查得（2026-12-16） | open()：grades.txt, read → inode number 3415197 → inode 3415197 in memory → inode 3415197, read allowed → entry of inode 3415197, read → fd 3，terminal 顯示 open 回傳 3、chmod 回傳 0；read()：fd 3, 9 bytes → inode 3415197, 9 bytes → "alice 87\n"，terminal 顯示 read 回傳 9，重新 open() 回傳 -1 EACCES |
| 11 | 建立檔案的步驟 | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |  |  |  |
| 12 | VFS | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 13 | VFS 的架構 | animated | 出現 | 由上往下逐層畫出：system call、VFS、各個 file system 與裝置 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | figure |  |  |  |
| 14 | Linux VFS 的四種物件 | animated | 出現 | 四種物件逐一說明 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | reference |  |  |  |
| 15 | Directory 的實作方式 | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 16 | Q1．UNIX 的 inode 屬於哪一種 on-disk 結構？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 17 | 小結：File-System Structure | animated | 出現 | 逐列揭示，一列一個比較項目 | 4 | 保留多步：每一列是不同的概念，逐列對照 | reference |  |  |  |
| 18 | Allocation Methods | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 19 | Contiguous Allocation | animated | 標示 | 分步圖，每一步加入或標示一個元素 | 2 | 保留多步：機制的過程，一步一個動作 | figure |  |  |  |
| 20 | Contiguous Allocation 的優缺點 | animated | 出現 | 先講 directory entry 與優點，再逐一揭曉兩個問題 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | reference |  |  |  |
| 21 | Extent | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 22 | Linked Allocation | animated | 移動、成長、數值 | 分步圖：畫出指標，標記移到下一個 block（appear、move） | 6 | 保留多步：讀出一個 block 才知道下一個，次數本身就是重點，最後一步是反例 | figure | jeep 的 5 個 block：start 9、end 25 | 課本例題的編號，不是實際執行 | start 9 → 讀 block 9 得 next 16 → 讀 block 16 得 next 1 → 讀 block 1 得 next 10 → 讀 block 10 得 next 25 → 讀 block 25 得 next -1，結束；最後一步 block 1 損壞，next 10 跟著遺失 |
| 23 | Linked Allocation 的問題 | animated | 出現 | 問題逐一說明 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |  |  |  |
| 24 | FAT：把所有指標集中在一張表 | animated | 移動、成長、出現 | 分步圖：標記在 FAT 中移動，每查一格就多知道一個 block（move、appear） | 5 | 保留多步：查出的值就是下一步要查的格子 | figure | 同一個 jeep 改用 FAT：directory 記錄 start 9 | 課本例題的編號，不是實際執行 | start 9 → FAT 第 9 格得 16 → 第 16 格得 1 → 第 1 格得 10 → 第 10 格得 25 → 第 25 格為 EOF，結束，沒有讀取任何 data block |
| 25 | Q2．FAT 主要改善了 linked allocation 的哪一個問題？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 26 | Indexed Allocation | animated | 出現 | 分步圖，每一步加入或標示一個元素 | 1 | 只有一步 | figure |  |  |  |
| 27 | Indexed Allocation 的優缺點 | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 28 | Index Block 不夠大時 | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |  |  |  |
| 29 | Combined Scheme：UNIX Inode | animated | 移動、成長、出現 | 分步圖：標記往下移一格，接著依序畫出經過的 index 與 data（move、appear） | 3 | 保留多步：每一步多一層 index | figure | Block 4 KB、指標 4 bytes 的 inode，依序走 direct、single、double、triple 指標 | 課本例題的設定；12 個 direct pointer 與每個 index block 1024 個指標以 ext2 映像檔和 debugfs 確認，輸出在 NOTES | direct：0 層 index，12 乘以 4 KB = 48 KB → single indirect：多讀 1 個 index block，1024 乘以 4 KB = 4 MB → double indirect：多讀 2 個，4 GB → triple indirect：多讀 3 個，4 TB |
| 30 | 32 位元的 file pointer 只能表示 4 GB | static: 只有一句結論與它的計算，沒有可以拆開的步驟 |  |  | 0 |  | statement |  |  |  |
| 31 | Q3．依下表的設定，single indirect 能多表示多少資料？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 32 | 小結：三種 Allocation 的異同 | animated | 出現 | 逐列揭示，一列一個比較項目 | 3 | 保留多步：每一列是不同的概念，逐列對照 | reference |  |  |  |
| 33 | Free-Space Management | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 34 | Bit Vector | animated | 標示 | 分步圖，每一步加入或標示一個元素 | 1 | 只有一步 | figure |  |  |  |
| 35 | 1 TB 磁碟的 Bitmap 有多大 | animated | 出現 | 逐列揭示表格的值 | 4 | 保留多步：步驟有先後或因果，順序本身就是重點 | textbook |  |  |  |
| 36 | 另外三種方法 | animated | 出現 | 三種方法逐一說明 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |  |  |  |
| 37 | Bit Vector 與 Linked List 的比較 | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 38 | File system 用管理檔案的方式管理空間 | static: 只有一句結論與它的對應關係，沒有可以拆開的步驟 |  |  | 0 |  | statement |  |  |  |
| 39 | Q4．依下表的設定，bit vector 需要多少空間？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 40 | 小結：Free-Space 管理方法的異同 | animated | 出現 | 逐列揭示，一列一個比較項目 | 4 | 保留多步：每一列是不同的概念，逐列對照 | reference |  |  |  |
| 41 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  |  | 0 |  | bento |  |  |  |
| 42 | File System Implementation | static: 結尾頁，只有本份重點與下一份簡報 |  |  | 0 |  | end |  |  |  |

## 過程頁

- 第 22 張：讀取 jeep 的 5 個 block。每一步收到一個 block 編號，讀出那個 block，交出它的 next，也就是下一步的編號。失敗情況是 block 1 損壞，next 一起遺失。例子是課本的編號，不是實際執行。
- 第 24 張：同一個檔案改用 FAT。Directory 的 start 9 是第一個 index，查到的 next 是下一個 index，遇到 EOF 停止。例子是課本的編號，不是實際執行。
- 第 29 張：四種指標依序多經過 0、1、2、3 層 index block。12 個 direct pointer 與每個 index block 1024 個指標，以 ext2 映像檔和 debugfs 確認，輸出在 NOTES。
