# Mass Storage System 講稿

每張投影片列出 note 欄各步驟的重點，再接講稿。對應課本為 Operating System Concepts 第 9 版第 10 章。第 11 到 15 張的動畫每按一下移動一次，note 欄已列出每一步的移動量，這裡不再重複。

## 第 1 張　Mass Storage System

講稿：File System Implementation 把檔案對應到 block，這份簡報往下一層，看磁碟本身如何存放與排程這些 block。

## 第 2 張　學習目標

講稿：第二個目標的 disk scheduling 計算是重點，後面有五段動畫逐步示範。

## 第 3 張　Disk Structure（章節頁）

講稿：先看磁碟對 OS 呈現的樣子。

## 第 4 張　Logical Block（定義）

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：OS 看到的是一維陣列，由 disk controller 負責把編號對應到實際的 cylinder、track、sector。

## 第 5 張　每條 Track 的 Sector 數

講稿：兩種做法都要維持固定的 data rate。CLV 讓每條 track 密度一樣、改變轉速，CAV 固定轉速、讓內圈密度變高。

- 好處與代價是一組取捨：CLV 用存取速度換容量，磁頭移到另一圈時要等馬達加速或減速；CAV 用容量換存取速度，轉速固定，但外圈的空間沒有用滿。
- 所以從頭讀到尾的光碟用 CLV，跳著讀的硬碟用 CAV。

被問到時：

- 現代硬碟是折衷的 zoned bit recording：轉速固定，但磁碟分成幾個 zone，外圈的 zone 放比較多 sector。課本把硬碟歸成 CAV 是簡化的說法。

## 第 6 張　Disk I/O

Note：
- 步驟 2：OS 只和 host controller 溝通。

講稿：命令從 host controller 經過 bus 送到磁碟內建的 disk controller。

## 第 7 張　小結：Disk Structure

講稿：

- 磁碟對 OS 來說是一排 logical block，實際位置由磁碟自己對應。

## 第 8 張　Disk Scheduling（章節頁）

講稿：Disk scheduling 決定 queue 中 request 的服務順序。

## 第 9 張　Disk Access Time 的三個組成

講稿：三個組成中，seek time 通常最長，也是 OS 排程能夠改善的部分。

## 第 10 張　Disk Bandwidth（定義）

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Bandwidth 越高越好，縮短 seek time 可以同時改善 access time 與 bandwidth。

## 第 11 張　以磁頭移動的 cylinder 數比較演算法

講稿：先把例子說清楚：範圍 0 到 199、磁頭在 53、queue 有 8 個 request。接下來五張都用同一組資料。

## 第 12 張　FCFS：依到達順序服務

講稿：圖的橫軸是 cylinder，每往下一列代表一次移動，右上角累計總移動量。FCFS 公平但來回擺盪，共 640。

## 第 13 張　SSTF：先服務最近的 Request

講稿：SSTF 類似 CPU scheduling 的 SJF，服務順序是 65、67、37、14、98、122、124、183，總移動量降到 236，但會 starvation。

## 第 14 張　SCAN：從一端掃到另一端

講稿：像電梯一樣先往一個方向走到底再回頭。注意第 3 步即使 0 沒有 request 也要走到盡頭。

## 第 15 張　C-SCAN：只在一個方向服務

講稿：只在往 199 的方向服務，到盡頭後直接跳回 0。虛線就是跳回的那一段，途中不服務。382 包含跳回的 199，有些題目不計入，作答時要看題目的定義。

## 第 16 張　C-LOOK：只走到最後一個 Request

講稿：與 C-SCAN 相比，不走到盡頭，只走到這個方向最後一個 request，再跳回最小的 request。

## 第 17 張　六種演算法的總移動量

講稿：整理前面五段動畫，另外補上 LOOK：先往 0 的方向，但只走到 14 就回頭，共 208。

## 第 18 張　選擇 Disk Scheduling 演算法

動畫：各演算法逐一說明特性。

講稿：沒有一種永遠最好。最後一列提醒 file allocation 也會影響磁頭移動。

## 第 19 張　Q1．依下表的條件使用 SSTF，磁頭總共移動多少個 cylinder？

