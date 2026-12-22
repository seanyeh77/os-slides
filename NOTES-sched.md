# Process Scheduling 講稿

每張投影片列出 NOTE 欄的逐步重點，以及講者要說的內容。

## 第 1 張：Process Scheduling

講稿：

- 作業系統如何決定下一個使用 CPU 的 process

## 第 2 張：學習目標

講稿：

- 說明 CPU scheduling 的時機，以及 preemptive 與 non-preemptive 的差異；以 Gantt chart 計算 FCFS、SJF、Priority、RR 的 waiting time 與 turnaround time；說明 multilevel queue、multi-processor 與 real-time scheduling 的做法

## 第 3 張：Basic Concepts

講稿：

- 1.1 CPU Burst 與 I/O Burst；1.2 Scheduling 的時機；1.3 Scheduling Criteria

## 第 4 張：Process 等待時，把 CPU 交給另一個 process

講稿：

- Multiprogramming 讓多個 process 同時放在記憶體中，CPU 隨時都有工作可做。

## 第 5 張：CPU Burst (TERM)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- CPU Burst：Process 連續使用 CPU 計算的一段時間。相對地，等待 I/O 完成的一段時間稱為 I/O burst。
- 例子：讀一個檔案再統計字數：統計字數是 CPU burst，等待磁碟讀出資料是 I/O burst。

## 第 6 張：CPU-I/O Burst Cycle

講稿：

- 步驟 1：Process 先使用 CPU 計算一段時間。
- 步驟 2：發出 I/O request 後，I/O 完成前不需要 CPU；CPU 改給另一個 process，若沒有則閒置。
- 步驟 3：I/O 完成後又回到 CPU 繼續計算。
- 步驟 4：重複這個循環，直到 process 結束。
- 結論：CPU burst 與 I/O burst 交替出現；實測 burst 多為短的，長度近似指數或 hyperexponential 分布。
- 補充：實際量測 CPU burst 的長度，畫成直方圖是大量短 burst、少數長 burst 的分布 (課本 Figure 6.2)。

## 第 7 張：兩種 Process

講稿：

- CPU burst：I/O-bound 數量多、每次很短；CPU-bound 數量少、每次很長
- 大部分時間：I/O-bound 等待 I/O；CPU-bound 計算
- 例子：I/O-bound 文字編輯器、網頁伺服器；CPU-bound 影像轉檔、科學計算

## 第 8 張：CPU Scheduler (TERM)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- CPU Scheduler：從 ready queue 中挑選一個 process，把 CPU 分配給它，又稱 short-term scheduler。
- 例子：Ready queue 中有 P1、P2、P3 在等 CPU，scheduler 決定接下來由誰執行。

## 第 9 張：Scheduling 的四個時機

講稿：

- 步驟 1：P1 正在 running。Scheduler 的工作是從 ready 中選一個交給 CPU，問題是什麼時候要選。
- 步驟 2：時機 1，P1 發出 I/O request 進入 waiting。CPU 空出來，必須選下一個。
- 步驟 3：時機 2，接手的 P2 用完 CPU 時間，timer interrupt 把它換回 ready。
- 步驟 4：時機 3，P1 的 I/O 完成，從 waiting 回到 ready。這時 CPU 上可能有別的 process，換不換由 scheduler 決定。
- 步驟 5：時機 4，P2 再次拿到 CPU 並做完。CPU 空出來，必須選下一個。
- 結論：只在 running 轉 waiting 與 process 結束時排程為 non-preemptive；轉回 ready 時也排程則為 preemptive。

例子來源：課本（Silberschatz）的四個時機，編號相同。P1 與 P2 的順序是說明用的例子，不是實際執行的輸出。

被問到時：

- 只在時機 1 與 4 換 process 是 non-preemptive，時機 2 與 3 也會換就是 preemptive，下一張比較兩者。
- 時機 2 的 interrupt 不一定來自 timer。Interrupt 處理完後，也可能讓原本的 process 繼續執行。
- 新的 process 進入 ready 時，preemptive scheduler 也可能重新選擇，課本的四個時機沒有單獨列出。

## 第 10 張：Non-preemptive 與 Preemptive

講稿：

- 何時換 process：Non-preemptive 只在 process 進入 waiting 或結束時；Preemptive 進入 waiting、結束、發生 interrupt 或 I/O 完成時都可以換
- CPU 被拿走：Non-preemptive 不會，process 自己結束或進入 waiting；Preemptive 可以在 burst 中途被拿走
- 例子：Non-preemptive Windows 3.x；Preemptive Windows 95 之後、Mac OS X

## 第 11 張：Preemptive Scheduling 的問題

講稿：

- Shared Data 不一致：Process 修改 shared data 到一半被搶走，另一個 process 讀到改了一半的資料，因此需要 process synchronization。
- Kernel 的設計：Kernel 修改 I/O queue 等資料結構到一半被搶走，新的 process 又要使用同一個結構。UNIX 等 system call 完成或 I/O block 後才切換。

