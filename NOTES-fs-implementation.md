# File System Implementation 講稿

每張投影片列出 note 欄各步驟的重點，再接講稿。對應課本為 Operating System Concepts 第 9 版第 12 章。

## 第 1 張　File System Implementation

講稿：File System Interface 說明了使用者看到的檔案與 directory，這份簡報說明它們在磁碟上如何存放與管理。

## 第 2 張　學習目標

講稿：三個目標分別對應三章。第二個目標包含 inode 可表示的檔案大小計算，是常見的計算題。

## 第 3 張　File-System Structure（章節頁）

講稿：先看 file system 的分層，再看開檔與讀檔時用到的資料結構。

## 第 4 張　Block 與 Sector

Note：
- 步驟 1：例如 block 為 4 KB 時，一個 block 由 8 個 512 bytes 的 sector 組成。
- 步驟 3：前一份簡報 File System Interface 談的是第一個介面，這份談第二個。

講稿：Block 是 file system 讀寫的單位，sector 是磁碟的單位。

## 第 5 張　Layered File System

動畫：terminal 輸入 dd 後停住，畫面換成 OS 內部，每次點擊進入下一層，上方是這一層收到的資料，中間是它查詢的資料結構，下方是結果。結果移到上方，成為下一層收到的資料。最後回到 terminal，輸出才出現。

講稿：先看檔案本身，ls 的第一欄是 inode 編號。接著輸入 dd，跳過 90 個 100 bytes，也就是從第 9000 byte 開始讀 100 bytes。按下 Enter 後沒有立刻看到輸出，因為 OS 正在處理。Logical file system 找到 inode、檢查權限，再用 block 大小算出 logical block 2（涵蓋第 8192 到 12287 byte）。Block 大小是建立 file system 時決定的，記在 superblock，這個 ext4 是 4096 bytes，所以 9000 除以 4096 得 2，餘 808，file-organization module 換成 physical block 29663278，basic file system 查 page cache，沒有才發出讀取指令，I/O control 換成 8 個 sector，最後由磁碟讀出 4096 bytes。資料逐層傳回後，dd 只取其中 100 bytes 印出。分層的好處是同一套 I/O control 與 basic file system 可以給多種 file system 共用。

數字來源：2026-12-14 在 Debian 13、ext4（block 為 4 KB）上實際執行的輸出，block 對應由 filefrag -v 取得，其他檔名與 page cache 中的 block 是示意。report.txt 有 120 行，每行 100 bytes。Sector 編號由 block 編號乘以 8 算出，從這個 volume 的開頭算起。Page cache 中沒有這個 block 是示意的情況，檔案剛寫入或剛讀過時會直接從 page cache 取得，不必讀磁碟。

## 第 6 張　開機：誰從哪個 Partition 載入誰

動畫：「步驟」與「誰在執行」兩欄一開始就在，每次點擊揭示一列讀的位置與交出的結果；第 4 次點擊同時出現結論。

講稿：

- 開始：這是一台 Debian 13 虛擬機的磁碟，300 GB，用 GPT 分割成三個 partition：sda1 是 EFI System partition，sda2 是 /boot，sda3 是 LVM，裡面放 root file system。開機是一場接力，每一棒讀磁碟的一個地方，再把下一棒載入記憶體。
- 第 1 次點擊：UEFI firmware 先讀 sector 1 的 GPT header。Sector 0 是為了相容舊系統留下的 protective MBR，結尾是 55aa。GPT header 的 CRC32 正確才讀後面的 partition 清單，損壞時改讀磁碟最後一段的備份 GPT。清單裡找到 type 是 EFI System 的 sda1，載入上面的 boot loader。sda1 就是這台機器的 boot control block：課本說 boot control block 是 partition 的第一個 block，UEFI 把這個角色交給一整個 EFI partition。
- 第 2 次點擊：boot loader 讀 sda2 的 ext4，找到 kernel 與 initrd 載入記憶體，然後把控制權交給 kernel。initrd 是開機初期用的小型 file system，裡面有 kernel 讀 sda3 時需要的工具，例如 LVM。
- 第 3 次點擊：kernel 要執行第一個程式，但程式在 sda3，所以先 mount sda3 的 root file system，再依路徑找到 systemd。這一步怎麼在 file system 裡找，下一張放大。
- 第 4 次點擊：systemd 以 PID 1 執行，再啟動其他服務。結論：sda1 只放 boot loader，sda2 只放 kernel 與 initrd，其餘的 OS 都在 sda3。