講稿：答案是 90。

## 第 20 張　Q2．哪一個演算法可能讓遠處的 request 一直等不到服務？

講稿：答案是 SSTF。

## 第 21 張　小結：Disk Scheduling 演算法的異同

講稿：

- 同一組 queue 比總移動量：目的都是縮短 seek time。
- SSTF 移動量小但可能 starvation；SCAN 一類以掃描的順序避免 starvation。

## 第 22 張　Disk Management（章節頁）

講稿：接著看磁碟在使用前後需要的管理工作。

## 第 23 張　Disk Formatting 的三個步驟

講稿：第一步由製造商完成，後兩步由 OS 完成。

## 第 24 張　ECC（定義）

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：ECC 讓 controller 發現 sector 的資料錯誤，這也是 bad block 被發現的方式。

## 第 25 張　從磁碟開機

動畫：分步圖。上方是 ROM 與記憶體，下方是 boot disk。每一步把磁碟上的一段程式讀入記憶體，由它執行下一步。

講稿：

- 開始：電源打開時，記憶體中沒有可以執行的程式，所以 CPU 從 ROM 的固定位置開始執行 bootstrap，檢查並初始化硬體。
- 第 1 次點擊：bootstrap 不認識 file system，只會讀第一個 sector，也就是 MBR，其中有 boot code 與 partition table。最後兩個 bytes 是 55 AA 才視為可以開機，否則嘗試下一個裝置，都沒有時顯示錯誤。
- 第 2 次點擊：boot code 查 partition table，找到標示為 active 的 partition。沒有時顯示錯誤並停止。
- 第 3 次點擊：讀入這個 partition 的第一個 sector，也就是 boot sector。
- 第 4 次點擊：boot sector 的程式載入 kernel。Kernel 開始執行後，初始化 driver、掛載 file system，再建立第一個 process。

來源：流程依課本 Windows 開機的例子，這張沒有真實執行的 terminal，原因寫在 OUTLINE。2026-12-14 在 Debian 13 用 `sfdisk` 在一般檔案 disk.img 中建立兩個 partition，並把第二個設為 bootable，`xxd -s 446 -l 66 disk.img` 顯示第一筆以 00 開頭，第二筆以 80 開頭，也就是 active，最後兩個 bytes 是 55 aa。

被問到時：

- 現在的電腦還使用 MBR 嗎：多數改用 UEFI 與 GPT。UEFI firmware 認得 FAT，會依 NVRAM 中的開機項目，直接從 EFI System Partition 讀取 boot loader，不執行 MBR 的 boot code，也不看 active 標示。
- 這台主機的實際情況（2026-12-14，`efibootmgr`）：BootCurrent 是 0003，對應 debian，路徑是第 1 個 GPT partition 的 `\EFI\debian\shimx64.efi`。`lsblk` 顯示同一個 PARTUUID 的 partition 是 EFI System，掛載在 /boot/efi。`/proc/cmdline` 的 BOOT_IMAGE 是 /vmlinuz-6.12.63+deb13-amd64，PID 1 是 systemd。
- Linux 使用 MBR 時：GRUB 太大，放不進 446 bytes，MBR 中只有第一段，由它載入其餘部分。GRUB 的第一段不查 active 標示。
- ROM：現在多為可以更新的 flash，但仍稱為 firmware 或 ROM。
- Boot block、boot partition：有 boot partition 的磁碟稱為 boot disk 或 system disk，完整的 bootstrap 放在磁碟固定位置的 boot block。

## 第 26 張　Sector Sparing：以備用 Sector 取代 Bad Block

動畫：分步圖。OS、disk controller 與磁碟一直留在畫面上，每一步出現一個要求、判斷或回報。

講稿：

- 開始：OS 要求讀取 block 87，controller 讀出資料與 ECC。
- 第 1 次點擊：controller 重新計算 ECC 並比對。錯誤不多時可以更正，這稱為 soft error。這裡無法更正，是 hard error。
- 第 2 次點擊：controller 回報錯誤，OS 沒有拿到資料。
- 第 3 次點擊：下次開機時，執行特殊指令，要求 controller 以 spare sector 取代 block 87。控制權在 controller，它記住新的位置。
- 第 4 次點擊：替換只換了位置，原本的資料救不回來，所以要從備份寫回，實際寫入的是 spare sector。
- 第 5 次點擊：之後 OS 照樣讀取 block 87，由 controller 轉換位置。