## 第 12 張：Dispatcher (TERM)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Dispatcher：把 CPU 交給 scheduler 選中的 process：先做 context switch，把舊 process 的 register 等執行狀態存起來、載入新 process 的狀態，再切換到 user mode，跳到該程式應繼續執行的位置。
- 例子：Dispatch latency 是停掉一個 process、啟動另一個 process 所花的時間，不含 scheduler 選擇 process 的時間。

## 第 13 張：Timer Interrupt：Process 沒有呼叫 System Call 也會被換下

動畫：分步圖：user mode、hardware、kernel mode 三層，外框 CPU 跟著 CPU 正在執行的程式碼移動。

講稿：

- 開始：外框 CPU 標出 CPU 正在執行的程式碼。P2 執行只做計算的迴圈，停在 user mode，不呼叫任何 system call。
- 第 1 次點擊：Kernel 在 dispatch P2 之前就設好 timer 的倒數，user mode 無法更改。倒數到 0 時 timer 發出 interrupt，這不是 P2 執行的指令。
- 第 2 次點擊：CPU 做完目前的指令就檢查到 interrupt：切到 kernel mode，存下 P2 的 PC 與 register，經 interrupt vector 跳到 timer handler。
- 第 3 次點擊：Timer handler 檢查到 P2 的 time slice 用完，P2 由 running 回到 ready，再呼叫 scheduler；這是 kernel 內的函式呼叫，不是 system call。還沒用完時直接返回 P2。
- 第 4 次點擊：Scheduler 選出 P1，dispatcher 做 context switch，切回 user mode，P1 開始執行。
- 第 5 次點擊：對照：P1 自己執行 read()，以 trap 指令進入 kernel，這才是 system call。兩條路都會進入 scheduler，差別在由誰觸發。
- 重點：preemption 時沒有任何 process 呼叫 system call。進入 kernel 的是 timer 這個硬體發出的 interrupt，scheduler 由 timer handler 在 kernel 內呼叫。
- 被問到時：timer 由 kernel 在開機時設定，user mode 的程式無法關掉它，所以一個只計算的 process 也無法一直佔著 CPU。Linux 會在 timer interrupt 時檢查目前的 process 用了多久，用完才換，不是每次都換。

## 第 14 張：實際執行：只做計算的 Process 也被換下

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：loop.c 只有 for (;;) n++; 一個無窮迴圈。迴圈只有 addq 與 jmp 兩個指令，沒有 syscall 指令，所以這個 process 自己不會進入 kernel。
- 第 2 次點擊：LOC 是 local timer interrupt 的次數，第 5 欄是 CPU 3。Linux 以固定週期送出：CONFIG_HZ=250，每 $1000 / 250 = 4$ ms 一次，每次由 scheduler 判斷要不要換 process。
- 第 3 次點擊：兩個 loop 都綁在 CPU 3，只能輪流使用它。
- 第 4 次點擊：Voluntary 0：從沒有自己讓出 CPU。Nonvoluntary 751：被 kernel 換下 751 次。
- 第 5 次點擊：CPU 3 這段時間收到 $171015147 - 171013209 = 1938$ 次 timer interrupt，kernel 在這些 interrupt 中換 process。
- 第 6 次點擊：結束兩個 loop。

講稿：

- 實際執行：2026-12-22，Debian 13（Linux 6.12.63，x86-64，CONFIG_HZ=250），gcc 14.2.0，objdump 2.44，12 個 CPU。
- 準備 loop.c：

```c
int main(void) {
    unsigned long n = 0;
    for (;;)
        n++;
}
```

  以 `gcc -O0 -o loop loop.c` 編譯；-O0 讓迴圈留在程式裡，不被最佳化掉。
- 投影片的 objdump 輸出把 tab 換成兩個空格；`tail -2` 只留下迴圈本身的兩個指令。完整的 `grep -A5` 輸出還有 main 開頭的 push、mov 與 movq（把 n 設為 0）。
- loop.c 的原始碼不在終端機裡顯示，以免輸出超出畫面；NOTE 欄寫出迴圈本身。
- 兩次 awk 之間還包含輸入指令的時間，所以 1938 次 interrupt 不只 5 秒。CONFIG_HZ=250 時每秒約 250 次。
- 第 13 張是課本的模型：dispatch 前把 timer 設成一個 time quantum。Linux 則是固定週期的 tick，每次 tick 更新目前 process 用掉的時間，再由 scheduler 決定要不要設 need_resched、在返回前換 process；所以不是每次 interrupt 都會換 process。CPU 閒置時（NO_HZ）週期 tick 會停，只有 CPU 上有兩個以上的 process 在搶時才一直發出。
- 第 0 欄之後是 CPU 0 到 CPU 11；在別的機器上 CPU 3 不一定存在，taskset 與 awk 的欄位要一起改。

## 第 15 張：Scheduling Criteria

動畫：五個指標逐一說明定義與目標。

講稿：

- | 指標 | 定義 | 目標 |；| --- | --- | --- |；| CPU utilization | CPU 忙碌的比例，實際系統約 40 % 到 90 % | 越高越好 |；| Throughput | 每單位時間完成的 process 數 | 越高越好 |；| Turnaround time | 從送出到完成的時間 | 越短越好 |；| Waiting time | 在 ready queue 中等待的總時間 | 越短越好 |；| Response time | 從送出到第一次回應的時間 | 越短越好 |

