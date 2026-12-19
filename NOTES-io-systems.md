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

## 第 11 張　小結：I/O Hardware

講稿：

- CPU 透過 controller 的 register 和裝置溝通，存取 register 有兩種定址方式。

## 第 12 張　I/O Methods（章節頁）

講稿：接著看 CPU 與裝置互動、傳輸資料的方法。

## 第 13 張　與裝置互動的兩種方式

講稿：Interrupt 不一定比 polling 好。I/O 很快完成時，處理 interrupt 的成本反而比較高。

## 第 14 張　CPU 與裝置的 Interrupt Handshake

動畫：terminal 輸入指令後停住，畫面換成硬體與 OS 內部。每次點擊進入下一個步驟，上方是收到的資料，中間是這一步查看或改變的結構，下方是結果，結果再成為下一步收到的資料。最後回到 terminal 顯示輸出。

講稿：

- 開始：這個檔案列出 IRQ 37 在 12 個 CPU 上各發生幾次。只有 CPU 5 有次數，因為 IRQ 37 是 CPU 5 專用的磁碟 interrupt。
- 第 1 次點擊：taskset 讓 sum 固定在 CPU 5 執行。sum 先要求讀取 4096 bytes，不等待結果，接著把 1 加到 300000000。請聽眾先想：資料讀完時，正在計算的 CPU 怎麼知道？
- 第 2 次點擊：disk controller 讀完 8 個 512 bytes 的 sector，把狀態改為完成，並發出 interrupt request，附上 interrupt 編號 n。
- 第 3 次點擊：CPU 正在重複執行加總的四個指令。Interrupt 在第二個 add 執行時到達，CPU 先執行完這個指令，再檢查 IRQ。這時沒有遮蔽 interrupt，所以接受。
- 第 4 次點擊：下一個要執行的指令是 cmp，它的位址就在 program counter 中。CPU 把 flags、program counter 與其他 register 存入 kernel stack。
- 第 5 次點擊：編號 n 就是 interrupt vector table 的 index，不需要逐一搜尋。CPU 取得 handler 的位址後跳過去執行。
- 第 6 次點擊：handler 查出是哪個 request 完成並記錄下來，再通知 interrupt controller 這次 interrupt 處理結束。
- 第 7 次點擊：依相反順序恢復 register、program counter 與 flags，CPU 從 cmp 繼續執行。
- 第 8 次點擊：磁碟 interrupt 由 297782 增加為 297783，加總的結果仍然正確，因為狀態完整恢復。

數字來源：2026-12-14 在 Debian 13（Linux 6.12.63，x86-64 虛擬機，virtio 磁碟）上以一般使用者實際執行的輸出。`/sys/kernel/irq/37/actions` 顯示 virtio3-request，`/proc/irq/37/effective_affinity_list` 顯示 5。同一程式的各版本在這台主機上執行的每一次，次數都剛好增加 1。同時有其他程式在 CPU 5 上讀寫磁碟時，增加的次數會更多。四個指令是 `objdump -d sum` 列出的迴圈。一般使用者無法得知 interrupt 到達時正在執行哪一個指令，也無法得知編號 n，所以第二個 add 是舉例，編號以 n 表示。表格中的 0、14 是 x86 規定的編號，236 是 Linux 在 x86 上的 local timer。

sum.c 以 `gcc -O2 -w -o sum sum.c` 編譯，主要內容如下。irqs() 讀取上面那個檔案的第 6 個數字，add_up() 以迴圈加總，迴圈中以一行空的 inline assembly 防止編譯器把迴圈化簡掉：

