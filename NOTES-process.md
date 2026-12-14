# Process Concept 講稿

每張投影片列出 note 欄各步驟的重點，再接講稿。對應課本為 Operating System Concepts 第 9 版第 3 章。

## 第 1 張　Process Concept

講稿：這份簡報的主題是執行中的程式如何被建立、排程與溝通。

## 第 2 張　學習目標

講稿：三個目標依序對應後面的章節，最後的重點整理會再回到這三點。

## 第 3 張　Process Concept（章節頁）

講稿：這一章依序介紹 Program 與 Process、Process State、PCB 與 Context Switch。

## 第 4 張　Program 與 Process

講稿：逐列比較。性質方面，Program 為被動的實體，Process 為主動的實體。位置方面，Program 為存在磁碟上的執行檔，Process 為在記憶體中執行的 program。

## 第 5 張　Process 的組成

動畫：合併為 2 步：text、data、heap、stack 都在 address space 中，一起出現，再出現不在 address space 的兩項。

講稿：逐列說明：Text、Data、Heap、Stack、Current activity、Resources。記憶體中由低位址到高位址依序是 text、data、heap、stack，heap 往高位址長，stack 往低位址長。

## 第 6 張　Thread

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：又稱 lightweight process，是 CPU 使用的基本單位。同一個 process 的 thread 共用 code、data 與開啟的檔案，各自有 thread ID、program counter、register set 與 stack。例子：瀏覽器的一個 thread 顯示畫面，另一個 thread 從網路下載資料。

## 第 7 張　Process 的五種 State

講稿：

- 步驟 1：P 正在建立，state 是 new。
- 步驟 2：OS 接受後放進 ready queue，只等 CPU。
- 步驟 3：scheduler 選中 P，dispatch 之後才是 running。
- 步驟 4：P 要等 I/O 或某個事件，例如等 child 結束，進入 waiting。
- 步驟 5：等待的事件發生後回到 ready，不會直接 running。
- 步驟 6：P 先再次被 dispatch，用完 time slice 後被 interrupt 換下來，回到 ready。
- 步驟 7：P 再次被 dispatch，做完後進入 terminated。
- 結論：Waiting 結束後回到 ready，要再被 dispatch 才能執行。

例子來源：課本（Silberschatz）的五種 state 與六種轉換，不是實際執行的輸出。課本的 scheduler dispatch、I/O or event wait、I/O or event completion 在圖上縮寫成 dispatch、I/O wait、I/O done。

被問到時：

- 圖上沒有 ready 到 waiting，因為只有正在執行的 process 才能發出 I/O request。也沒有 waiting 到 running，因為 CPU 要由 scheduler 分配。
- Process 也可能被其他 process 強制結束。五種 state 的圖沒有畫這條線，Linux 的做法是先喚醒它，讓它在 kernel 中自行結束。
- Linux 把 ready 與 running 都記成 TASK_RUNNING，waiting 再分成可中斷與不可中斷的 sleep，terminated 對應 zombie 與 dead。

## 第 8 張　PCB

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Process control block。作業系統用 PCB 記錄每個 process 的資訊：state、program counter、CPU register、scheduling 資訊、memory-management 資訊、I/O 狀態與 accounting 資訊。PCB 之間以 pointer 串成 queue。例子：P0 被換下來時，它的 program counter 與 register 存進 PCB0，下次輪到它時再載入。

## 第 9 張　Context Switch

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Kernel 把舊 process 的狀態存進它的 PCB，再從新 process 的 PCB 載入之前儲存的狀態。這段時間系統沒有做任何有用的工作，是純粹的 overhead。例子：切換時間取決於記憶體速度、register 數量與硬體支援，例如 Sun UltraSPARC 有多組 register，只要更換 register file 的 pointer。

## 第 10 張　Mode Switch 與 Context Switch

講稿：逐列比較。發生的事方面，Mode switch 為進入 kernel 執行一段程式碼後回到同一個 process，Context switch 為進入 kernel 後 scheduler 換成另一個 process。例子方面，Mode switch 為 getpid()，Context switch 為 read() 時資料還沒到，process 進入 waiting。關係方面，Mode switch 為不一定伴隨 context switch，Context switch 為一定伴隨 mode switch，因為只有 kernel 能換 process。

## 第 11 張　Q1．Process 的 I/O 完成後，會進入哪一個 state？

講稿：先請大家舉手作答，再揭曉。答案是「Ready」。I/O 完成後 process 從 waiting 回到 ready，要再被 scheduler dispatch 才會 running。每個處理器同一時刻只有一個 running 的 process。

## 第 12 張　Process Scheduling（章節頁）

講稿：這一章依序介紹 Scheduling Queues、三種 Scheduler。

## 第 13 張　Scheduling Queues

動畫：三種 queue 逐一對應到 process state。

講稿：逐列說明：Job queue、Ready queue、Device queue。

## 第 14 張　三種 Scheduler

動畫：三種 scheduler 逐一說明負責的轉換與頻率。

