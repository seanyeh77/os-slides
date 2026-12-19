# I/O Systems：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。「變化」欄寫按一下時畫面怎麼變，從出現、標示、移動、成長、數值、輸入選一個或幾個，static 的頁面留空；最後三欄「過程：跟著的例子」「過程：資料來源（哪次執行）」「過程：每一步什麼變成什麼」只給過程頁，圖在講結果而不是過程時第一欄寫「不是過程」。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 變化（出現／標示／移動／成長／數值／輸入） | 做法 | 步數（clicks） | 多步驟分析 | 版型 | 過程：跟著的例子 | 過程：資料來源（哪次執行） | 過程：每一步什麼變成什麼 |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1 | I/O Systems | static: 封面，只有標題與副標 |  |  | 0 |  | cover |  |  |  |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  |  | 0 |  | objectives |  |  |  |
| 3 | I/O Hardware | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 4 | I/O Subsystem | animated | 出現 | 重點逐點出現 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | textbook |  |  |  |
| 5 | I/O 裝置的分類 | animated | 出現 | 分組揭示表格的值，分組見「多步驟分析」 | 1 | 只有一步 | reference |  |  |  |
| 6 | Port、Bus、Controller | animated | 出現 | 三個名詞逐一說明並舉例 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |  |  |  |
| 7 | 典型的 PC Bus 架構 | animated | 出現 | 由 CPU 與記憶體開始，依 bus 的層級逐步畫出各裝置 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | figure |  |  |  |
| 8 | I/O Port 的四個 Register | animated | 出現 | 分組揭示表格的值，分組見「多步驟分析」 | 2 | 合併為 2 步：data-in 與 data-out 是一組資料暫存器，status 與 control 是一組控制暫存器 | reference |  |  |  |
| 9 | 定址裝置的兩種方式 | animated | 出現 | 逐列揭示兩邊的值 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 10 | Q1．顯示卡要在記憶體與裝置之間搬移大量畫面資料，適合哪一種方式？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 11 | 小結：I/O Hardware | animated | 出現 | 逐列揭示，一列一個比較項目 | 3 | 保留多步：每一列是不同的概念，逐列對照 | reference |  |  |  |
| 12 | I/O Methods | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 13 | 與裝置互動的兩種方式 | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 14 | CPU 與裝置的 Interrupt Handshake | animated | 輸入、移動、標示、出現、數值 | 跟著一次執行：sum 要求讀取磁碟後繼續計算，terminal 輸入指令後進入硬體與 OS 內部，一次一個步驟，每一步的結果移到上方成為下一步的輸入，最後回到 terminal（move、mark） | 8 | 保留多步：每一步查看或改變的結構不同，順序就是重點 | figure | sum 在 CPU 5 上要求讀取 notes.txt 的 4096 bytes 後不等待，繼續計算 1 加到 300000000 | `taskset -c 5 ./sum`，2026-12-14，Debian 13（Linux 6.12.63，x86-64 VM，virtio disk）；中斷次數由 `cat /sys/kernel/irq/37/per_cpu_count` 讀出；interrupt 到達時的指令與編號 n 是示意，一般使用者看不到 | read 4096 bytes → interrupt n → interrupt n accepted（被遮蔽時保留到解除）→ state saved, interrupt n → address of the disk handler → read complete, return → next instruction: cmp，terminal 顯示 CPU 5 的磁碟 interrupt 由 297782 增加為 297783，加總 45000000150000000，讀到 4096 bytes |
| 15 | Interrupt 的優先權 | animated | 出現 | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 16 | 由誰控制資料傳輸 | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 17 | DMA 的六個步驟 | animated | 數值、標示、出現 | 分步圖，每一步標示動作的元件，並更新位址、計數 C 與兩個 buffer 的內容（value、appear） | 5 | 保留多步：機制的過程，一步一個動作 | figure | 把磁碟上的 4096 bytes 以 DMA 傳到記憶體位址 X 的 buffer | 課本例題，不是實際執行：一般使用者看不到 driver 對 DMA 的設定，這台主機的磁碟是虛擬裝置，沒有獨立的 DMA controller | 要求傳 4096 bytes → driver 設定 address X、C = 4096 → disk controller 讀入自己的 buffer（4096 bytes），發出 DMA request → DMA acknowledge，送出 1 byte → 寫入 X，address X + 1、C = 4095、buffer X 1 byte → C = 0、address X + 4096、buffer X 4096 bytes，發出一次 interrupt |
| 18 | Q2．以 DMA 從磁碟傳輸 4 KB 資料到記憶體，CPU 何時收到 interrupt？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 19 | 小結：三種 I/O 方式的異同 | animated | 出現 | 逐列揭示，一列一個比較項目 | 3 | 保留多步：每一列是不同的概念，逐列對照 | reference |  |  |  |
| 20 | Kernel I/O Subsystem | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 21 | Kernel 提供的 I/O 服務 | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 5 | 保留多步：每一步是不同的概念，各自需要解說 | focus |  |  |  |
| 22 | Buffer 與 Cache 的差異 | animated | 出現 | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 23 | UNIX 把所有 I/O 裝置當成檔案 | static: 只有一句結論與它的做法，沒有可以拆開的步驟 |  |  | 0 |  | statement |  |  |  |
| 24 | Blocking 與 Nonblocking I/O | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 25 | 一個 I/O Request 的生命週期 | animated | 輸入、移動、標示、出現、數值 | 跟著 demo 的一次 read()：terminal 輸入指令後進入 OS 內部，一次一個步驟，每一步的結果移到上方成為下一步的輸入，Block layer 佔 6 次點擊：root 的兩段從磁碟上拿起接成 ext4 看到的 volume，找到 notes.txt、量出段內距離，再放回磁碟算出磁碟上的 sector，每個算出來的數字都在圖上寫出算式；最後回到 terminal 對照兩次 read() 的時間（move、mark） | 15 | 保留多步：步驟有先後與因果，每一步查看的結構不同，順序本身就是重點；Block layer 的 6 步是一個換算的不同動作（拿起、找到、量距離、放回、相加），合併就看不出數字從哪裡來 | figure | demo 對 notes.txt 的同一段資料呼叫兩次 read()，執行前先清掉 page cache | `strace -T -s 8 -e read ./demo`，2026-12-14，Debian 13（Linux 6.12.63），ext4（4 KB block），strace 6.13；清 cache 用 `dd if=notes.txt iflag=nocache count=0 status=none`，block 由 filefrag -v 查得；root volume 的兩段由 `sudo dmsetup table` 查得，sda3 的起點由 lsblk 查得 | fd 3, 4096 bytes → notes.txt, block 0 → read block 38568951 → read block 38568951, demo waits → disk sector 323073976（308551608 = 38568951 × 8；4001792 + 205654016 + (308551608 − 195133440) = 323073976） → read 8 sectors from 323073976 → 4096 bytes in memory, interrupt → block 38568951 is ready → return 4096，terminal 顯示第一次 read() 0.000215 秒、第二次 0.000013 秒 |
| 26 | I/O 影響系統效能的原因 | animated | 出現 | 四個原因逐一說明 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | reference |  |  |  |
| 27 | 提升 I/O 效能的方法 | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | focus |  |  |  |
| 28 | Q3．多個 process 同時列印，印表機不能交錯列印，kernel 用哪一種服務處理？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 29 | 小結：Kernel I/O Subsystem | animated | 出現 | 逐列揭示，一列一個比較項目 | 4 | 保留多步：每一列是不同的概念，逐列對照 | reference |  |  |  |
| 30 | Application I/O Interface | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 31 | Kernel I/O Structure | animated | 出現 | 由上往下逐層畫出：kernel I/O subsystem、driver、controller、device | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | figure |  |  |  |
| 32 | Device Class | animated | 出現 | 分組揭示表格的值，分組見「多步驟分析」 | 1 | 只有一步 | reference |  |  |  |
| 33 | Block 與 Character Device | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 34 | select() | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 35 | STREAMS 的結構 | animated | 出現 | 由 STREAM head 到 driver end 依資料流向逐步畫出 | 2 | 保留多步：步驟有先後或因果，順序本身就是重點 | figure |  |  |  |
| 36 | Q4．程式要使用 driver 的特殊功能，又不想新增系統呼叫，應該用哪一個？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 37 | 小結：Application I/O Interface | animated | 出現 | 逐列揭示，一列一個比較項目 | 4 | 保留多步：每一列是不同的概念，逐列對照 | reference |  |  |  |
| 38 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  |  | 0 |  | bento |  |  |  |
| 39 | I/O Systems | static: 結尾頁，只有本份重點與下一份簡報 |  |  | 0 |  | end |  |  |  |

