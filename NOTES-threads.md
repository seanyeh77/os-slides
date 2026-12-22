# Multithreaded Programming 講稿

每張投影片列出 note 欄各步驟的重點，再接講稿。對應課本為 Operating System Concepts 第 9 版第 4 章。

## 第 1 張　Multithreaded Programming

講稿：這份簡報的主題是 Thread 的好處、對應方式與使用時的問題。

## 第 2 張　學習目標

講稿：四個目標依序對應後面的內容，最後的重點整理會再回到這四點。

## 第 3 張　Thread Introduction（章節頁）

講稿：這一章依序介紹 Thread 的組成、Multithreading 的好處、Multicore Programming、Amdahl's Law。

## 第 4 張　Thread 的組成

講稿：逐列比較。程式與資料方面，同一個 process 的 thread 共用為 Code section、data section，每個 thread 獨有為 Stack。其他方面，同一個 process 的 thread 共用為開啟的檔案、signal 等 OS resource，每個 thread 獨有為 Thread ID、program counter、register set。

## 第 5 張　為什麼需要 Thread

講稿：逐項點開說明：Web Browser，一個 thread 顯示內容，另一個 thread 從網路接收資料。Web Server，每個 request 一個 thread，比每個 request 一個 process 快，因為程式碼與資源是共用的。RPC Server，每個 RPC request 進來時建立或喚醒一個 thread 處理。

## 第 6 張　Multithreading 的四個好處

動畫：四個好處逐一說明。

講稿：逐列說明：Responsiveness、Resource sharing、Multiprocessor、Economy。

## 第 7 張　建立 Process 與 Thread 的時間

動畫：合併為 1 步：四列都是同一個除法代入不同數字，speedup 一起出現，重點是看出都快很多倍。

講稿：逐列說明：AMD 2.4 GHz Opteron、IBM 1.5 GHz POWER4、Intel 2.4 GHz Xeon、Intel 1.4 GHz Itanium2。建立同樣數量的 process 與 thread 所需的時間，資料來自原講義。

## 第 8 張　Thread 切換不必切換 Address Space

講稿：這張的結論是：Thread 切換不必切換 Address Space。同一個 process 的 thread 共用 page table，只要換 register set 與 stack，TLB 也不必清空。

## 第 9 張　Multicore Programming 的挑戰

動畫：五個挑戰逐一說明。

講稿：逐列說明：Dividing activities、Balance、Data splitting、Data dependency、Testing and debugging。

## 第 10 張　Concurrency 與 Parallelism

講稿：逐列比較。意義方面，Concurrency 為多個工作在同一段時間內都有進展，Parallelism 為多個工作在同一時刻真的同時執行。需要的核心方面，Concurrency 為單核心交錯執行即可，Parallelism 為多個核心。

## 第 11 張　Amdahl's Law

動畫：平行部分從 1 個核心的長條切開，移到各核心的列；循序部分的長度始終不變。

講稿：

- 開始：把程式在 1 個核心上的執行時間當成 1。S 是只能循序執行的比例，這裡 S = 0.25，可以平行的是 1 − S = 0.75。
- 第 1 次點擊：2 個核心時，0.75 分成兩份，各 0.375，同時執行。總時間是 0.25 + 0.375 = 0.625，speedup = 1 / 0.625 = 1.6。執行循序部分時，Core 2 沒有工作可做。
- 第 2 次點擊：4 個核心時，總時間是 0.25 + 0.1875 = 0.4375，speedup = 1 / 0.4375 ≈ 2.29。核心數是原來的兩倍，speedup 沒有變成兩倍，因為 0.25 完全沒有縮短。
- 第 3 次點擊：把數字換成符號就是 Amdahl's Law。分母的兩項依序是循序部分的時間，以及平行部分分給 N 個核心後的時間。使用小於等於，是因為公式假設平行部分平均分配，而且沒有同步與建立 thread 的成本。

被問到時：課本第 167 頁的例子寫 2.28，是捨去後面的位數；1 / 0.4375 = 2.2857，四捨五入是 2.29。

## 第 12 張　Speedup 的上限是 1/S

動畫：曲線依公式逐點計算，從 1 個核心畫到 1024 個核心，虛線是上限。

講稿：