## 第 16 張：三種時間的計算方式

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：Process 從到達到完成經過的時間。
- 第 2 次點擊：扣掉真正在用 CPU 的時間，剩下的就是在 ready queue 等待的時間。
- 第 3 次點擊：只看第一次拿到 CPU 之前等了多久。

講稿：

- 逐列說明：時間，計算方式；Turnaround time，completion time − arrival time；Waiting time，turnaround time − burst time；Response time，第一次拿到 CPU 的時間 − arrival time；Process 從到達到完成經過的時間。，扣掉真正在用 CPU 的時間，剩下的就是在 ready queue 等待的時間。，只看第一次拿到 CPU 之前等了多久。

## 第 17 張：Q1．哪一個時機只有 preemptive scheduler 才會換 process？

講稿：

- 先讓大家選，再按下一步公布答案：C。Waiting 的 process 的 I/O 完成時，目前 running 的 process 仍可以繼續執行，只有 preemptive scheduler 會在這時讓剛回到 ready 的 process 搶走 CPU。

## 第 18 張：Scheduling Algorithms

講稿：

- 2.1 FCFS 與 SJF；2.2 Priority 與 Round-Robin；2.3 Multilevel Queue

## 第 19 張：Gantt Chart (TERM)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Gantt Chart：以橫軸為時間，標出每一段時間由哪個 process 使用 CPU 的圖。計算 scheduling 題目時，先畫 Gantt chart 再算時間。
- 例子：點擊後出現一張 Gantt chart，P1、P2、P3 依序使用 CPU 24、3、3 ms，畫成三個相鄰的方塊 P1 0 到 24、P2 24 到 27、P3 27 到 30。指著圖說明：格寬與使用時間成正比，格內寫 process 名稱，下方刻度是每一格的開始與結束時間。這組數字就是第 21 張 FCFS 的例題，到時候會一格一格畫出來。

## 第 20 張：FCFS (First-Come, First-Served)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- FCFS：依照到達順序執行，先到的先用 CPU，用到 burst 結束才換下一個，屬於 non-preemptive。
- 例子：就像只有一個收銀台的排隊，前面的人結完帳才輪到下一位。

## 第 21 張：畫 Gantt Chart 的步驟

講稿：

- Step 1：從時間 0 開始，列出當下已到達的 process。
- Step 2：依演算法選一個，例如 FCFS 選最早到達的，SJF 選 burst 最短的。
- Step 3：non-preemptive 跑到 burst 用完；preemptive 在新 process 到達時重新比較，可能切開。
- Step 4：在結束的時間點回到 Step 1，直到全部完成。

## 第 22 張：範例：FCFS，到達時間不同

講稿：

- P1 在 0 ms 到達、burst 5 ms；P2 在 1 ms 到達、burst 3 ms；P3 在 2 ms 到達、burst 2 ms。
- 畫 Gantt chart：每個 process 的開始時間取前一個的完成時間與自己 arrival 的較大者。
- 時間 0 只有 P1，執行到 5 ms；5 ms 時 P2 與 P3 都到了，FCFS 選先到的 P2，到 8 ms；最後 P3 到 10 ms。
- Waiting time = 完成時間 − arrival − burst：P1 5 − 0 − 5 = 0、P2 8 − 1 − 3 = 4、P3 10 − 2 − 2 = 6 ms，平均 3.33 ms。

## 第 23 張：FCFS：到達順序 P1、P2、P3

講稿：

- 步驟 1：Burst time：P1 24 ms、P2 3 ms、P3 3 ms，三者都在時間 0 依序到達。
- 步驟 2：P1 先到，使用 CPU 到 24 ms，waiting time 0 ms。
- 步驟 3：P2 等到 24 ms 才開始，waiting time 24 ms。
- 步驟 4：P3 等到 27 ms 才開始，waiting time 27 ms。
- 結論：平均 waiting time = (0 + 24 + 27) / 3 = 17 ms

## 第 24 張：FCFS：到達順序 P2、P3、P1

講稿：

- 步驟 1：同樣三個 process，只把 P1 換到最後到達：FCFS 的平均 waiting time 依賴到達順序。
- 步驟 2：P2 先執行 (0 到 3 ms)，waiting time 0 ms。
- 步驟 3：P3 接著執行 (3 到 6 ms)，waiting time 3 ms。
- 步驟 4：P1 最後執行 (6 到 30 ms)，waiting time 6 ms。短的先做，平均就降低，這是 SJF 的出發點。
- 結論：平均 waiting time = (6 + 0 + 3) / 3 = 3 ms，比 P1 先到時的 17 ms 大幅降低。
- 補充：與上一張的 17 ms 比較，burst 完全相同，只改變到達順序，平均 waiting time 就降到 3 ms，所以 FCFS 的平均 waiting time 依賴到達順序，通常不是最小。短的先執行平均 waiting time 較小，這就是接下來 SJF 的想法。

## 第 25 張：Convoy effect：短的 process 排在長的後面

講稿：

- Burst 為 24 ms、3 ms、3 ms 的三個 process：長的先到時 FCFS 平均 waiting time 17 ms，長的最後到時只有 3 ms。