講稿：逐列說明：Long-term、Short-term、Medium-term。

## 第 15 張　Degree of Multiprogramming

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：同時放在記憶體中的 process 數量，由 long-term scheduler 控制。Long-term scheduler 要挑選 CPU-bound 與 I/O-bound process 的組合：全是 I/O-bound 時 ready queue 幾乎是空的，全是 CPU-bound 時 device queue 幾乎是空的。例子：CPU-bound process 大部分時間在計算，例如影片轉檔。I/O-bound process 大部分時間在等 I/O，例如文字編輯器。

## 第 16 張　Short-term Scheduler 必須有效率

講稿：逐項點開：假設，每次挑選 process 花 10 ms，挑到的 process 執行 100 ms。Overhead，10 ms 除以 110 ms，約為 9%，CPU 有將近一成的時間花在排程上。

## 第 17 張　Medium-term Scheduler

Note：
- 步驟 2：大部分現代作業系統沒有 medium-term scheduler，因為實體記憶體足夠，或已經使用 virtual memory。

講稿：逐項點開：Swap out，把 process 從記憶體移到磁碟，降低 degree of multiprogramming，釋放記憶體。Swap in，把之前 swap out 的 process 搬回記憶體，從中斷的地方繼續執行。

## 第 18 張　Operations on Processes（章節頁）

講稿：這一章依序介紹 Process Creation、fork、exec 與 wait、Process Termination。

## 第 19 張　Parent 與 Child 的三個選擇

動畫：三個面向逐一說明 parent 與 child 的選擇。

講稿：逐列說明：Resource sharing、Execution、Address space。

## 第 20 張　UNIX 建立 Process 的 System Call

動畫：依 fork、exec、wait 的使用順序逐列出現。

講稿：逐列說明：fork()、execlp()、wait()。`fork()` 在 child 回傳 0，在 parent 回傳 child 的 PID。

## 第 21 張　Child 執行 ls，Parent 等它結束

Note：
- 步驟 1：fork() 在 child 回傳 0。
- 步驟 2：execlp() 成功後不會返回，child 的程式碼被 ls 取代。
- 步驟 3：Parent 在 wait() 等 child 結束，再印出它的 PID。

講稿：程式碼依高亮的順序說明，每一步的重點寫在右側的 note 欄。

## 第 22 張　fork() 繼承的內容

講稿：逐列比較。記憶體與檔案方面，Child 繼承為 Address space 的複本、開啟的 file descriptor，Child 不繼承為無。身分方面，Child 繼承為 UID、GID、環境變數、目前的 directory，Child 不繼承為新的 PID，CPU 使用時間歸 0。進行中的事方面，Child 繼承為 Signal 的處理設定，Child 不繼承為 Pending signal、record lock、timer、asynchronous I/O。

## 第 23 張　繼承是 fork 當下複製一份，之後各自獨立

講稿：這張的結論是：繼承是 fork 當下複製一份，之後各自獨立。例外是開啟的檔案：雙方的 fd 指向同一個 open file，讀寫位置是共用的。

## 第 24 張　fork 在迴圈中

Note：
- 步驟 1：每一輪所有已存在的 process 都各 fork 一次。
- 步驟 2：i = 0、1、2 之後依序有 2、4、8 個 process，新建的是 7 個。

講稿：程式碼依高亮的順序說明，每一步的重點寫在右側的 note 欄。

## 第 25 張　Copy-on-write

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：fork 之後 parent 與 child 一開始共用同一份記憶體，任一方要寫入某一頁時才複製那一頁。舊的實作則是一開始就完整複製。例子：Child 接著執行 execlp() 時，記憶體馬上被新程式取代，事先完整複製就白費了。

## 第 26 張　Process Termination

講稿：逐項點開：正常結束，執行完最後一個敘述或呼叫 exit()，作業系統回收記憶體、開啟的檔案與 I/O buffer。Abort，Parent 可以終止 child，例如 child 用的資源超過分配量，或交給它的工作已經不需要。Cascading termination，有些系統在 parent 結束時，也會結束它所有的 child。UNIX 則不會，child 改由 init 接管。

## 第 27 張　Q2．迴圈執行 3 次 fork()，最後共有幾個 process？

講稿：先請大家舉手作答，再揭曉。答案是「8 個」。每一輪 process 數量翻倍：2、4、8，共 2³ = 8 個，其中原本的 1 個加上新建的 7 個。

## 第 28 張　Interprocess Communication（章節頁）

講稿：這一章依序介紹 Shared Memory、Message Passing、Socket 與 RPC、Pipe。

## 第 29 張　Cooperating Process

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：會影響其他 process，或被其他 process 影響的 process，不會互相影響的則是 independent process。合作的目的是 information sharing、computation speedup、convenience 與 modularity。例子：Shell 執行 ls | wc -l 時，ls 的輸出交給 wc 計算行數。

## 第 30 張　Shared Memory 與 Message Passing