- 開始：S = 0 代表整個程式都能平行，speedup 等於核心數，是理想情況。
- 第 1 次點擊：S = 0.25 的曲線很快變平，1024 個核心時是 1 / (0.25 + 0.75 / 1024) ≈ 3.99。
- 第 2 次點擊：N 趨近無限大時，(1 − S) / N 趨近 0，分母只剩 S，所以上限是 1 / S = 4。
- 第 3 次點擊：S = 0.4 時，上限是 1 / 0.4 = 2.5，這是課本第 167 頁的例子。要提高上限，只能減少循序的比例，增加核心沒有用。

被問到時：課本也提到，有人認為 Amdahl's Law 沒有考慮現代多核心系統的硬體加速設計，核心數持續增加後未必適用。

## 第 13 張　Q1．程式的 60% 可以平行，用 4 個核心執行，speedup 最多幾倍？

講稿：先請大家舉手作答，再揭曉。答案是「1.82 倍」。題目給的是可以平行的比例，要先換成循序比例 S = 1 − 0.6 = 0.4，再代入 1 / (0.4 + 0.6 / 4) = 1 / 0.55 ≈ 1.82。這題出自課本習題 4.12 的 (b)；(a) 是 2 個核心，1 / (0.4 + 0.6 / 2) = 1 / 0.7 ≈ 1.43。

被問到時：選項 1.43 也剛好是把 0.6 當成 S、代入 4 個核心的結果：1 / (0.6 + 0.4 / 4) = 1 / 0.7。

## 第 14 張　Multithreading Models（章節頁）

講稿：這一章依序介紹 User-level 與 Kernel-level Thread、三種對應方式。

## 第 15 張　User-level 與 Kernel-level Thread

講稿：逐列比較。管理者方面，User-level thread 為 Process 內的 thread library，Kernel-level thread 為 Kernel。Kernel 看到的方面，User-level thread 為整個 process 只有一筆，Kernel-level thread 為每個 thread 各一筆，可以分到不同核心。一個 thread block 方面，User-level thread 為 Kernel 是 single-threaded 時整個 process block，Kernel-level thread 為 Kernel 可以排程其他 thread。例子方面，User-level thread 為 Green threads、GNU Portable Threads，Kernel-level thread 為 Linux、Windows、Solaris。

## 第 16 張　Kernel Thread

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：屬於 kernel 本身的 thread，沒有 user space 的程式碼，只在 kernel mode 執行背景工作。和 kernel-level thread 不同：後者屬於 user process，只是由 kernel 排程。例子：Linux 的 kswapd 負責把 page 換出到磁碟。課本的 multithreading model 圖中，kernel thread 指的是 kernel 能排程的單位。

## 第 17 張　Many-to-one Model

講稿：步驟 1，一個 process 有三個 user thread，kernel 只看得到一個能排程的 kernel thread。步驟 2，三個 user thread 都對應到這一個 kernel thread，由 user space 的 thread library 輪流執行。只要其中一個呼叫 blocking system call，這個 kernel thread 就停下，其他 user thread 也跟著停下；只有一個 kernel thread，也無法分到多個核心平行執行。早期的 green threads 是這種做法。

## 第 18 張　One-to-one Model

講稿：步驟 1，三個 user thread，kernel 也有三個 kernel thread。步驟 2，每個 user thread 對應自己的 kernel thread，kernel 直接排程每一個，所以一個 block 時其他照常執行，也能分到不同核心平行執行。代價是每建立一個 thread 都要建一個 kernel thread，數量受 kernel 上限限制。Linux 與 Windows 都採用這種 model，寫 pthread 程式拿到的就是它。

被問到時：Linux 上可以用 `ps -L` 看到同一個 process 的每個 thread 都有自己的 LWP 編號。

## 第 19 張　Many-to-many Model

講稿：步驟 1，三個 user thread，kernel 只有兩個 kernel thread。步驟 2，每個 user thread 可以對應到任一個 kernel thread，虛線表示另一種可能的對應。可以平行執行，user thread 的數量也不受 kernel thread 數量限制，代價是 user space 要自己做一層排程，決定哪個 user thread 跑在哪個 kernel thread 上。Go 的 goroutine 是這種做法。

## 第 20 張　三種 Model 的比較

動畫：三種 model 逐個面向比較。

講稿：逐列說明：一個 thread block、在多核心上平行、建立 thread 的成本、User thread 數量、例子。

## 第 21 張　Q2．一個 thread 呼叫 blocking system call，整個 process 都停下，是哪一種 model？

講稿：先請大家舉手作答，再揭曉。答案是「Many-to-one」。Many-to-one 只有一個 kernel thread，它被 block 後其他 user thread 也沒有 kernel thread 可用。One-to-one 與 many-to-many 都還有其他 kernel thread 可以執行。

