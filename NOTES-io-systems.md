# I/O Systems 講稿

每張投影片列出 note 欄各步驟的重點，再接講稿。對應課本為 Operating System Concepts 第 9 版第 13 章。

## 第 1 張　I/O Systems

講稿：Mass Storage System 談的是磁碟本身，這份簡報說明 CPU 與 OS 如何和磁碟、鍵盤、網路卡等各種裝置溝通。

## 第 2 張　學習目標

講稿：三個目標依序對應硬體、I/O 方法，以及 kernel 與應用程式介面。

## 第 3 張　I/O Hardware（章節頁）

講稿：先看 I/O 的硬體元件。

## 第 4 張　I/O Subsystem

Note：
- 步驟 1：I/O 裝置包括磁帶、硬碟、滑鼠、搖桿、網路卡、螢幕、隨身碟。
- 步驟 3：Driver 隱藏不同 controller 之間的差異。

講稿：裝置種類越來越多，靠 device driver 讓 kernel 面對一致的介面。

## 第 5 張　I/O 裝置的分類

動畫：合併為 1 步：四類裝置的例子都只有幾個詞，逐列停頓沒有內容可講。

講稿：四類裝置的特性不同，後面的 device class 會再從程式介面的角度分類。

## 第 6 張　Port、Bus、Controller

動畫：三個名詞逐一說明並舉例。

講稿：Port 是接頭，bus 是線路加 protocol，controller 是操作它們的電子元件。

## 第 7 張　典型的 PC Bus 架構

動畫：由 CPU 與記憶體開始，依 bus 的層級逐步畫出各裝置。

講稿：從上往下看：CPU 與記憶體經由 bridge 接到 PCI bus，各種 controller 接在 bus 上，再連到實際的裝置。

## 第 8 張　I/O Port 的四個 Register

動畫：合併為 2 步：data-in 與 data-out 是一組資料暫存器，status 與 control 是一組控制暫存器。

講稿：每個 register 大小為 1 到 4 bytes。Host 讀 status 判斷裝置狀態，寫 control 下命令。

## 第 9 張　定址裝置的兩種方式

講稿：逐列比較。差別在於裝置的 register 是在獨立的 I/O 位址空間，還是對應到記憶體位址。

## 第 10 張　Q1．顯示卡要在記憶體與裝置之間搬移大量畫面資料，適合哪一種方式？

講稿：答案是 memory-mapped I/O。

## 第 11 張　I/O Methods（章節頁）

講稿：接著看 CPU 與裝置互動、傳輸資料的方法。

## 第 12 張　與裝置互動的兩種方式

講稿：Interrupt 不一定比 polling 好。I/O 很快完成時，處理 interrupt 的成本反而比較高。

## 第 13 張　CPU 與裝置的 Interrupt Handshake

講稿：六個步驟依序出現，左邊是裝置，中間是 CPU，右邊是 interrupt vector table。重點是 CPU 在每個 instruction cycle 開始時才檢查 IRQ，並且先保存狀態再跳到 handler。

## 第 14 張　Interrupt 的優先權

講稿：NMI 用於不能等待的緊急狀況，例如斷電。

## 第 15 張　由誰控制資料傳輸

講稿：Programmed I/O 由 CPU 逐一搬移，資料量大時改用 DMA。

## 第 16 張　DMA 的六個步驟

講稿：六個步驟依序出現。CPU 只在開始時設定、結束時收到一次 interrupt，中間的搬移都由 DMA controller 完成。

## 第 17 張　Q2．以 DMA 從磁碟傳輸 4 KB 資料到記憶體，CPU 何時收到 interrupt？

講稿：答案是 C 減到 0 時。

## 第 18 張　Kernel I/O Subsystem（章節頁）

講稿：Kernel 在 driver 之上提供共用的 I/O 服務。

## 第 19 張　Kernel 提供的 I/O 服務

講稿：六種服務依序出現。Disk scheduling 就是第一種服務的例子。

## 第 20 張　Buffer 與 Cache 的差異

講稿：Buffer 可能是資料唯一的一份，cache 永遠是複本。同一塊記憶體可以同時扮演兩種角色。

## 第 21 張　UNIX 把所有 I/O 裝置當成檔案

講稿：這就是 File System Interface 中 open-file table 的延伸，裝置也透過 file descriptor 存取。

## 第 22 張　Blocking 與 Nonblocking I/O

講稿：Blocking 簡單，nonblocking 讓 process 不必停下來等待。

## 第 23 張　一個 I/O Request 的生命週期

講稿：七個步驟從上往下，再從 device 回到 process。右側是命令送到裝置，左側是完成後往上回報。

## 第 24 張　I/O 影響系統效能的原因

動畫：四個原因逐一說明。

講稿：四個原因都會消耗 CPU 或 memory bus。

## 第 25 張　提升 I/O 效能的方法

講稿：五個方法分別對應上一張的原因。

## 第 26 張　Q3．多個 process 同時列印，印表機不能交錯列印，kernel 用哪一種服務處理？

講稿：答案是 spooling。

## 第 27 張　Application I/O Interface（章節頁）

講稿：最後看應用程式看到的 I/O 介面。

## 第 28 張　Kernel I/O Structure

動畫：由上往下逐層畫出：kernel I/O subsystem、driver、controller、device。

講稿：每種裝置有自己的 driver 與 controller，kernel I/O subsystem 只和 driver 溝通。

## 第 29 張　Device Class

動畫：合併為 1 步：六類裝置各只有一行簡短說明，彼此沒有先後，逐列停頓沒有內容可講。

講稿：不同 OS 的裝置分類大致相同。最後一列的 `ioctl()` 是例外的萬用介面。

## 第 30 張　Block 與 Character Device

講稿：Block device 可以 seek，character device 一次處理一個字元。

## 第 31 張　select()（定義）

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：`select()` 讓一個程式同時等待多個 socket，不必逐一 polling。

## 第 32 張　STREAMS 的結構

動畫：由 STREAM head 到 driver end 依資料流向逐步畫出。

講稿：上排 write queue 由左往右傳到裝置，下排 read queue 由右往左傳回 process，中間可以插入任意數量的 module。

## 第 33 張　Q4．程式要使用 driver 的特殊功能，又不想新增系統呼叫，應該用哪一個？

講稿：答案是 `ioctl()`。

## 第 34 張　重點整理

講稿：Polling、interrupt、DMA 的比較，以及 interrupt 與 DMA 的步驟最常考。

## 第 35 張　I/O Systems（結尾）

講稿：這份是這個系列的最後一份，可以搭配前面三份的重點整理一起複習。
