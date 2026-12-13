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

## 第 6 張　Disk I/O

Note：
- 步驟 2：OS 只和 host controller 溝通。

講稿：命令從 host controller 經過 bus 送到磁碟內建的 disk controller。

## 第 7 張　Disk Scheduling（章節頁）

講稿：Disk scheduling 決定 queue 中 request 的服務順序。

## 第 8 張　Disk Access Time 的三個組成

講稿：三個組成中，seek time 通常最長，也是 OS 排程能夠改善的部分。

## 第 9 張　Disk Bandwidth（定義）

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Bandwidth 越高越好，縮短 seek time 可以同時改善 access time 與 bandwidth。

## 第 10 張　以磁頭移動的 cylinder 數比較演算法

講稿：先把例子說清楚：範圍 0 到 199、磁頭在 53、queue 有 8 個 request。接下來五張都用同一組資料。

## 第 11 張　FCFS：依到達順序服務

講稿：圖的橫軸是 cylinder，每往下一列代表一次移動，右上角累計總移動量。FCFS 公平但來回擺盪，共 640。

## 第 12 張　SSTF：先服務最近的 Request

講稿：SSTF 類似 CPU scheduling 的 SJF，總移動量降到 236，但會 starvation。

## 第 13 張　SCAN：從一端掃到另一端

講稿：像電梯一樣先往一個方向走到底再回頭。注意第 3 步即使 0 沒有 request 也要走到盡頭。

## 第 14 張　C-SCAN：只在一個方向服務

講稿：只在往 199 的方向服務，到盡頭後直接跳回 0。虛線就是跳回的那一段，途中不服務。382 包含跳回的 199，有些題目不計入，作答時要看題目的定義。

## 第 15 張　C-LOOK：只走到最後一個 Request

講稿：與 C-SCAN 相比，不走到盡頭，只走到這個方向最後一個 request，再跳回最小的 request。

## 第 16 張　六種演算法的總移動量

講稿：整理前面五段動畫，另外補上 LOOK：先往 0 的方向，但只走到 14 就回頭，共 208。

## 第 17 張　選擇 Disk Scheduling 演算法

動畫：各演算法逐一說明特性。

講稿：沒有一種永遠最好。最後一列提醒 file allocation 也會影響磁頭移動。

## 第 18 張　Q1．依下表的條件使用 SSTF，磁頭總共移動多少個 cylinder？

講稿：答案是 90。

## 第 19 張　Q2．哪一個演算法可能讓遠處的 request 一直等不到服務？

講稿：答案是 SSTF。

## 第 20 張　Disk Management（章節頁）

講稿：接著看磁碟在使用前後需要的管理工作。

## 第 21 張　Disk Formatting 的三個步驟

講稿：第一步由製造商完成，後兩步由 OS 完成。

## 第 22 張　ECC（定義）

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：ECC 讓 controller 發現 sector 的資料錯誤，這也是 bad block 被發現的方式。

## 第 23 張　從磁碟開機

講稿：四個步驟依序出現，以 Windows 2000 的流程為例。

## 第 24 張　Sector Sparing：以備用 Sector 取代 Bad Block

講稿：四個步驟依序出現。重點是替換由 controller 完成，OS 之後照樣讀 block 87。

## 第 25 張　處理 Bad Block 的兩種方式

講稿：Sector slipping 是把 bad block 之後的 sector 全部往後挪一格，空出位置。

## 第 26 張　Swap Space 放在哪裡

講稿：Swap space 是 virtual memory 用來擴充主記憶體的磁碟空間。放在 raw partition 比較快，但大小固定。

## 第 27 張　Swap Space 的配置方式

動畫：依時代逐一說明配置方式。

講稿：趨勢是越晚配置、配置越少。Text segment 可以從原本的檔案重新讀入，所以不必放進 swap space。

## 第 28 張　RAID（章節頁）

講稿：最後看用多顆磁碟提高可靠度與效能的 RAID。

## 第 29 張　RAID（定義）

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：磁碟便宜之後，用多顆磁碟換取可靠度與效能變得划算。

## 第 30 張　四顆磁碟的三種排法

講稿：同樣四顆磁碟，RAID 0 全部拿來放資料，RAID 1 一半放複本，RAID 5 每列一個 parity，且 parity 輪流放。

## 第 31 張　RAID 各等級的比較

Note：
- 開始時：額外空間以 data 磁碟數為基準計算，例如 3 顆 data 加 1 顆 parity 為 33%。
- 步驟 1：N 顆磁碟的讀寫頻寬都提高為 N 倍。
- 步驟 3：RAID 2 可偵測兩個 bit 的錯誤，但只能更正一個。
- 步驟 4：Controller 能判斷哪個 sector 讀錯，1 個 parity bit 就足以還原。RAID 4 不必從多顆磁碟重組 block，throughput 較高。

講稿：逐列揭曉。RAID 3 到 RAID 5 的額外空間都比 RAID 1 與 RAID 2 少。

## 第 32 張　RAID 5 寫入一個 Block

講稿：讀取時 N 顆磁碟都能服務，頻寬為 N 倍。寫入時方法 2 只需要 4 次 I/O，所以 write bandwidth 是 N 除以 4。

## 第 33 張　RAID 0+1 與 RAID 1+0

講稿：兩種都結合 striping 與 mirroring，差在順序。RAID 1+0 的每一對 mirror 各自容錯，所以多顆磁碟故障時較可靠。

## 第 34 張　Q3．依下表的設定組成 RAID 5，可以存放多少資料？

講稿：答案是 6 TB。

## 第 35 張　重點整理

講稿：Disk scheduling 的數字最常考，其餘各格對應一個章節。

## 第 36 張　Mass Storage System（結尾）

講稿：下一份 I/O Systems 說明 CPU 如何與磁碟及其他裝置溝通。