## 第 22 張　Thread Libraries（章節頁）

講稿：這一章依序介紹 Pthreads、Join 與 Detach、Java、Linux 與 Windows。

## 第 23 張　Pthreads

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：POSIX 標準定義的 thread 介面，實作由各系統提供，讓程式可以在 Unix-like 系統之間移植。早期各硬體廠商各自實作 thread，POSIX 統一了介面。例子：用 gcc hello.c -o hello -pthread 編譯，連結 pthread library。

## 第 24 張　pthread_create 的四個參數

動畫：依參數順序逐一說明。

講稿：逐列說明：thread、attr、routine、arg。

## 第 25 張　建立 5 個 Thread

Note：
- 步驟 1：每個 thread 印出自己的編號，輸出順序由 scheduler 決定，每次可能不同。
- 步驟 2：每個 thread 拿到自己的 ids[tid]。若直接傳 &tid，thread 讀取時 tid 可能已被迴圈改掉。ids 宣告為 static，因為 main thread 結束後其 stack 的內容未定義，其他 thread 仍可能讀取 ids。
- 步驟 3：main() 若直接 return，整個 process 結束，還沒執行的 thread 也被結束。

講稿：程式碼依高亮的順序說明，每一步的重點寫在右側的 note 欄。

## 第 26 張　Join 與 Detach

講稿：逐列比較。作用方面，pthread_join 為卡住直到指定的 thread 結束，並取得它的回傳值，pthread_detach 為把 thread 設為 detached，之後不能再被 join。資源回收方面，pthread_join 為 Join 之後回收，pthread_detach 為 Thread 結束時系統直接回收。

## 第 27 張　Join 所有 Thread 就是一個 Barrier

講稿：這張的結論是：Join 所有 Thread 就是一個 Barrier。依序對每個 thread 呼叫 pthread_join，全部完成後才繼續往下執行。

## 第 28 張　Linux 不區分 Process 與 Thread

講稿：逐列比較。做法方面，fork() 為建立新的 process，複製 parent 的資料，clone() 為建立新的 process，用 link 指向 parent 的資料。共用程度方面，fork() 為不共用，clone() 為由 flag 指定共用哪些資源，全部共用就是 thread。

## 第 29 張　Java 與 Windows 的 Thread

動畫：Java 與 Windows 逐一說明。

講稿：逐列說明：Java、Windows XP。

## 第 30 張　Threading Issues（章節頁）

講稿：這一章依序介紹 fork 與 exec、Cancellation 與 Signal、Thread Pool 與 Scheduler Activation。

## 第 31 張　一個 Thread 呼叫 fork()

講稿：逐項點開：問題，P0 有 T1、T2 兩個 thread，T2 呼叫 fork()，新的 process 要複製 T1 與 T2，還是只複製 T2？ 兩種版本，有些 UNIX 系統提供兩種 fork()：複製所有 thread，或只複製呼叫的 thread。接著 exec，exec() 會取代整個 process，fork 後馬上 exec 時只要複製呼叫的 thread。

## 第 32 張　Thread Cancellation

講稿：逐列比較。做法方面，Asynchronous cancellation 為立即終止 target thread，Deferred cancellation 為 Target thread 定期在 cancellation point 檢查自己是否該結束。風險方面，Asynchronous cancellation 為可能在更新共用資料到一半時被終止，資源也未必回收，Deferred cancellation 為能安全地結束自己，是預設的方式。

## 第 33 張　Signal 要送給哪個 Thread

動畫：一個實際執行的 process 有四個 thread，每個方框列出它遮蔽的 signal。每個 signal 用兩次點擊：先看 signal 送到哪裡（某個 thread，或 process pending），再看 kernel 交給哪個 thread、做什麼。虛線表示該 thread 遮蔽了這個 signal。

講稿：