被問到時：

- 為什麼 /boot 要另外切一個 partition：sda3 用了 LVM，boot loader 不一定讀得懂，kernel 放在 boot loader 一定讀得到的普通 ext4。

數字來源：2026-12-16 在 Debian 13 主機（QEMU 虛擬磁碟，UEFI）上查得：`lsblk`、`fdisk -l /dev/sda`、`dd` 讀 sector 0、root file system 的 `dumpe2fs -h`、`debugfs -R "ls -l /"`、`readlink -f /sbin/init`、`ls -i` 與 `filefrag -v`。Boot loader 的檔名與 kernel 檔名沒有查，圖上不寫。

## 第 7 張　Kernel 在 Root File System 找到 systemd

動畫：上方是整顆磁碟的配置圖，以及 sda3 裡 root file system 的配置。每次點擊先在圖上標出這一步讀的位置，再顯示讀到的內容，最後是交給下一步的結果。

講稿：

- 開始：接續上一張的第 3 步，kernel 已在記憶體中，要找的 systemd 在 sda3 的 root file system。
- 第 1 次點擊：kernel 要 mount root file system，先讀它的 superblock，也就是 partition control block：block 大小 4096 bytes，總共 76827648 個 block、46259688 個可用，19210240 個 inode、18293264 個可用。Magic number 不是 0xEF53 或讀不到時無法 mount，開機在這裡停止。
- 第 2 次點擊：root directory 固定是 inode 2，directory 就是課本的 directory structure。讀出 inode 2 的 data block，裡面是 directory entry：每個檔名對應一個 inode 號碼，例如 etc 是 2228225、home 是 655361。/sbin/init 是 symbolic link，指到 /usr/lib/systemd/systemd，kernel 由 usr、lib、systemd 一層一層往下找。
- 第 3 次點擊：找到 systemd 的 inode 3023798，這就是它的 FCB：大小 133504 bytes，用 33 個 block，extent 0 記錄 logical block 0 到 32 放在 block 23249728 開始的連續 33 個 block。Kernel 也在這裡檢查它是可執行的一般檔案。
- 第 4 次點擊：讀出這 33 個 block，kernel 把它當作第一個 process 執行，PID 是 1。找不到可執行的 init 時，kernel 會 panic。四種 on-disk 結構在這兩張中都用到了，下一張把它們整理成表。

數字來源：2026-12-16 在 Debian 13 主機（QEMU 虛擬磁碟，UEFI）上查得：`lsblk`、`fdisk -l /dev/sda`、`dd` 讀 sector 0、root file system 的 `dumpe2fs -h`、`debugfs -R "ls -l /"`、`readlink -f /sbin/init`、`ls -i` 與 `filefrag -v`。Boot loader 的檔名與 kernel 檔名沒有查，圖上不寫。

## 第 8 張　On-Disk 結構

動畫：四種結構逐一說明。

講稿：四種結構的範圍由大到小：partition、file system、檔案。UFS 與 NTFS 的名稱只是對照，重點在每種結構記錄的內容。

## 第 9 張　In-Memory 結構

動畫：四種結構逐一說明。

講稿：這四種結構在 mount 或開檔時建立，目的是避免每次都讀磁碟。後兩種就是前一份簡報的兩層 open-file table。

## 第 10 張　open() 與 read() 的流程