來源：流程依課本的 sector sparing 例子，block 編號是課本的例子。這張沒有真實執行，原因寫在 OUTLINE。

被問到時：

- 現在的磁碟：通常不必等到重新開機。磁碟把讀取失敗的 sector 標為 pending，下次寫入時自動改用 spare。SMART 的 Reallocated Sector Count 與 Current Pending Sector 記錄這些數量，讀取時需要 root 權限，這裡沒有實測。
- 對 disk scheduling 的影響：spare 若在別的 cylinder，OS 依編號安排的順序就不準確。因此磁碟在每個 cylinder 保留一些 spare sector，另外有 spare cylinder，替換時優先使用同一個 cylinder 的。
- Sector slipping：另一種做法，把 bad block 到 spare 之間的 sector 依序往後移一格，下一張會比較。

## 第 27 張　處理 Bad Block 的兩種方式

講稿：Sector slipping 是把 bad block 之後的 sector 全部往後挪一格，空出位置。

## 第 28 張　Swap Space 放在哪裡

講稿：Swap space 是 virtual memory 用來擴充主記憶體的磁碟空間。放在 raw partition 比較快，但大小固定。

## 第 29 張　Swap Space 的配置方式

動畫：依時代逐一說明配置方式。

講稿：趨勢是越晚配置、配置越少。Text segment 可以從原本的檔案重新讀入，所以不必放進 swap space。

## 第 30 張　小結：Disk Management

講稿：

- 磁碟能用之前要先格式化，用了以後要處理壞掉的 block，還要留空間給 swap。

## 第 31 張　RAID（章節頁）

講稿：最後看用多顆磁碟提高可靠度與效能的 RAID。

## 第 32 張　RAID（定義）

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：磁碟便宜之後，用多顆磁碟換取可靠度與效能變得划算。

## 第 33 張　四顆磁碟的三種排法

講稿：同樣四顆磁碟，RAID 0 全部拿來放資料，RAID 1 一半放複本，RAID 5 每列一個 parity，且 parity 輪流放。

## 第 34 張　RAID 各等級的比較

Note：
- 開始時：額外空間以 data 磁碟數為基準計算，例如 3 顆 data 加 1 顆 parity 為 33%。
- 步驟 1：N 顆磁碟的讀寫頻寬都提高為 N 倍。
- 步驟 3：RAID 2 可偵測兩個 bit 的錯誤，但只能更正一個。
- 步驟 4：Controller 能判斷哪個 sector 讀錯，1 個 parity bit 就足以還原。RAID 4 不必從多顆磁碟重組 block，throughput 較高。

講稿：逐列揭曉。RAID 3 到 RAID 5 的額外空間都比 RAID 1 與 RAID 2 少。

## 第 35 張　RAID 5 寫入一個 Block

講稿：讀取時 N 顆磁碟都能服務，頻寬為 N 倍。寫入時方法 2 只需要 4 次 I/O，所以 write bandwidth 是 N 除以 4。

## 第 36 張　RAID 0+1 與 RAID 1+0

講稿：兩種都結合 striping 與 mirroring，差在順序。RAID 1+0 的每一對 mirror 各自容錯，所以多顆磁碟故障時較可靠。

## 第 37 張　Q3．依下表的設定組成 RAID 5，可以存放多少資料？

講稿：答案是 6 TB。

## 第 38 張　小結：RAID 的兩種備援方式

講稿：

- RAID 都用多顆磁碟組成一個儲存空間，差別在怎麼備援。
- Mirroring 空間代價大但寫入簡單；parity 省空間，但每次寫入都要更新 parity。

## 第 39 張　重點整理

講稿：Disk scheduling 的數字最常考，其餘各格對應一個章節。

## 第 40 張　Mass Storage System（結尾）

講稿：下一份 I/O Systems 說明 CPU 如何與磁碟及其他裝置溝通。