- 開始：機制分兩部分。第一，signal 的對象：由某個 thread 自己的指令引起的（例如存取違規），對象就是那個 thread；用 kill() 送的，對象是整個 process，先放進 process pending。第二，每個 thread 有自己的 signal mask，被遮蔽的 signal 不會交給它。這個程式中 main 與 T1 遮蔽 SIGINT，四個 thread 都遮蔽 SIGUSR2，S 則呼叫 sigwait() 等 SIGUSR2。
- 第 1 次點擊：T2 寫入位址 0，CPU 產生 exception，kernel 轉成 SIGSEGV。原因是 T2 自己的那條指令，所以直接交給 T2，不會給別的 thread。這對應課本的「送給對應的 thread」。
- 第 2 次點擊：T2 沒有遮蔽 SIGSEGV，kernel 讓 T2 中斷目前的工作，在 T2 上執行 handler，輸出「Segmentation fault handled in T2 (tid 3971791)」。
- 第 3 次點擊：kill(pid, SIGINT) 指定 process，不是 thread，所以 SIGINT 先放進 process pending。
- 第 4 次點擊：Kernel 找一個沒有遮蔽 SIGINT 的 thread。Main 與 T1 遮蔽，只剩 T2，於是在 T2 上執行 handler，輸出「Interrupt handled in T2 (tid 3971791)」。這對應「送給某些 thread」：只有沒遮蔽的 thread 會收到。
- 第 5 次點擊：kill(pid, SIGUSR2) 同樣先放進 process pending。
- 第 6 次點擊：四個 thread 都遮蔽 SIGUSR2，平常會一直留在 pending；但 S 正在 sigwait() 等它，kernel 把它從 pending 取出，讓 sigwait() 回傳 SIGUSR2，不執行 handler。輸出「User defined signal 2 taken by sigwait in S (tid 3971792)」。這對應「指定一個 thread 接收」：其他 thread 全部遮蔽，只讓一個專門的 thread 等。
- 第 7 次點擊：kill(pid, SIGTERM) 放進 process pending，這個程式沒有為 SIGTERM 設定 handler。
- 第 8 次點擊：沒有 handler 就執行預設動作，SIGTERM 的預設動作是結束 process。結束作用在 process 的所有 thread，四個一起結束，shell 顯示 Terminated，exit status 143（128 + 15）。這對應「送給每個 thread」。

被問到時：Linux 上送給 process 的 signal 只交給一個沒有遮蔽它的 thread 處理；若有多個符合，由 kernel 挑選，程式不能指定。結束、停止這類預設動作則作用在整個 process。

程式與輸出來源：slides/demos/threads/signals.c，2026-12-17 在 Debian 13 主機 service 上以 `gcc -O2 -pthread` 編譯執行（thread 的建立順序每次可能不同，輸出前幾行的順序也會不同）。輸出：

```
pid 3971789, main tid 3971789
T1 tid 3971790
S tid 3971792
T2 tid 3971791
1. T2 writes to address 0
   Segmentation fault handled in T2 (tid 3971791)
2. kill(pid, SIGINT), main and T1 block SIGINT
   Interrupt handled in T2 (tid 3971791)
3. kill(pid, SIGUSR2), only S waits for it
   User defined signal 2 taken by sigwait in S (tid 3971792)
4. kill(pid, SIGTERM), no handler
Terminated
exit status 143
```

## 第 34 張　Thread Pool

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Process 啟動時先建立一組 thread 放在 pool 中等待，request 進來時從 pool 拿一個 thread 處理，完成後放回 pool。用現有的 thread 比新建快，也能限制 thread 的總數。例子：Web server 的 pool 有 8 個 thread，同時湧入 1,000 個 request 時，最多只用 8 個 thread，其他 request 在 queue 中等待。

## 第 35 張　Thread-Specific Data

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：同一個 process 的 thread 共用資料，有時每個 thread 卻需要自己的一份。使用 thread pool 等無法控制 thread 建立過程的情況特別需要。例子：Transaction-processing system 中，每筆 transaction 的編號由處理它的 thread 自己保存。

## 第 36 張　Scheduler Activation

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Many-to-many model 需要 kernel 與 thread library 溝通，維持分配給應用程式的 kernel thread 數量。Kernel 透過 upcall 通知 thread library，例如某個 thread 即將 block。例子：一般的 system call 是 user 向下呼叫 kernel，upcall 則是 kernel 向上呼叫 thread library 中的 handler。

## 第 37 張　Q3．哪一種 cancellation 可能在 thread 更新共用資料到一半時把它終止？

講稿：先請大家舉手作答，再揭曉。答案是「Asynchronous cancellation」。Asynchronous cancellation 立即終止 target thread，不管它正在做什麼。Deferred cancellation 讓 thread 在 cancellation point 自己檢查，能安全地結束。

## 第 38 張　重點整理

講稿：每一格對應一個重點，可以請大家對照回想前面的內容。

## 第 39 張　Multithreaded Programming（結尾）

講稿：下一份簡報是 Process Scheduling。