動畫：terminal 輸入指令後停住，畫面換成 OS 內部，左側的索引把結構分成 open() 與 read() 兩組。每次點擊進入下一個結構，上方是收到的資料，下方是結果，結果再成為下一步收到的資料。open() 完成後回到 terminal 顯示回傳值，接著進入 read()，最後 terminal 顯示其餘的輸出。

講稿：

- 開始：先看檔案，owner 是 uid 1000，權限是 rw-r-----，執行 demo 的也是 uid 1000。
- 第 1 次點擊：demo 依序呼叫 open()、chmod()、read() 與第二次 open()，strace 會列出每個 system call 與回傳值。第一個 open() 還沒有回傳，現在進入 OS 內部。
- 第 2 次點擊：OS 在 directory 中逐一比對檔名，找到 grades.txt。Directory entry 只記錄檔名與 inode 號碼 3415197，FCB 本身還在磁碟上。
- 第 3 次點擊：由號碼算出 inode 在磁碟上的位置。號碼從 1 起算，所以先減 1 得到 3415196。這個 file system 每個 block group 有 8192 個 inode，3415196 = 416 × 8192 + 7324，所以在 group 416 的第 7324 個。Group descriptor 記錄 group 416 的 inode table 從 block 13631520 開始；一個 4 KB 的 block 放 16 個 256 bytes 的 inode，7324 = 457 × 16 + 12，所以在 block 13631520 + 457 = 13631977 的第 12 個，offset 12 × 256 = 3072 bytes。讀出這 256 bytes，inode 就進了記憶體，裡面有 owner、權限位元、size 與 block 的位置，後面幾步都用這份。
- 第 4 次點擊：FCB 記錄 owner、group 與三組權限位元。呼叫者的 uid 等於 owner，所以只看 owner 的 rw-，要求的是讀取，檢查通過。如果不符合，open() 在這裡回傳錯誤，兩張 table 都不會新增 entry。
- 第 5 次點擊：檢查通過，才在 system-wide open-file table 新增 entry，記錄這個 FCB。開啟方式是 read，交給下一步。
- 第 6 次點擊：0、1、2 已經是 stdin、stdout、stderr，所以新的 entry 放在編號 3，這個編號就是 fd。開啟方式 read 記在這裡，因為每個 process 可以用不同方式開啟同一個檔案。
- 第 7 次點擊：open() 回傳 3。demo 接著把檔案權限改成 000，再呼叫 read()，請聽眾先猜結果。
- 第 8 次點擊：read() 收到的是 fd，不是檔名，所以不再搜尋 directory，也不再檢查檔案權限，直接由兩張 table 找到 FCB。
- 第 9 次點擊：FCB 除了權限，也記錄檔案每個 block 在磁碟上的位置。剛 open() 的檔案 offset 是 0，落在檔案的 block 0；grades.txt 只有 25 bytes，整個檔案都在這一個 4 KB 的 block 裡，FCB 記錄它在磁碟的 block 38583120。讀出這個 block 後取前 9 bytes，也就是 alice 87 和換行字元。FCB 怎麼記錄這些位置（ext4 用 extent，課本的 UNIX inode 用 direct 與 indirect pointer）在後面的 allocation methods 說明。
- 第 10 次點擊：read() 回傳 9，代表讀到 9 bytes。重新 open() 同一個檔案時會再檢查一次權限，這時權限是 000，所以回傳 -1 EACCES，沒有得到 fd。

Inode 位置的數字來源：2026-12-16 在同一個 file system 上查得。`dumpe2fs -h` 給出 block 4096 bytes、每個 group 8192 個 inode、inode 256 bytes；`dumpe2fs` 給出 group 416 的 inode table 位於 block 13631520 到 13632031；`debugfs -R "imap <3415197>"` 給出 group 416、block 13631977、offset 0x0c00（3072），與算出的結果相同；`debugfs -R "stat <3415197>"` 給出 Size 25 與 EXTENTS (0):38583120。