## 過程頁

### 第 14 張　CPU 與裝置的 Interrupt Handshake

- 例子：在 CPU 5 上執行 `taskset -c 5 ./sum`，要求讀取 notes.txt 的 4096 bytes 後不等待，繼續計算 1 加到 300000000（2026-12-14，Debian 13）。
- 傳遞：read 4096 bytes → interrupt n → interrupt n accepted → state saved, interrupt n → address of the disk handler → read complete, return → next instruction: cmp，terminal 顯示磁碟 interrupt 由 297782 增加為 297783，加總正確。
- 檢查與失敗：CPU 檢查 interrupt 是否被遮蔽，被遮蔽就保留到解除後再處理，寫在該步的說明文字。
- 和舊頁的差異：補上遮蔽的檢查、讀取磁碟的起因與通知 interrupt controller 處理結束。舊頁把 CPU 接受 interrupt 排在保存狀態之後，改為先接受再保存。

### 第 17 張　DMA 的六個步驟

- 沒有採用 terminal：一般使用者無法觀察 driver 對 DMA 的設定、位址與計數的變化，而且這台主機的磁碟是虛擬裝置，由裝置自己存取記憶體，沒有課本所畫的獨立 DMA controller。因此用分步圖，可量測的部分（一次讀取只有一次 interrupt）放在講稿。
- 變化：address 由 X 到 X + 1 到 X + 4096，C 由 4096 到 4095 到 0，buffer X 由空的到 1 byte 到 4096 bytes。
- 檢查與失敗：disk controller 確認資料無誤後才發出 DMA request，發生錯誤時的情況寫在講稿。
- 和舊頁的差異：補上位址與計數的設定、disk controller 自己的 buffer、DMA request 與 DMA acknowledge。Interrupt 的線不再穿過 bus。

### 第 25 張　一個 I/O Request 的生命週期

- 例子：`strace -T -s 8 -e read ./demo`，demo 對 notes.txt 的同一段資料呼叫兩次 read()，執行前先清掉 page cache（2026-12-14，Debian 13，ext4）。
- 傳遞：fd 3, 4096 bytes → notes.txt, block 0 → read block 38568951 → read block 38568951, demo waits → disk sector 323073976（308551608 = 38568951 × 8；4001792 + 205654016 + (308551608 − 195133440) = 323073976） → read 8 sectors from 323073976 → 4096 bytes in memory, interrupt → block 38568951 is ready → return 4096，terminal 顯示第一次 0.000215 秒、第二次 0.000013 秒。
- 檢查與失敗：fd 與 buffer 位址的檢查是獨立的一步，page cache 的命中與否寫在說明文字，driver 檢查 request 是否發生錯誤。
- 和舊頁的差異：補上參數檢查、wait queue 與 ready queue、DMA、錯誤檢查。新增 Block layer：driver 送出的是磁碟上的 sector 323073976，不是 volume 內的 308551608。舊頁寫由 device driver 把 process 加入等待，改為由 kernel 處理。Process 先進入 ready queue，輪到它時才執行。