```c
int main(void) {
  aio_context_t ctx = 0;
  struct io_event ev;
  struct iocb cb = {.aio_fildes = open("notes.txt", O_RDONLY | O_DIRECT), .aio_lio_opcode = IOCB_CMD_PREAD, .aio_buf = (long)buf, .aio_nbytes = 4096}, *list = &cb;
  syscall(SYS_io_setup, 1, &ctx);
  long before = irqs();
  syscall(SYS_io_submit, ctx, 1, &list); // starts the read and returns
  long sum = add_up(300000000);
  printf("disk interrupts on CPU 5: %ld -> %ld\n", before, irqs());
  printf("sum of 1 to 300000000: %ld\n", sum);
  syscall(SYS_io_getevents, ctx, 1, 1, &ev, 0);
  printf("read finished: %lld bytes, \"%.8s\"\n", ev.res, buf);
}
```

被問到時：

- IRQ 37 和 n 的差別：37 是 Linux 給這個 interrupt 的編號，n 是 CPU 用來查表的編號 (vector)，兩者由 kernel 對應。課本沒有區分，直接以 interrupt 編號查表。
- 保存狀態與查表的順序：課本寫 CPU 先保存狀態，再跳到 handler。x86 的硬體先讀出表格的內容，再保存 flags、program counter 與 stack pointer，最後才跳過去，其餘 register 由 handler 開頭的程式保存。兩種說法都是先保存再跳躍。
- IRQ 的傳送方式：課本畫的是一條 interrupt request line。這台主機的磁碟使用 MSI-X，裝置以寫入一個特定位址的方式發出 interrupt，訊息中就帶有編號。
- 處理期間的其他 interrupt：x86 進入 interrupt handler 時會自動遮蔽可遮蔽的 interrupt，返回時恢復 flags 才解除。
- Interrupt 和 context switch 不同：handler 借用目前 process 的時間執行，結束後直接回到原本的指令。sum 沒有因為讀取磁碟而等待，在迴圈前後加上 getrusage() 量到的 voluntary context switch 是 0 次（2026-12-14 在 Debian 13 實測 11 次）。
- 加總期間還有其他 interrupt，例如 timer，處理方式相同，只是不計入 IRQ 37。
- 其他程式看不到 interrupt 到達的時間，sum 只能從時間變長或次數增加得知。

## 第 15 張　Interrupt 的優先權

講稿：NMI 用於不能等待的緊急狀況，例如斷電。

## 第 16 張　由誰控制資料傳輸

講稿：Programmed I/O 由 CPU 逐一搬移，資料量大時改用 DMA。

## 第 17 張　DMA 的六個步驟

動畫：分步圖，每次點擊標示動作的元件，位址、計數 C 與 buffer 的內容跟著改變。

講稿：

- 開始：程式要讀取 4096 bytes，device driver 收到要求，目的地是記憶體位址 X 的 buffer。
- 第 1 次點擊：driver 設定兩個值，目的位址 X 與計數 C，並命令 disk controller 讀取磁碟。之後 CPU 就去執行其他工作。
- 第 2 次點擊：disk controller 先把資料讀進自己的 buffer，確認無誤後發出 DMA request，要求 DMA controller 搬移資料。
- 第 3 次點擊：DMA controller 取得 bus 後以 DMA acknowledge 回覆，disk controller 送出 1 byte。
- 第 4 次點擊：DMA controller 把這個 byte 寫入位址 X，位址加 1，C 由 4096 變成 4095，接著重複第 4 與第 5 步，共 4096 次。
- 第 5 次點擊：C 為 0，DMA controller 發出一次 interrupt。CPU 只參與開頭的設定與最後的 interrupt。

沒有採用 terminal 的原因：一般使用者無法觀察 DMA 的設定、位址與計數的變化，而且這台主機的磁碟由裝置自己存取記憶體，沒有課本所畫的獨立 DMA controller。步驟依課本第 13 章的六個步驟，DMA request 與 DMA acknowledge 也在同一節。Disk controller 先把資料讀入自己的 buffer 並檢查錯誤，是一般 controller 的做法，課本的六個步驟沒有列出。C = 4096 沿用前面 interrupt 那張投影片讀取的大小。

被問到時：