數字來源：2026-12-14 在 Debian 13（Linux 6.12.63）、ext4 上以 uid 1000 實際執行的輸出，指令是 `ls -n grades.txt` 與 `strace -e open,chmod,read ./demo`（strace 6.13）。Inode 編號由 `ls -i grades.txt` 取得，block 編號由 `filefrag -v grades.txt` 取得。grades.txt 有 25 bytes，內容是 alice 87、bob 92、carol 78 三行。Directory 只畫出其中三個檔名，system-wide table 的其他 entry 以 ... 表示，stdin、stdout、stderr 是一般程式啟動時的情況。

demo.c 以 `gcc -static -w -o demo demo.c` 編譯，主要內容如下。glibc 的 open() 在 strace 中會顯示為 openat()，因此這裡用 syscall(SYS_open, ...) 直接呼叫 open：

```c
#define open(p, f) (int)syscall(SYS_open, p, f)
char buf[9];
int fd = open("grades.txt", O_RDONLY);
chmod("grades.txt", 0);
read(fd, buf, 9);
open("grades.txt", O_RDONLY);
```

被問到時：

- 開啟方式記在哪裡：投影片依課本的模型，記在 per-process table，和前一份簡報的兩層 open-file table 相同。Linux 把它記在每次 open() 建立的 open file description。
- 開啟之後再把檔案改成 000，原本的 fd 仍然可以讀，重新 open() 才會得到 Permission denied（2026-12-14 在 Debian 13 實測）。read() 只確認這個 fd 當初是以可讀的方式開啟。
- EBADF：fd 不存在，或當初只以寫入的方式開啟，read() 會回傳 EBADF。這是檢查 fd，不是檢查檔案權限（2026-12-14 在 Debian 13 實測兩種情況）。
- Offset：每次開啟都有自己的讀寫位置，剛開啟時是 0，讀完 9 bytes 後變成 9，所以下一次 read() 從 bob 92 開始。Linux 把它放在 system-wide table 的 entry，課本的 per-process table 也可能記錄 file pointer。
- Page cache：read() 會先查 page cache，資料已在記憶體中就不必讀磁碟。這次執行沒有量測資料是否來自 page cache，投影片只畫出 FCB 指到的 block。
- Directory 的 execute 權限：路徑上的每一層 directory 都要有 execute 權限，才能往下搜尋，否則 open() 同樣回傳 EACCES，和檔案本身的權限無關（2026-12-14 在 Debian 13 實測）。

## 第 11 張　建立檔案的步驟

講稿：三個步驟依序出現。Directory 先在記憶體中修改，這時檔案尚未關閉，其他 process 就已經看得到它，之後 OS 再寫回磁碟。寫回磁碟不是由 close() 觸發。

## 第 12 張　VFS（定義）

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：VFS 讓不同 file system 對上層看起來一樣，程式不必知道檔案在哪一種 file system。

## 第 13 張　VFS 的架構

動畫：由上往下逐層畫出：system call、VFS、各個 file system 與裝置。

講稿：最上層是一組系統呼叫，VFS 依 partition 轉給 ext4、FAT32 或 NFS client，最後到不同的裝置或網路。

## 第 14 張　Linux VFS 的四種物件

動畫：四種物件逐一說明。

講稿：Inode object 與 file object 的差別，對應 FCB 與 open-file table entry 的差別。

## 第 15 張　Directory 的實作方式

講稿：Linear list 簡單但慢，hash table 搜尋快，代價是 collision 與固定大小。

## 第 16 張　Q1．UNIX 的 inode 屬於哪一種 on-disk 結構？

講稿：答案是 file control block。容易和 superblock 混淆，superblock 是 partition control block。

## 第 17 張　小結：File-System Structure

講稿：

- 磁碟上的結構長期保存，記憶體中的結構在 mount 與開啟檔案時建立。

## 第 18 張　Allocation Methods（章節頁）