## 第 26 張：SJF (Shortest-Job-First)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- SJF：每次選下一個 CPU burst 最短的 process 執行。所有 process 同時到達時，SJF 的平均 waiting time 最小；到達時間不同時，preemptive SJF 最小。
- 例子：Non-preemptive SJF 執行到 burst 結束才換人，preemptive SJF 在新 process 的 burst 比目前 process 剩下的時間還短時立刻搶走 CPU，又稱 SRTF (shortest-remaining-time-first)。

## 第 27 張：Non-preemptive SJF

講稿：

- 步驟 1：P1 0 / 7、P2 2 / 4、P3 4 / 1、P4 5 / 4 (arrival / burst，ms)。
- 步驟 2：t = 0 只有 P1，P1 執行到結束，7 ms。
- 步驟 3：t = 7 ready queue 有 P2 4、P3 1、P4 4，選最短的 P3。
- 步驟 4：t = 8 P2 與 P4 都是 4，先到的 P2 先執行。
- 步驟 5：t = 12 最後執行 P4，到 16 ms 完成。
- Waiting time = 完成 − arrival − burst，每個 process 完成時出現：P1 完成 7 − 0 − 7 = 0；P3 完成 8 − 4 − 1 = 3；P2 完成 12 − 2 − 4 = 6；P4 完成 16 − 5 − 4 = 7；平均 (0 + 6 + 3 + 7) / 4 = 4 ms。

## 第 28 張：Preemptive SJF

講稿：

- 步驟 1：有新 process 到達或目前的 process 結束時，比較剩餘時間，選最短的執行。
- 步驟 2：t = 0 只有 P1 到達，P1 開始執行。
- 步驟 3：t = 2 P2 到達，P2 的 4 比 P1 剩下的 5 短，P2 搶走 CPU，多一次 context switch。
- 步驟 4：t = 4 P3 到達，P3 的 1 最短，P3 搶走 CPU。
- 步驟 5：t = 5 P3 完成，P4 同時到達，P2 剩下的 2 最短。
- 步驟 6：t = 7 P2 完成，P4 的 4 比 P1 的 5 短。
- 步驟 7：t = 11 P4 完成，只剩 P1，執行剩下的 5 ms。若短 process 不斷到達，P1 可能 starvation。
- 補充：每次搶走 CPU 都要多一次 context switch；短的 process 若一直到達，長的 process 可能一直拿不到 CPU (starvation)。
- Waiting time = 完成 − arrival − burst，每個 process 完成時出現：P3 完成 5 − 4 − 1 = 0；P2 完成 7 − 2 − 4 = 1；P4 完成 11 − 5 − 4 = 2；P1 完成 16 − 0 − 7 = 9；平均 (9 + 1 + 0 + 2) / 4 = 3 ms。

## 第 29 張：Q2．Preemptive SJF 只在哪些時間點重新選擇 process？

講稿：

- 先讓大家選，再按下一步公布答案：B。剩餘時間只會在這兩種時間點改變比較結果，所以只需在這些時間點重新比較，把每個時間點的 ready queue 寫下來就不會漏。

## 第 30 張：預測下一個 CPU Burst

NOTE 欄：

- 第 0 次點擊：SJF 無法事先知道下一個 burst 有多長，只能用過去量到的長度預測。
- 第 1 次點擊：空白
- 第 2 次點擊：α 介於 0 到 1，通常取 1/2，越舊的 burst 權重越小。

講稿：

- 逐列說明：符號，意義；tn，第 n 個 burst 實際量到的長度；τn，先前對第 n 個 burst 的預測，代表過去的歷史；SJF 無法事先知道下一個 burst 有多長，只能用過去量到的長度預測。，α 介於 0 到 1，通常取 1/2，越舊的 burst 權重越小。

## 第 31 張：Exponential Average：α = 1/2、τ0 = 10 ms

動畫：合併為 3 步：初始值與第一次計算各一步，其餘五列是同一個公式的重複，一起出現。

講稿：

- 逐列說明：n，實際 tn (ms)，預測 τn (ms)，計算；0，6，10，初始值；1，4，8，0.5 × 6 + 0.5 × 10；2，6，6，0.5 × 4 + 0.5 × 8；3，4，6，0.5 × 6 + 0.5 × 6；4，13，5，0.5 × 4 + 0.5 × 6；5，13，9，0.5 × 13 + 0.5 × 5；6，13，11，0.5 × 13 + 0.5 × 9

## 第 32 張：Priority Scheduling

講稿：

- Priority Scheduling：每個 process 有一個 priority number，CPU 分給 priority 最高的 process，可以是 preemptive 或 non-preemptive。SJF 就是以預測 burst 長度當 priority。
- Starvation：低 priority 的 process 可能永遠輪不到。1973 年 IBM 7094 關機時，發現一個 1967 年送出的 process 從未執行。
- Aging：隨著等待時間增加，逐漸提高 process 的 priority，例如每 15 分鐘加 1。

## 第 33 張：Round-Robin (RR)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Round-Robin：每個 process 一次最多使用一個 time quantum (通常 10 到 100 ms)，用完就被搶走，排到 ready queue 的尾端。
- 例子：像輪流發言：每人最多講 1 分鐘，沒講完就排回隊伍後面。