- 一次讀取真的只有一次 interrupt 嗎：2026-12-14 在 Debian 13（virtio 磁碟）以 `taskset -c 5 dd iflag=direct count=1` 讀取並比較前後的次數，bs=4k 與 bs=1M 各執行 3 次，每次都只增加 1 次 interrupt。1 MiB 在 `/proc/diskstats` 中是 2 個 request，仍然只有 1 次 interrupt，因為完成通知可以合併。
- 現在的硬體：PCI 裝置大多自己具有 DMA 功能 (bus mastering)，由 disk controller 直接寫入記憶體並發出 interrupt，不經過獨立的 DMA controller。設定位址與長度、搬移時不需要 CPU、完成後才發出 interrupt，這三點相同。
- 一次只搬移 1 byte 嗎：課本以 byte 說明。實際上每次搬移一個 word 或一段連續資料 (burst)，原理相同。
- Cycle stealing：DMA controller 使用 bus 時，CPU 暫時不能存取主記憶體，仍可使用 cache 中的資料。CPU 會稍微變慢，但整體仍然較快。
- 發生錯誤時：controller 在狀態中記錄錯誤並發出 interrupt，由 driver 決定重試或回報錯誤。
- 位址 X 由誰檢查：使用者程式不能直接設定 DMA，由 kernel 檢查 buffer 並換成實體位址。有 IOMMU 的主機還會限制裝置能存取的記憶體範圍。

## 第 18 張　Q2．以 DMA 從磁碟傳輸 4 KB 資料到記憶體，CPU 何時收到 interrupt？

講稿：答案是 C 減到 0 時。

## 第 19 張　小結：三種 I/O 方式的異同

講稿：

- 三種方式差在 CPU 花多少時間在等待與搬資料上。

## 第 20 張　Kernel I/O Subsystem（章節頁）

講稿：Kernel 在 driver 之上提供共用的 I/O 服務。

## 第 21 張　Kernel 提供的 I/O 服務

講稿：六種服務依序出現。Disk scheduling 就是第一種服務的例子。

## 第 22 張　Buffer 與 Cache 的差異

講稿：Buffer 可能是資料唯一的一份，cache 永遠是複本。同一塊記憶體可以同時扮演兩種角色。

## 第 23 張　UNIX 把所有 I/O 裝置當成檔案

講稿：這就是 File System Interface 中 open-file table 的延伸，裝置也透過 file descriptor 存取。

## 第 24 張　Blocking 與 Nonblocking I/O

講稿：Blocking 簡單，nonblocking 讓 process 不必停下來等待，只回傳目前能讀寫的資料，可能少於要求，沒有資料時回傳錯誤（EAGAIN）。Asynchronous I/O 不同，呼叫後立即返回，整個傳輸在背景完成後才通知 process。

## 第 25 張　一個 I/O Request 的生命週期

動畫：terminal 輸入指令後停住，畫面換成 OS 內部。每次點擊進入下一個步驟（Block layer 佔 6 次點擊），上方是收到的資料，中間是這一步查看或改變的結構，下方是結果，結果再成為下一步收到的資料。最後回到 terminal 顯示兩次 read() 的輸出。

講稿：