講稿：Allocation method 決定一個檔案的 block 放在磁碟的哪裡，共有三種。

## 第 19 張　Contiguous Allocation

講稿：步驟 1 說明 directory 只記起點與長度。步驟 2 與 3 是它的兩個問題：檔案無法變大，以及 external fragmentation：空的 block 共 7 個，最長的連續空間卻只有 4 個，放不下需要 5 個連續 block 的檔案。

## 第 20 張　Contiguous Allocation 的優缺點

動畫：先講 directory entry 與優點，再逐一揭曉兩個問題。

講稿：兩個問題各有對應的解法：compaction 與 extent。

## 第 21 張　Extent（定義）

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Extent 是 contiguous allocation 的改良，檔案由幾段連續空間組成。

## 第 22 張　Linked Allocation

講稿：

- 步驟 1：先看 directory entry，它只記錄 start 9 與 end 25。每個 block 除了資料，還存放 next。
- 步驟 2 到 5：每讀出一個 block，才知道下一個在哪裡。要讀第 4 個 block，前面 3 個都要先讀，總共 4 次 disk I/O。
- 步驟 6：block 25 的 next 是 -1，檔案到此結束。
- 步驟 7：反例。Block 1 損壞，next 一起遺失，從 start 讀不到後面的 block。

數字來源：課本（Silberschatz）linked allocation 的例子，不是實際執行的輸出。

被問到時：

- 步驟 7 的 directory 還記得 end 25，所以 block 25 找得到，但沒有任何地方記錄 block 10，中間的內容接不起來。課本提到的補救方式是 doubly linked list，或在每個 block 存放檔名與相對編號，兩者都要付出額外空間。
- 步驟 5 的 4 次 disk I/O 假設這些 block 都不在記憶體中。

## 第 23 張　Linked Allocation 的問題

動畫：問題逐一說明。

講稿：0.78% 來自 4 除以 512。以 cluster 為單位可以降低比例，代價是 internal fragmentation。

## 第 24 張　FAT：把所有指標集中在一張表

講稿：

- 步驟 1：directory 只記錄 start 9。FAT 每個 block 對應一個 entry，內容是下一個 block 的編號。
- 步驟 2 到 5：查到的值就是下一個要查的格子，右邊依序出現檔案的 block。
- 步驟 6：查到 EOF，檔案結束。5 個 block 的位置都由查表得到，沒有讀取任何 data block，所以 FAT 快取在記憶體時 random access 變快。

數字來源：沿用第 22 張課本例子的編號，不是實際執行的輸出。

被問到時：

- 找第 n 個 block 仍然要在表中走 n 步，只是每一步不必讀磁碟。
- 真正的 FAT file system 以 cluster 為單位，entry 的寬度隨版本不同：FAT12 是 12 位元，FAT16 是 16 位元，FAT32 的 entry 佔 32 位元，其中 28 位元用來存編號。第 0 與第 1 格保留，第一個 data cluster 的編號是 2，所以實際的檔案不會用到第 1 格。
- 沒有使用的 block，entry 的值為 0。
- FAT 通常存兩份，其中一份損壞時可以用另一份復原。

## 第 25 張　Q2．FAT 主要改善了 linked allocation 的哪一個問題？

講稿：答案是 B。

## 第 26 張　Indexed Allocation

講稿：Index block 像一個陣列，讀第 n 個 block 只要查第 n 格。-1 代表還沒使用的 entry。

## 第 27 張　Indexed Allocation 的優缺點

講稿：缺點集中在 index block 本身：佔空間，而且大小難以決定。下一張是 index block 不夠大時的三種做法。

## 第 28 張　Index Block 不夠大時

講稿：Linked scheme 把 index block 串起來，multilevel 用多層 index，combined scheme 把兩者混合，UNIX inode 就是這種。

## 第 29 張　Combined Scheme：UNIX Inode

講稿：先說明假設：block 4 KB、指標 4 bytes，一個 index block 存 1024 個指標。