## 第 34 張：Round-Robin：Time Quantum 20 ms

NOTE 欄：

- 第 0 次點擊：四個 process 都在 0 ms 到達，依 FIFO 順序排在 ready queue，卡片上的數字是剩餘的 burst (ms)。
- 第 1 次點擊：第一輪由 ready queue 最前面的 process 依序執行，每人最多 20 ms，沒做完就回到尾端；P2 只需 17 ms，提早結束。
- 第 2 次點擊：第二輪 P1、P3 再各用 20 ms，P4 剩 4 ms 用完結束。
- 第 3 次點擊：P1 剩 13 ms，在 134 ms 結束。
- 第 4 次點擊：P3 再跑一個 quantum 到 154 ms，再用剩下的 8 ms，162 ms 全部完成。Waiting time：P1 81、P2 20、P3 94、P4 97 ms，平均 73 ms。

講稿：

- 依投影片內容說明。

## 第 35 張：Time Quantum 的大小

講稿：

- 行為：很大 每個 process 一次就做完，等同 FCFS；很小 頻繁切換，每個 process 都很快得到回應
- 代價：很大 短的 process 要等長的做完；很小 切換 process 的次數變多，存取與載入狀態的 overhead 增加

## 第 36 張：Multilevel Queue (TERM)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Multilevel Queue：把 ready queue 分成多個獨立的 queue，例如 foreground (interactive)與 background (batch)，每個 queue 有自己的 scheduling algorithm。
- 例子：Queue 之間用 fixed priority (高的空了才輪到低的，可能 starvation)，或按比例分 CPU 時間，例如 80 % 與 20 %。

## 第 37 張：Multilevel Feedback Queue

NOTE 欄：

- 第 0 次點擊：新的 job 一律進入 Q0。
- 第 1 次點擊：在 Q0 用完 8 ms 還沒做完，降到 Q1 排隊。
- 第 2 次點擊：降到 Q1 的 process 要等 Q0 空了才執行；Q0 來了新 job 就讓出 CPU。
- 第 3 次點擊：CPU-bound process 沉到 Q2，I/O-bound process 留在上層；process 也能往上移，實作 aging。

講稿：

- 逐列說明：Q0 用 RR，quantum 8 ms，有 process 就執行，沒做完降到 Q1；Q1 用 RR，quantum 16 ms，Q0 空時才執行，沒做完降到 Q2；Q2 用 FCFS，Q0、Q1 都空時才執行，沒做完留在 Q2。
- 「Process 沒做完時」與「何時執行」是兩條不同的規則：前者決定 process 用完 quantum 後排到哪一層，後者決定哪一層先用 CPU。降到下層不是馬上在下層執行，而是排到下層，等上層全部空了才輪到它；一般寫法是 Qi 只在 Q0 到 Qi−1 都空時執行。
- 例子：一個需要 30 ms 的 process 先在 Q0 跑 8 ms，降到 Q1；Q0 空了以後在 Q1 跑 16 ms，還剩 6 ms，降到 Q2；Q0、Q1 都空了才跑完剩下的 6 ms。
- 短 burst 的 I/O-bound process 在 Q0 的 8 ms 內就做完，一直留在高 priority。
- 被問到時：下層執行中，上層來了新 process，上層的 process 會搶走 CPU (preemptive)。

## 第 38 張：定義 Multilevel Feedback Queue 的參數

動畫：合併為 1 步：四個參數的值都只有幾個字，逐列停頓沒有內容可講。

講稿：

- | 參數 | 範例 |；| --- | --- |；| Queue 的數量 | 3 個 |；| 每個 queue 的 algorithm | Q0、Q1 為 RR，Q2 為 FCFS |；| Process 何時升級 | 等太久時提高一層 (aging) |；| Process 何時降級 | 用完 quantum 仍沒做完 |

## 第 39 張：Evaluation Methods

動畫：四種方法逐一說明做法與特性。

講稿：

- | 方法 | 做法 | 特性 |；| --- | --- | --- |；| Deterministic modeling | 以固定的 workload 計算每個演算法的表現 | 結果無法推廣 |；| Queueing model | 數學分析 | 需要假設分布 |；| Simulation | 以亂數或 trace 產生 workload | 成本較高 |；| Implementation | 實際實作在系統中 | 唯一完全準確的方式 |

## 第 40 張：Q3．RR 的 time quantum 設得非常大時，行為等同哪個演算法？

講稿：

- 先讓大家選，再按下一步公布答案：A。Quantum 比任何 burst 都長時，每個 process 一次就能做完，順序就是 ready queue 的到達順序。

## 第 41 張：Special Scheduling Issues

講稿：

- 3.1 Multi-Processor Scheduling；3.2 Multi-core Processor Scheduling；3.3 Real-Time Scheduling；3.4 Operating System Examples

## 第 42 張：Multi-Processor Scheduling

講稿：