講稿：逐列比較。實作方式方面，Shared memory 為直接存取記憶體，Message passing 為 System call。速度方面，Shared memory 為較快，Message passing 為較慢。Synchronization 方面，Shared memory 為使用者必須自己處理，Message passing 為沒有衝突問題。適合方面，Shared memory 為大量資料，Message passing 為少量資料、分散式系統。

## 第 31 張　Producer 與 Consumer 共用一個 Buffer

Note：
- 開始時：Buffer 是大小為 BUFFER_SIZE 的 circular array，in 指向下一個空位，out 指向第一個可以拿的資料。
- 步驟 1：in + 1 追上 out 表示 buffer 已滿。
- 步驟 2：in 等於 out 表示 buffer 是空的。

講稿：程式碼依高亮的順序說明，每一步的重點寫在右側的 note 欄。

## 第 32 張　這個 Buffer 最多只能放 BUFFER_SIZE − 1 個 Item

講稿：這張的結論是：這個 Buffer 最多只能放 BUFFER_SIZE − 1 個 Item。放滿時 in 會等於 out，就無法分辨 buffer 是滿還是空。

## 第 33 張　Direct 與 Indirect Communication

講稿：逐列比較。指名對象方面，Direct 為對方 process，例如 send(P，Indirect 為 message)。Link 建立方面，Direct 為自動建立，Indirect 為共用同一個 mailbox 才有。Link 與 process 方面，Direct 為 One-to-one，Indirect 為 Many-to-many。Modularity 方面，Direct 為差，process 改名就要改程式，Indirect 為較好。

## 第 34 張　Blocking 與 Non-blocking

動畫：先講 send，再講 receive 的兩種行為。

講稿：逐列說明：Send、Receive。Buffer 的容量為 zero 時 sender 必須等 receiver，bounded 時 buffer 滿了才卡住，unbounded 時永遠不會卡住。

## 第 35 張　Socket

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：一個網路連線的端點，由 IP address 與 port number 組成。溝通發生在一對 socket 之間，只交換沒有結構的 byte stream，資料由應用程式自己解析。例子：161.25.19.8:80 是 IP 161.25.19.8 上 port 80 的 socket，127.0.0.1 代表自己這台機器。

## 第 36 張　Server 與 Client 的呼叫順序

動畫：依呼叫順序逐步出現，對照 server 與 client 在同一步做什麼。

講稿：逐列說明：1、2、3、4、5、6。

## 第 37 張　RPC

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Remote procedure call。程式像呼叫一般 function 一樣，呼叫位於其他機器的 procedure，參數與回傳值透過 message 傳遞。兩端各有一個代理程式 stub，負責打包、傳送與解包。例子：Client 執行 val = server.add(3, 4)，實際上是把 add、3、4 送到 server 執行，再把 7 傳回來。

## 第 38 張　一次 RPC 的過程

講稿：逐項點開說明：Client 呼叫，Client 程式呼叫 add(3, 4)，實際上呼叫到的是 client stub。Marshaling，Client stub 把 add 與 3、4 打包成 message 送到 server，接著等待回覆。Unmarshaling，Server stub 收到 message，解開得到 add、3、4。執行，Server stub 呼叫真正的 add(3, 4)，得到 7，打包成 reply 送回。回傳，Client stub 解開 reply，把 7 當作 add() 的回傳值。

## 第 39 張　RPC 的三個問題

動畫：先列出問題，再逐列揭曉例子與解法。

講稿：逐列說明：Data representation、Address space、Communication。

## 第 40 張　兩種 Pipe

講稿：逐列比較。Parent-child 關係方面，Ordinary pipe 為需要，child 透過 fork 繼承兩端，Named pipe 為不需要。使用者方面，Ordinary pipe 為一對 process，Named pipe 為多個 process。生命週期方面，Ordinary pipe 為 Process 結束就消失，Named pipe 為 Process 結束後仍然存在。方向方面，Ordinary pipe 為單向，雙向要用兩個 pipe，Named pipe 為 UNIX 單向，Windows 雙向。

## 第 41 張　Parent 寫入、Child 讀出

Note：
- 步驟 1：pipe() 把兩端的 file descriptor 填進 fd。
- 步驟 2：Child 只讀，先關掉 write-end。
- 步驟 3：Parent 只寫，先關掉 read-end。所有 write-end 都關閉後，read() 才會回傳 0 表示 EOF。

講稿：程式碼依高亮的順序說明，每一步的重點寫在右側的 note 欄。

## 第 42 張　Q3．傳送大量資料、速度要快，適合哪一種 IPC？

講稿：先請大家舉手作答，再揭曉。答案是「Shared memory」。Shared memory 建立後直接存取記憶體，不必每次都進入 kernel，最快，但 synchronization 要由使用者自己處理。Message passing 每次 send 與 receive 都是 system call。

## 第 43 張　重點整理

講稿：每一格對應一個重點，可以請大家對照回想前面的內容。

## 第 44 張　Process Concept（結尾）

講稿：下一份簡報是 Multithreaded Programming。