- 步驟 1：inode 有 15 個指標，前 12 個直接指向 data block，共 48 KB。小檔案只用 direct pointer，不必多讀 index block。
- 步驟 2：single indirect 經過 1 個 index block，共 4 MB。
- 步驟 3：double indirect 經過 2 層，共 4 GB。
- 步驟 4：triple indirect 經過 3 層，共 4 TB。加總為 (12 + 1024 + 1024² + 1024³) × 4 KB = 4402345721856 bytes，約 4 TB。

數字來源：2026-12-14 在 Debian 13（Linux 6.12.63）以 mke2fs 1.47.2 建立 block 為 4 KB 的 ext2 映像檔，放入 5000000 bytes 的檔案，再以 debugfs 查看，不需要 root：

```text
$ mke2fs -q -t ext2 -b 4096 -d src img
$ debugfs -R 'stat /f5m' img
(0-11):973-984, (IND):985, (12-1035):986-2009, (DIND):2010, (IND):2011, (1036-1220):2012-2196
TOTAL: 1224
```

第 0 到 11 個 block 使用 12 個 direct pointer，第 12 到 1035 個共 1024 個 block 使用 single indirect，之後使用 double indirect。1221 個 data block 加上 3 個 index block，共 1224。

被問到時：

- 多讀幾個 index block，假設它們都不在 page cache 中，inode 已在記憶體中。
- Linux 的 ext2 與 ext3 使用這種結構，ext4 預設改用 extent。
- 4 TB 是指標能表示的上限，實際的 file system 可能因為其他欄位的寬度而有更小的上限，例如下一張的 file pointer。

## 第 30 張　32 位元的 file pointer 只能表示 4 GB

講稿：Inode 可以表示的大小不等於實際能用的大小，file pointer 的位元數也會限制檔案大小。

## 第 31 張　Q3．依下表的設定，single indirect 能多表示多少資料？

講稿：答案是 256 KB。可以接著請大家算 double indirect，答案是 64 MB。

## 第 32 張　小結：三種 Allocation 的異同

講稿：

- 三種方法都要回答：怎麼找到檔案的第 n 個 block。
- FAT 把 linked 的指標集中，inode 用多層 index 解決 index block 不夠大的問題。

## 第 33 張　Free-Space Management（章節頁）

講稿：最後看 file system 如何記錄哪些 block 是空的。

## 第 34 張　Bit Vector

講稿：上方數字是 block 編號，格子裡是 bit。課本的慣例是 1 表示空的 block。

## 第 35 張　1 TB 磁碟的 Bitmap 有多大

Note：
- 步驟 3：約 2.7 億個 block。
- 步驟 4：Bitmap 必須快取在記憶體中才有好的效能，32 MB 是不小的負擔。

講稿：逐列計算，答案是 32 MB。

## 第 36 張　另外三種方法

動畫：三種方法逐一說明。

講稿：重點在第三欄：每種方法都對應一種 allocation method。

## 第 37 張　Bit Vector 與 Linked List 的比較

講稿：Linked list 不需要額外空間，但要列出所有空 block 時必須逐一走訪。

## 第 38 張　File system 用管理檔案的方式管理空間

講稿：整理前兩張：管理空的 block 與管理檔案的 block 用的是同一套方法。

## 第 39 張　Q4．依下表的設定，bit vector 需要多少空間？

講稿：答案是 16 MB。磁碟大小減半，bitmap 也減半。

## 第 40 張　小結：Free-Space 管理方法的異同

講稿：

- 管理空間的方法對應管理檔案的方法：linked list 對應 linked allocation，counting 對應 contiguous allocation。

## 第 41 張　重點整理

講稿：每一格對應一個重點，inode 與 bit vector 的計算最常考。

## 第 42 張　File System Implementation（結尾）

講稿：下一份 Mass Storage System 往下一層，說明磁碟本身的結構、disk scheduling 與 RAID。