- Scheduling：Asymmetric 由一個 master processor 負責；Symmetric (SMP) 每個 processor 自己做 scheduling
- Ready queue：Asymmetric Master 分配工作給其他 processor；Symmetric (SMP) 共用一個 queue，或每個 processor 各有私有 queue
- 同步：Asymmetric 只有 master 存取 kernel 資料，不需在 processor 間同步；Symmetric (SMP) 多個 processor 都會修改 ready queue，需要 lock 等同步機制

## 第 43 張：Multi-Processor 的考量

講稿：

- Processor Affinity：Process 最近用過的資料在目前 processor 的 cache 中，換到別的 processor 要重新填 cache。Soft affinity 盡量不搬，hard affinity 一定不搬。
- NUMA (Non-Uniform Memory Access，非一致記憶體存取)：CPU 與記憶體做在同一塊 board 上時，存取別塊 board 的記憶體較慢，所以把 process 的記憶體配置在它的 CPU 所在的 board。
- Load Balancing：Push migration 把 process 從過載的 processor 推出去；pull migration 由空閒的 processor 拉進來。搬動 process 會抵消 affinity 的好處。

## 第 44 張：Memory Stall (TERM)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Memory Stall：CPU 要的資料不在 cache 中 (cache miss)，必須到記憶體讀取，資料回來之前，這個 thread 無法執行下一個指令，core 只能空等。
- 例子：一段程式每計算 2 個 cycle 就要讀一次記憶體，每次等 4 個 cycle：14 個 cycle 中只有 6 個 cycle 真的在計算。

## 第 45 張：以 Hardware Thread 填補 Memory Stall

講稿：

- 步驟 1：只有一個 thread：每次 stall 的 4 個 cycle 中 core 沒有事做。
- 步驟 2：Core 保存兩份 program counter (PC) 與 register，稱為兩個 hardware thread，例如 Intel Hyper-threading。Thread 0 等記憶體時，core 改從 Thread 1 的 PC 抓指令。
- PC 與 hyper-threading 的關係：一個 hardware thread 就是 core 裡多一套執行狀態，最關鍵的是自己的 PC 和一組 register。Hyper-threading 讓每個 core 有兩個 PC，Fetch 每個 cycle 可以挑一個 PC 抓指令，那道指令帶著它屬於哪個 thread 走完 pipeline。這兩套狀態都在硬體裡，所以換 thread 不必像 context switch 那樣由 OS 把 PC 與 register 存進 PCB 再載回來。
- 結論：一個 core 配兩個 hardware thread，14 個 cycle 中計算的時間從 6 個增加到 10 個。

## 第 46 張：Coarse-grained Multithreading：Stall 時才換 Thread

動畫：時序表一列是一條指令、一欄是一個 cycle，每按一下加入一條指令，它的 F、D、E、M、W 依序出現；接著標示 cache miss、flush 與換 PC，最後標示 Memory 空著的 cycle。數字是示意：五個 stage 的 pipeline，每個 stage 1 個 cycle。

講稿：

- 圖：F 抓指令 (Fetch)、D 解碼 (Decode)、E 執行 (Execute)、M 讀寫記憶體 (Memory)、W 寫回 register (Write Back)。最上面兩列是 T0 PC 與 T1 PC，格子裡是這個 cycle 開始時 PC 的值（示意位址，一道指令 4 byte），有顏色的是這個 cycle Fetch 用的 PC。一個 hardware thread 一個 PC：Intel Hyper-threading 每個 core 2 個，IBM POWER 的 SMT8 每個 core 8 個。
- 步驟 1 到 4：T0 PC 從 0x100 每個 cycle 加 4，T0 的 load、i2、i3、i4 一個 cycle 進一條，T1 PC 一直停在 0x200。Cycle 4 時 F、D、E、M 都是 T0 的指令，W 還沒有指令。
- 步驟 5：load 在 Memory stage 發生 cache miss，要等記憶體很多個 cycle。
- 步驟 6：換 thread 之前，T0 留在 pipeline 的 i2、i3、i4 要丟掉 (flush)，T0 PC 退回 i2 的 0x104，之後從 i2 重新抓。Fetch 改用 T1 PC。
- 步驟 7：T1 i1 在 cycle 5 才進 Fetch，cycle 8 才到 Memory，cycle 9 寫回。
- 步驟 8：Memory stage 在 cycle 5 到 7 沒有產出，共 3 個 cycle，這就是 coarse-grained 換 thread 的代價。
- 為什麼要 flush：coarse 的 pipeline 一次只服務一個 thread，跟在 load 後面的指令都是 T0 的，不能和 T1 的指令混在一起，只能丟掉再從頭填 T1。
- 結論：Coarse-grained 只在 stall 時換 thread，換之前要 flush，Memory stage 空了 3 個 cycle。

## 第 47 張：Fine-grained Multithreading：每個 Cycle 換 Thread

動畫：與第 44 張同一個時序表，同樣的五個 stage 與示意數字。

講稿：