- 開始：檔案最近使用過時，內容會留在 page cache。先用 dd 的 nocache 清掉 notes.txt 的部分，count=0 代表不讀取資料。
- 第 1 次點擊：demo 開啟 notes.txt，對同一段 4096 bytes 呼叫兩次 read()。strace 的 -T 在行尾列出每次花費的秒數。先跟著第一次 read() 進入 OS 內部。
- 第 2 次點擊：system call 先檢查參數。fd 3 是以讀取的方式開啟，buffer 位址合法，所以繼續，否則直接回傳錯誤，不會產生任何 I/O。
- 第 3 次點擊：kernel 查 page cache，若有資料就可以直接回傳。這次是空的，由 FCB 得知 block 0 放在 physical block 38568951。
- 第 4 次點擊：demo 在資料讀完前無法繼續，kernel 把它放進 wait queue，CPU 改為執行其他 process。
- 第 5 次點擊：block layer 要把 volume 上的位置換成磁碟上的位置。磁碟 sda 上依序放著 EFI、/boot、root 檔案系統的第 1 段、swap、root 的第 2 段。
- 第 6 次點擊：ext4 看不到 swap，它看到的是兩段接成一條的 volume，編號從 0 連續排下去。
- 第 7 次點擊：一個 block 是 4096 bytes，也就是 8 個 512 bytes 的 sector，所以 block 38568951 是 volume 的第 38568951 × 8 = 308551608 個 sector。
- 第 8 次點擊：308551608 落在第 2 段，第 2 段從 volume 的第 195133440 個 sector 開始，段內距離是 308551608 − 195133440 = 113418168。
- 第 9 次點擊：兩段放回磁碟。sda3 從磁碟的第 4001792 個 sector 開始，第 2 段在 sda3 的第 205654016 個，所以第 2 段在磁碟上從 4001792 + 205654016 = 209655808 開始。
- 第 10 次點擊：磁碟上的位置 = 第 2 段的起點 + 段內的距離 = 209655808 + 113418168 = 323073976。和 paging 相同：查出所在的那一段，起點加上 offset。
- 第 11 次點擊：device driver 把 323073976 開始的 8 個 sector，加上資料要寫入的記憶體位置，組成 controller 看得懂的命令。
- 第 12 次點擊：disk controller 讀取 8 個 sector，以 DMA 寫入 page cache，完成後發出 interrupt。
- 第 13 次點擊：interrupt handler 通知 driver，driver 找出完成的是哪個 request，並檢查是否發生錯誤。
- 第 14 次點擊：kernel 把 demo 從 wait queue 移到 ready queue，不是立刻執行。排程器選中它之後，4096 bytes 複製到 demo 的 buffer，read() 才回傳。
- 第 15 次點擊：第一次 read() 花費 0.000215 秒，第二次的資料已在 page cache，在第 3 次點擊那一步就能回傳，只花費 0.000013 秒。

被問到時：root 為什麼分成兩段？安裝時 root 約 93 GiB，swap 約 5 GiB 緊接在後。2026-09-25 磁碟放大到 300 GB，以 `pvresize` 與 `lvextend -l +100%FREE` 把新空間加給 root，新空間只能接在 swap 後面，所以 root 變成兩段（`/etc/lvm/archive/` 的紀錄）。LVM 不需要 volume 在磁碟上連續，用一張對照表記錄每一段放在哪裡。

數字來源：2026-12-14 在 Debian 13（Linux 6.12.63，虛擬機）、ext4（block 為 4 KB）上以一般使用者實際執行的輸出，strace 版本是 6.13。時間包含 strace 本身的負擔，每次執行都不同：同一天連續執行 4 次，第一次 read() 為 0.000165 到 0.000230 秒，第二次為 0.000013 到 0.000017 秒。Block 編號由 `filefrag -v notes.txt` 取得，乘以 8 得到 volume 內的 sector。Root volume 的兩段由 `sudo dmsetup table` 查得（volume 的第 195133440 個 sector 起放在 sda3 的第 205654016 個），sda3 的起點 4001792 由 `lsblk -o NAME,START` 查得；dmsetup 需要 root 權限。stdin、stdout、stderr 是一般程式啟動時的情況。

demo.c 以 `gcc -static -w -o demo demo.c` 編譯，-static 讓 strace 不會列出載入函式庫時的 read()，主要內容如下：

```c
static char buf[4096];
int main(void) {
  int fd = open("notes.txt", O_RDONLY);
  read(fd, buf, 4096);
  lseek(fd, 0, SEEK_SET);
  read(fd, buf, 4096);
}
```

被問到時：