- 步驟 1 到 4：Fetch 每個 cycle 輪流用 T0 PC 與 T1 PC 抓指令：T0 load、T1 i1、T0 i2、T1 i2。沒用到的 PC 保持原值，例如 cycle 2 T0 PC 停在 0x104。Pipeline 裡同時有兩個 thread 的指令，每道指令帶著自己的 thread 編號，每個 stage 依編號使用那個 thread 的 register。
- 步驟 5：和第 44 張一樣，load 在 cycle 4 的 Memory stage 發生 cache miss。
- 步驟 6：只丟掉 T0 自己的 i2，T1 的指令照常往下走。
- 步驟 7：T0 PC 退回被丟掉的 i2 的 0x104，T0 在等記憶體，cycle 5 的 Fetch 只用 T1 PC 抓 T1 i3。
- 步驟 8：Memory stage 只有 cycle 6 沒有產出，那原本是 T0 i2 的位置，共 1 個 cycle；第 44 張是 3 個。
- 被問到時：fine-grained 的硬體比較複雜，每個 stage 都要記得指令屬於哪個 thread，兩套 register 要能同時使用。
- 結論：Fine-grained 輪流抓兩個 thread 的指令，miss 時只丟掉 T0 的，Memory 只空 1 個 cycle。

## 第 48 張：SMT：同一個 Cycle 發出兩個 Thread 的指令

動畫：上下兩組 issue slot，一列是一個 slot、一欄是一個 cycle。每組上面兩列是 T0 PC 與 T1 PC，格子裡是那個 thread 下一道指令的位址，有顏色的是這個 cycle 有指令發出的 thread。先出現 fine-grained 並標示空著的 slot 與算式，再出現 SMT 並標示空著的 slot，最後是它的算式。數字是示意：2-wide core，每個 thread 一個 cycle 只有 1 道指令能發出（後面的指令要等前面的結果），T0 load 的資料在 cycle 5 才到。

講稿：

- 步驟 1：第 44、45 張的 pipeline 一個 cycle 只能抓一道指令，這裡換成 2-wide (superscalar) core：每個 cycle 有 2 個 issue slot，最多發出 2 道指令。T0 load 在 cycle 1 cache miss，T0 PC 停在 0x104，等到 cycle 5 才能繼續。
- 步驟 2：Fine-grained 一個 cycle 只用一個 PC，只發出一個 thread 的指令。這個 thread 一個 cycle 只有 1 道指令能發出，所以 Slot 2 一直空著，12 個 slot 空 6 個。Cycle 3 本來輪到 T0，T0 在等記憶體，改由 T1 發出。
- 步驟 3：SMT (simultaneous multithreading) 不必輪流，同一個 cycle 可以同時用 T0 PC 與 T1 PC，發出兩個 thread 的指令，例如 cycle 1、5、6 兩個 PC 都有顏色。Intel 的 Hyper-threading 與 AMD Zen 都是 SMT，每個 core 2 個 hardware thread。
- 步驟 4：Cycle 2 到 4 T0 在等記憶體，只有 T1 有指令能發出，Slot 2 空著。
- 步驟 5：SMT 只空 12 − 9 = 3 個 slot，是 fine-grained 的一半。
- 被問到時：fine-grained 與 coarse-grained 在實際的 CPU 上：fine-grained 的例子是 Sun UltraSPARC T1，coarse-grained 的例子是 Intel Itanium 的 Montecito。現在的桌機與伺服器 CPU 多半是 SMT。SMT 也是一個 hardware thread 一個 PC，每個 core 有幾個 hardware thread 就有幾個 PC。
- 結論：SMT 在同一個 cycle 發出兩個 thread 的指令，12 個 slot 只空 3 個，fine-grained 空 6 個。

## 第 49 張：Coarse-grained 與 Fine-grained 的比較

動畫：逐列揭示兩邊的值。

講稿：

- 換 thread 的時機：Coarse-grained 發生 stall（例如 cache miss）時；Fine-grained 每個 cycle 輪流。
- Pipeline 裡的 thread：Coarse-grained 一次只有一個；Fine-grained 同時有多個，指令帶 thread 編號。
- 換 thread 的代價：Coarse-grained flush 後重新填滿 pipeline；Fine-grained 只丟掉卡住的 thread 的指令。
- 例子中 Memory 沒有產出：Coarse-grained 3 個 cycle（cycle 5 到 7）；Fine-grained 1 個 cycle（cycle 6）。

## 第 50 張：Real-Time：重點是趕上 Deadline，不是速度

講稿：

- 錯過 deadline：Soft real-time 不希望發生，但不會立即造成嚴重後果；Hard real-time 造成根本性的失敗
- 例子：Soft real-time Multimedia streaming；Hard real-time 核電廠控制器

## 第 51 張：Rate-Monotonic (RM)

動畫：先講定義；第一下出現 period 與 execution 表格，第二下出現欄位的意思，第三下填入 priority。

講稿：

- Rate-Monotonic：Fixed-priority：period 越短，priority 越高，task 的 priority 固定不變。
- 第三下之前可先問聽眾：哪個 task 的 priority 最高？
- 例子：T1 = (4, 1)、T2 = (5, 2)、T3 = (20, 5)，格式為 (period, execution)：period 是每隔多久釋放一個新的 job，execution 是每個 job 需要的 CPU 時間，deadline 是下一個 period 開始的時間。T1 每 4 ms 要 1 ms 的 CPU；period 4 小於 5 小於 20，所以 priority T1 最高、T3 最低。

## 第 52 張：Rate-Monotonic 的排程

講稿：

- 步驟 1：0 ms 三個 task 同時釋放：依 priority 執行 T1、T2，剩下的時間給 T3。
- 步驟 2：4 ms 與 5 ms T1、T2 再次釋放，立刻搶走 CPU，T3 只能用空檔。
- 步驟 3：8 ms T1 釋放並執行。9 ms 時 T2 的上一個 job 已做完、下一個要到 10 ms 才釋放，只剩 T3 可執行。
- 步驟 4：10 ms T2 執行，12 ms T1 執行，13 到 15 ms T3 做完最後 2 ms，趕上 deadline 20 ms。
- 步驟 5：15 ms 後只剩 T1、T2 的新 job，18 到 20 ms 閒置；RM 是固定 priority 中最佳的演算法。
- 結論：使用率合計 90 %，高於 3 個 task 的上界 78 %，不保證可排程，這組仍全部趕上。
- 補充：CPU 使用率 = 1/4 + 2/5 + 5/20 = 0.9 (90 %)。三個 task 的上界 3(2^(1/3) − 1) ≈ 78 %，90 % 超過上界，因此上界無法保證，要像這張一樣畫出 20 ms 內的排程確認；這組剛好每個 job 都趕上 deadline。
- 補充：RM 在 fixed-priority 演算法中是最佳的：RM 排不出來的 task set，其他 fixed-priority 演算法也排不出來。

## 第 53 張：Earliest-Deadline-First (EDF)

動畫：先講定義；第一下出現 period 與 execution 表格，第二下出現欄位的意思，第三下填入第一個 deadline。

講稿：

- Earliest-Deadline-First：Dynamic-priority：目前 job 的 deadline 越早，priority 越高，因此同一個 task 的 priority 會隨 deadline 改變。
- 例子：T1 = (2, 0.9)、T2 = (5, 2.3)，格式為 (period, execution)：period 是每隔多久釋放一個新的 job，execution 是每個 job 需要的 CPU 時間，deadline 是下一個 period 開始的時間。例如 T1 在 0 ms 釋放的 job 必須在 2 ms 前做完 0.9 ms。

## 第 54 張：Earliest-Deadline-First 的排程

講稿：

- 步驟 1：job 釋放時宣告 deadline。T1 的 2 較早，先執行；T2 執行到 T1 下次釋放。
- 步驟 2：4 ms T1 的 deadline 是 6，T2 的 deadline 是 5，T2 先做完，T1 延後到 4.1 ms。
- 步驟 3：5 ms T2 的第二個 job 釋放，deadline 10，T1 的 deadline 較早時仍先執行。
- 步驟 4：9.1 ms T2 做完第二個 job，CPU 閒置。使用率 91 %，理論上限 100 %，實務上有 overhead。
- 結論：T2 的片段依序為 1.1、1.2、1.0、1.1、0.2 ms。EDF 只看 deadline：task 不必週期性，burst 也不需固定。
- 補充：Process 變成可執行時要告知系統它的 deadline，scheduler 才能比較；EDF 不需要 process 是週期性的，每次的 CPU burst 也不需固定。
- 補充：CPU 使用率 = 0.9/2 + 2.3/5 = 0.91 (91 %)。理論上使用率到 100 % 的 task set EDF 都排得出來，實務上 context switch 與 interrupt 的 overhead 讓 100 % 做不到。

## 第 55 張：Q4．EDF 與 Rate-Monotonic 的主要差別是什麼？

講稿：

- 先讓大家選，再按下一步公布答案：C。RM 依 period 給固定的 priority；EDF 每次依目前 job 的 deadline 重新決定，所以同一個 task 有時高、有時低。

## 第 56 張：Operating System Examples

動畫：各作業系統逐一說明。

講稿：

- | 系統 | 做法 | Priority 與 time quantum |；| --- | --- | --- |；| Solaris | Priority-based multilevel feedback queue，六種 class | Priority 越高，time slice 越小 |；| Windows XP | Multilevel feedback queue，priority 0 到 31，同層 RR | Real-time class 以外 priority 會動態改變 |；| Linux | Preemptive priority，2.6 版起 kernel mode 也可被搶 | 數字越小越高；O(1) scheduler 中 priority 越高則 quantum 越長 |

## 第 57 張：Linux Scheduler 的兩個 Priority 範圍

講稿：

- Priority 範圍：Real-time task 0 到 99；其他 task 100 到 139
- Priority 類型：Real-time task Static；其他 task 依 interactivity 動態調整

## 第 58 張：重點整理

講稿：

- Non-preemptive 只在 process 進入 waiting 或結束時換；preemptive 在 interrupt 或 I/O 完成時也能換。；Completion − arrival − burst。；同時到達時平均 waiting time 最小，preemptive 版又稱 SRTF。；Priority scheduling 用 aging 避免 starvation。；太大等於 FCFS，太小 overhead 高。

## 第 59 張：Process Scheduling

講稿：

- CPU burst、scheduler 與四個 scheduling 時機；FCFS、SJF、Priority、RR、Multilevel Feedback Queue；Multi-processor、multi-core 與 real-time scheduling