- 怎麼確認第一次真的讀了磁碟：另一個程式在兩次 read() 前後讀取 `/proc/self/io` 與 getrusage()。第一次的 read_bytes 增加 4096，voluntary context switch 增加 1 次，第二次兩者都是 0（2026-12-14 在 Debian 13 實測 3 次，結果相同）。
- 參數檢查失敗（2026-12-14 在 Debian 13 實測）：fd 沒有開啟或只以寫入的方式開啟，就回傳 EBADF。Buffer 位址不合法時回傳 EFAULT，fd 是 directory 時回傳 EISDIR。從檔案結尾讀取不是錯誤，回傳 0。
- 磁碟發生錯誤：driver 可能重試，仍然失敗時 read() 回傳 EIO。這台主機無法製造磁碟錯誤，沒有實測。
- 課本與 Linux 的順序不同：課本先把 process 放進 wait queue，再把 request 送給 driver。Linux 先送出 request，再讓 process 睡眠，等待 page cache 的這一頁。喚醒時，課本由 kernel 先複製資料，再把 process 移到 ready queue。Linux 先喚醒，由 process 自己在 system call 中複製，投影片依照 Linux 的順序。
- Wait queue 中的 process 能不能用 kill 結束：等待磁碟時 ps 顯示為 D，一般的 signal 要等 I/O 完成才處理。Linux 在等待 page cache 時允許 SIGKILL 結束 process，沒有實測。
- Driver 把命令寫到哪裡：課本寫入 controller 的 register。這台主機的 virtio 磁碟把命令放在記憶體的 queue，再通知裝置。
- 沒有其他 process 可執行時，CPU 執行 idle，直到 interrupt 到達。

## 第 26 張　I/O 影響系統效能的原因

動畫：四個原因逐一說明。

講稿：四個原因都會消耗 CPU 或 memory bus。

## 第 27 張　提升 I/O 效能的方法

講稿：五個方法分別對應上一張的原因。

## 第 28 張　Q3．多個 process 同時列印，印表機不能交錯列印，kernel 用哪一種服務處理？

講稿：答案是 spooling。

## 第 29 張　小結：Kernel I/O Subsystem

講稿：

- Kernel 在 driver 之上提供共用的服務，也決定 I/O 怎麼影響整體效能。

## 第 30 張　Application I/O Interface（章節頁）

講稿：最後看應用程式看到的 I/O 介面。

## 第 31 張　Kernel I/O Structure

動畫：由上往下逐層畫出：kernel I/O subsystem、driver、controller、device。

講稿：每種裝置有自己的 driver 與 controller，kernel I/O subsystem 只和 driver 溝通。

## 第 32 張　Device Class

動畫：合併為 1 步：六類裝置各只有一行簡短說明，彼此沒有先後，逐列停頓沒有內容可講。

講稿：不同 OS 的裝置分類大致相同。最後一列的 `ioctl()` 是例外的萬用介面。

## 第 33 張　Block 與 Character Device

講稿：Block device 可以 seek，character device 一次處理一個字元。

## 第 34 張　select()（定義）

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：`select()` 讓一個程式同時等待多個 socket，不必逐一 polling。

## 第 35 張　STREAMS 的結構

動畫：由 STREAM head 到 driver end 依資料流向逐步畫出。

講稿：上排 write queue 由左往右傳到裝置，下排 read queue 由右往左傳回 process，中間可以插入任意數量的 module。

## 第 36 張　Q4．程式要使用 driver 的特殊功能，又不想新增系統呼叫，應該用哪一個？

講稿：答案是 `ioctl()`。

## 第 37 張　小結：Application I/O Interface

講稿：

- 應用程式看到的是幾類統一的介面，裝置的差異由 driver 處理。

## 第 38 張　重點整理

講稿：Polling、interrupt、DMA 的比較，以及 interrupt 與 DMA 的步驟最常考。

## 第 39 張　I/O Systems（結尾）

講稿：這份是這個系列的最後一份，可以搭配前面三份的重點整理一起複習。
