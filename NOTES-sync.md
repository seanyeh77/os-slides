# Process Synchronization 講稿

每張投影片列出 NOTE 欄的逐步重點，以及講者要說的內容。

## 第 1 張：Process Synchronization

講稿：

- 多個 process 存取 shared data 時如何保持一致

## 第 2 張：學習目標

講稿：

- 說明 race condition 與 critical section problem 的三個 requirement；判斷 Peterson、Bakery、TestAndSet 等解法是否滿足這些 requirement；以 semaphore 與 monitor 解決同步與執行順序的問題

## 第 3 張：Race Condition

講稿：

- 1.1 Shared Data 的同時存取；1.2 Critical-Section Problem

## 第 4 張：Shared Data (TERM)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Shared Data：多個 process 或 thread 都能讀寫的同一份資料，例如共用記憶體中的變數。
- 例子：Producer 放入 item 時把 counter 加 1，consumer 取出 item 時把 counter 減 1，兩者共用 counter。

## 第 5 張：一行程式是多個指令

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：counter++ 是讀出、加 1、寫回三個指令。
- 第 2 次點擊：counter-- 也是三個指令，context switch 可以發生在任意兩個指令之間。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 6 張：Counter 初始為 5 的一種 Interleaving

NOTE 欄：

- 第 0 次點擊：counter++ 與 counter-- 各是 3 個指令。
- 第 1 次點擊：Producer 把 counter 的 5 讀進 ax。
- 第 2 次點擊：ax 加 1 成為 6，此時發生 context switch。
- 第 3 次點擊：Consumer 讀到的 counter 仍是 5。
- 第 4 次點擊：bx 減 1 成為 4。
- 第 5 次點擊：ax 的 6 寫回 counter。
- 第 6 次點擊：bx 的 4 蓋掉 6，沒有任何錯誤訊息。正確結果應為 5，換個順序也可能是 6。

講稿：

- 依投影片內容說明。

## 第 7 張：Race Condition (TERM)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Race Condition：多個 process 同時存取並修改 shared data，最後的結果取決於誰最後完成。
- 例子：Producer 與 consumer 同時修改初始為 5 的 counter，結果可能是 4、5 或 6。單處理器上可以關閉 interrupt，或讓 process 不會在執行中途被換下，來避免。

## 第 8 張：Critical Section (CS)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Critical Section：每個 process 中存取 shared data 的程式碼。目標：一個 process 在它的 CS 中時，其他 process 不能進入它們的 CS。
- 例子：counter++ 與 counter-- 這兩行就是 producer 與 consumer 的 critical section。

## 第 9 張：程式的四個 Section

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：Entry section：取得進入 CS 的許可。
- 第 2 次點擊：Critical section：修改 shared data。
- 第 3 次點擊：Exit section：釋放許可。
- 第 4 次點擊：Remainder section：其餘的程式。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 10 張：解法必須滿足的三個 Requirement

講稿：

- Mutual Exclusion：Process P 在它的 CS 中時，其他 process 不能在它們的 CS 中。
- Progress：沒有 process 在 CS 中、且有 process 想進入時，不能無限期地延後它們的選擇。
- Bounded Waiting：一個 process 提出要求後，其他 process 插隊進入 CS 的次數必須有上限。

## 第 11 張：判斷 Requirement 時找反例

動畫：先列出三個 requirement，再逐列揭曉要找的反例。

講稿：

- | Requirement | 要找的反例 |；| --- | --- |；| Mutual Exclusion | 兩個 process 同時在 CS 中的 interleaving |；| Progress | 沒有人在 CS，想進入的 process 卻都進不去 |；| Bounded Waiting | 某個 process 可以一直被別人插隊 |；找不到反例時，再說明為什麼成立。

## 第 12 張：Q1．CS 沒有人在用，兩個想進入的 process 卻都在等，違反哪一項？

講稿：

- 先讓大家選，再按下一步公布答案：B。Progress 要求：沒有 process 在 CS 中、且有人想進入時，不能無限期延後。兩個都卡住正是違反 progress。

## 第 13 張：Software Solutions

講稿：

- 2.1 以 turn 輪流；2.2 Peterson's Solution；2.3 Bakery Algorithm

## 第 14 張：以 turn 輪流進入

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：只有兩個 process：P0 與 P1。
- 第 2 次點擊：turn 等於 i 才能進入 CS。
- 第 3 次點擊：離開時把 turn 交給對方。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 15 張：以 turn 輪流的分析

講稿：

- Mutual Exclusion：是否成立 成立；原因 turn 同時只有一個值
- Progress：是否成立 不成立；原因 必須嚴格輪流，P1 不想進入時，P0 用完一次就再也進不去
- Bounded Waiting：是否成立 成立；原因 對方最多先進入一次

## 第 16 張：Peterson's Solution

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：flag[i] 為 true 表示 Pi 想進入 CS。
- 第 2 次點擊：先把 turn 讓給對方。
- 第 3 次點擊：對方沒準備好，或輪到自己時，才進入 CS。
- 第 4 次點擊：離開時表示自己不再需要 CS。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 17 張：Peterson's Solution 的證明

講稿：

- Mutual Exclusion：若兩者都在 CS，flag[0] 與 flag[1] 都是 true，P0 需要 turn 為 0、P1 需要 turn 為 1。兩人都寫過 turn，最後只會留下一個值，矛盾。
- Progress：P1 沒準備好時 flag[1] 為 false，P0 直接進入，兩者都準備好時，turn 是哪個值就由誰進入。
- Bounded Waiting：P1 離開時把 flag[1] 設為 false，即使它立刻又想進入，也會把 turn 設為 0，讓 P0 先進入。

## 第 18 張：對調前兩行：turn = j 先於 flag[i] = TRUE

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：空白
- 第 2 次點擊：空白
- 第 3 次點擊：空白
- 第 4 次點擊：空白
- 第 5 次點擊：兩個 process 同時在 CS，mutual exclusion 被破壞，所以兩行的順序不能對調。

講稿：

- 逐列說明：步驟，執行者，動作，結果；1，P0，turn = 1，turn = 1；2，P1，turn = 0，turn = 0；3，P1，flag[1] = TRUE，flag[0] 仍為 false；4，P1，檢查 flag[0] && turn == 0，條件不成立，進入 CS；5，P0，flag[0] = TRUE，檢查 turn == 1，turn 為 0，也進入 CS

## 第 19 張：Q2．Peterson 中 P0 等待時，P1 離開又立刻想再進入，結果為何？

講稿：

- 先讓大家選，再按下一步公布答案：C。P1 重新進入時執行 turn = 0，覆蓋 P0 的設定，所以 P0 最多等 P1 一次，滿足 bounded waiting。

## 第 20 張：Producer 與 Consumer 的 CS 範圍

講稿：

- 開始：左邊是 producer，右邊是 consumer，兩者共用 counter。標示的範圍就是 entry 與 exit section 包住的 CS。先把整個迴圈都包進 CS，請聽眾判斷結果。
- 第 1 次點擊：錯誤。Consumer 先進入時，在 CS 內的 while (counter == 0) 等資料，producer 卻進不了 CS 放資料，兩邊互等，deadlock。
- 第 2 次點擊：改成只包 counter 的更新與 computing()，再請聽眾判斷。
- 第 3 次點擊：結果正確，但 computing() 不碰共用資料，也被鎖住，另一方只能等，效能差。
- 第 4 次點擊：再縮到只包 counter++ 與 counter--，請聽眾判斷。
- 第 5 次點擊：結果正確，CS 最短，其他程式可以同時執行，concurrency 最高。

## 第 21 張：Bakery Algorithm (n processes)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Bakery Algorithm：像麵包店抽號碼牌：進入 CS 前先拿一個號碼，號碼最小的先進入。號碼可能重複，相同時 process 編號 i 較小的先。
- 例子：比較規則 (a, b) 小於 (c, d)：a 小於 c，或 a 等於 c 且 b 小於 d。例如 (6, 1) 小於 (6, 4)。

## 第 22 張：Bakery Algorithm

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：拿號碼：目前最大的號碼加 1，拿號碼期間 choosing 為 true。
- 第 2 次點擊：Pj 正在拿號碼時先等它拿完，才能比較。
- 第 3 次點擊：有號碼且比自己小的 process 都要先讓它進入。
- 第 4 次點擊：離開 CS 時把號碼歸 0。process 依 first-come, first-served 進入，滿足 bounded waiting。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 23 張：少了 choosing 的問題

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：空白
- 第 2 次點擊：空白
- 第 3 次點擊：有 choosing 時，P4 會等 P1 拿完號碼，兩者都是 6 之後才依 (num, i) 決定順序。

講稿：

- 逐列說明：步驟，狀態，結果；1，目前最大號碼是 5，P1 與 P4 同時拿號碼，num[1] 與 num[4] 都將是 6；2，P4 先寫入 6，號碼 5 的 process 已離開，此時 num[1] 仍是 0，P4 認為 P1 不想進入，進入 CS；3，P1 接著寫入 6，比較 (6, 1) 小於 (6, 4)，P1 不用等 P4，也進入 CS；有 choosing 時，P4 會等 P1 拿完號碼，兩者都是 6 之後才依 (num, i) 決定順序。

## 第 24 張：Bakery：P0 先到，P1 與 P2 同時到

講稿：

- 逐列說明：階段，choosing，num，狀態；1，[F, F, F]，[1, 0, 0]，P0 拿到 1；2，[F, T, T]，[1, 0, 0]，P1、P2 開始拿號碼，P0 等 choosing[1]；3，[F, T, T]，[1, 2, 2]，P1、P2 同時算出 max + 1 = 2；4，[F, F, F]，[1, 2, 2]，(1, 0) 最小，P0 進入 CS；5，[F, F, F]，[0, 2, 2]，P0 離開，號碼歸 0；6，[F, F, F]，[0, 2, 2]，(2, 1) 小於 (2, 2)，P1 先進入；7，[F, F, F]，[0, 0, 2]，P1 離開，P2 進入 CS

## 第 25 張：Q3．P2 與 P5 都拿到號碼 3，且沒有更小的號碼，誰先進入 CS？

講稿：

- 先讓大家選，再按下一步公布答案：A。(3, 2) 小於 (3, 5)：號碼相同時比較 process 編號，編號小的先進入。

## 第 26 張：Synchronization Tools

講稿：

- 3.1 Pthread Mutex 與 Condition Variable；3.2 Synchronization Hardware；3.3 Semaphores

## 第 27 張：Pthread Mutex

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：宣告並初始化 mutex。
- 第 2 次點擊：lock 與 unlock 包住 CS。
- 第 3 次點擊：用完後銷毀。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 28 張：Condition Variable (CV)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Condition Variable：代表某個條件：thread 可以等待它發生 (wait)，或通知等待中的 thread 它已發生 (signal 叫醒一個、broadcast 叫醒全部)。
- 例子：一個 thread 要在 x 等於 0 時行動，另一個 thread 負責遞減 x，前者在 CV 上 wait，後者把 x 減到 0 時 signal。

## 第 29 張：CV 的操作都在 Mutex 鎖住時進行

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：空白
- 第 2 次點擊：wait 會在 sleep 的同時釋放 lock，否則對方拿不到 lock。
- 第 3 次點擊：空白
- 第 4 次點擊：空白
- 第 5 次點擊：檢查條件與進入 sleep 之間不能插入 signal，否則 signal 會遺失，所以 CV 操作必須在 mutex 內。

講稿：

- 逐列說明：步驟，等待的 thread，發出 signal 的 thread；1，Lock mutex；2，wait()：sleep 並釋放 lock，Lock mutex；3，被叫醒，但 lock 在對方手上，signal()；4，重新取得 lock，繼續執行，Release lock；5，Release lock

## 第 30 張：Hardware Support

講稿：

- 修改可能被中斷：CS problem 的根源是修改 shared variable 的過程可能被 interrupt。
- Disable Interrupt：Multiprocessor 上其他 CPU 仍在執行，而且 clock interrupt 也無法發生，時鐘與 scheduling 都受影響。
- Atomic Instruction：硬體提供以不可分割的單位執行的指令，例如 TestAndSet 與 Swap。

## 第 31 張：TestAndSet

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：回傳 lock 原本的值，並把 lock 設為 TRUE，整個動作不可分割。
- 第 2 次點擊：拿到 FALSE 表示原本沒人用，自己成功上鎖。
- 第 3 次點擊：離開時把 lock 設回 FALSE。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 32 張：Swap

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：lock 為 FALSE 時，交換後 key 變 FALSE、lock 變 TRUE，跳出迴圈。
- 第 2 次點擊：離開時把 lock 設回 FALSE。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 33 張：Hardware 解法的分析

講稿：

- Mutual Exclusion：TestAndSet 成立，兩者相同
- Progress：TestAndSet 成立，兩者相同
- Bounded Waiting：TestAndSet 不成立：lock 釋放時誰搶到是隨機的，兩者相同

## 第 34 張：Semaphore (TERM)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Semaphore：記錄某種資源還有幾個可用的整數，只能透過兩個 atomic 操作存取：wait 與 signal。只有 1 個時稱為 binary semaphore (mutex lock)，多於 1 個稱為 counting semaphore。
- 例子：3 台印表機用 counting semaphore，初始值 3：每借一台 wait 一次，歸還時 signal 一次。

## 第 35 張：Spinlock 實作

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：S 小於等於 0 時在迴圈中空轉，一直佔用 CPU，稱為 busy waiting。
- 第 2 次點擊：signal 把可用數量加 1。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 36 張：POSIX Semaphore

動畫：合併為 1 步：五個 routine 的說明都只有一兩個詞，逐列停頓沒有內容可講。

講稿：

- | Routine | 功能 |；| --- | --- |；| sem_init(sem, pshared, value) | 初始化，value 是初始值 |；| sem_wait(sem) | wait |；| sem_post(sem) | signal |；| sem_getvalue(sem, valptr) | 取得目前的值 |；| sem_destroy(sem) | 銷毀 |；Semaphore 屬於 POSIX 標準，但不屬於 Pthread，沒有 thread 也能使用。

## 第 37 張：以 Semaphore 解 n 個 Process 的 CS

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：初始值 1：第一個 process 把它減為 0 進入，其他人等待。
- 第 2 次點擊：Progress 成立，bounded waiting 則取決於 wait 的實作，例如 queue 是否 FIFO。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 38 張：Non-busy Waiting 實作

NOTE 欄：

- 第 0 次點擊：Semaphore 是 value 加上一個 process queue L。
- 第 1 次點擊：先減 1，減完小於 0 表示資源不夠，加入 queue 並 sleep，不佔用 CPU。
- 第 2 次點擊：先加 1；加完仍小於等於 0 表示有人在等，叫醒一個。value 為負時，絕對值就是等待的 process 數。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 39 張：S.value 初始為 1，FIFO Queue

NOTE 欄：

- 第 0 次點擊：wait：value 減 1，小於 0 就 block。signal：value 加 1，小於等於 0 就叫醒一個。
- 第 1 次點擊：P0 wait：value 為 0，進入 CS。
- 第 2 次點擊：P1 wait：value 為 -1，P1 進入 S.L 並 block。
- 第 3 次點擊：P2 wait：value 為 -2，P2 排在 P1 後面，絕對值 2 是等待中的 process 數。
- 第 4 次點擊：P0 signal：value 為 -1，叫醒 S.L 的第一個 P1。
- 第 5 次點擊：P1 signal：value 為 0，叫醒 P2，S.L 已空。

講稿：

- 依投影片內容說明。

## 第 40 張：如何讓 wait 與 signal 成為 Atomic

講稿：

- Disable Interrupt：執行 wait 與 signal 期間關閉 interrupt。
- Hardware 或 Software 解法：用 TestAndSet、Swap，或 Peterson、Bakery 保護 wait 與 signal 本身，在 sleep 或 wakeup 之前先離開。
- 極短的 Busy Waiting：Entry section 仍會 busy waiting，但只限於 wait 與 signal 的約 10 個指令。

## 第 41 張：以 Semaphore 控制執行順序

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：初始值 0：P2 先執行到 wait 也會等待。
- 第 2 次點擊：P1 做完 S1 才 signal，P2 才能執行 S2。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 42 張：Precedence Graph

動畫：依執行順序逐層畫出 statement，聽眾跟著看出哪些可以同時執行。

講稿：

- 結論：每條邊一個初始為 0 的 semaphore，例如 P6 執行 wait(f) 與 wait(d)。

## 第 43 張：Precedence Graph 的程式

NOTE 欄：

- 第 0 次點擊：所有 semaphore 初始為 0。
- 第 1 次點擊：P1 沒有前驅，做完 S1 通知兩個後繼。
- 第 2 次點擊：P6 有兩個前驅 P4 與 P3。
- 第 3 次點擊：P7 等 P5 與 P6 都完成。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 44 張：Deadlock 與 Starvation

講稿：

- 意義：Deadlock 兩個以上 process 無限期等待對方釋放資源；Starvation 某個 process 無限期等不到資源，其他 process 仍在前進
- 例子：Deadlock P0 wait(S) 再 wait(Q)，P1 wait(Q) 再 wait(S)；Starvation Semaphore 的 queue 使用 LIFO

## 第 45 張：Q4．Non-busy waiting semaphore 的 S.value 為 −3，代表什麼？

講稿：

- 先讓大家選，再按下一步公布答案：B。wait 先減 1 再判斷，所以每多一個等待的 process，value 就再減 1，因此負值的絕對值就是 queue 中的 process 數。

## 第 46 張：Classical Problems and Monitors

講稿：

- 4.1 Classical Synchronization Problems；4.2 Monitors；4.3 Atomic Transactions

## 第 47 張：測試同步機制的三個問題

講稿：

- Bounded-Buffer：一組 n 個 buffer。Producer 沒有空 buffer 時等待；consumer 所有 buffer 都空時等待。
- Readers-Writers：多個 reader 可以同時讀，writer 必須獨佔。First 版本 reader 優先；second 版本 writer 準備好後不再讓新的 reader 開始。
- Dining-Philosophers：每人在思考與吃飯之間切換，吃飯需要左右兩支筷子，一次拿一支。五人同時拿起左邊的筷子就會 deadlock。

## 第 48 張：First Readers-Writers

NOTE 欄：

- 第 0 次點擊：wrt 保護寫入，mutex 保護 readcount。
- 第 1 次點擊：第一個 reader 取得 wrt，後面的 reader 直接進來讀。
- 第 2 次點擊：最後一個 reader 離開時才釋放 wrt。
- 第 3 次點擊：只要一直有 reader，readcount 不會回到 0，writer 可能 starvation。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 49 張：Semaphore 的正確性依賴程式設計者

講稿：

- 每個 process 都必須在正確的位置、以正確的順序呼叫 wait 與 signal，一處錯誤就會破壞同步。

## 第 50 張：Monitor (TERM)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Monitor：高階語言的結構，把 shared data 與操作它的 procedure 包在一起，類似 class。Monitor 保證同一時間只有一個 process 在 monitor 內 active。
- 例子：Procedure 只能存取 monitor 內的變數與自己的參數。Concurrent Pascal、C#、Java 都有類似的設計。

## 第 51 張：Condition (monitor 內的等待)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Condition：宣告 condition x; 讓 process 在 monitor 內等待。x.wait() 暫停呼叫者；x.signal() 恰好恢復一個被暫停的 process，沒有人等待時沒有效果。
- 例子：哲學家拿不到筷子時執行 self[i].wait()，鄰居放下筷子後以 self[i].signal() 叫醒他。

## 第 52 張：兩種 signal 的差異

講稿：

- 有 process 在等：Monitor x.signal() 恢復其中一個；Semaphore signal() value 加 1，並叫醒一個
- 沒有 process 在等：Monitor x.signal() 沒有效果，不會被記住；Semaphore signal() value 仍加 1，之後的 wait 可直接通過

## 第 53 張：Dining Philosophers 的 Monitor

NOTE 欄：

- 第 0 次點擊：state[5] 記錄每人是 thinking、hungry 或 eating，self[5] 是 condition。
- 第 1 次點擊：想吃時先變 hungry，試著吃，吃不到就 wait。
- 第 2 次點擊：放下筷子後檢查左右鄰居能不能吃。
- 第 3 次點擊：左右都沒在吃且自己 hungry 才變 eating；兩支筷子一起拿，所以不會 deadlock。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 54 張：P1 與 P2 是鄰居，先後呼叫 pickup

講稿：

- 逐列說明：步驟，呼叫，結果；1，P1 pickup(1)，P0 與 P2 都沒在吃，P1 變 eating；2，P2 pickup(2)，鄰居 P1 在吃，P2 執行 self[2].wait()；3，P1 putdown(1)，test(2) 成立，P2 變 eating 並被 signal 叫醒；4，P2 putdown(2)，全部回到 thinking

## 第 55 張：Java 的同步工具

講稿：

- 對應：Synchronized method Monitor；Synchronized statement Mutex lock
- Lock：Synchronized method 被呼叫的 method 所屬的物件；Synchronized statement 指定的物件，只鎖住一個區塊

## 第 56 張：Q5．沒有 process 在等待時呼叫 monitor 的 x.signal()，會怎樣？

講稿：

- 先讓大家選，再按下一步公布答案：C。Monitor 的 signal 不會被記住；semaphore 的 signal 則一定把 value 加 1。

## 第 57 張：Atomic Transaction (TERM)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Atomic Transaction：執行單一邏輯功能的一組操作，要嗎全部完成 (commit)，要嗎完全不發生 (abort 後 roll back，復原所有修改)。
- 例子：轉帳：從 A 扣款與存入 B 必須一起成功，中途失敗時，A 的扣款也要復原。

## 第 58 張：Log-Based Recovery

講稿：

- Write-ahead Logging：每次 write 先在 stable storage 記下 transaction、資料名稱、舊值與新值，以及 Ti starts、Ti commits。故障後用 undo 回到舊值、redo 套用新值。
- Checkpoint：定期把 log 與修改過的資料寫入 stable storage，再寫一筆 checkpoint 記錄。Recovery 只需處理最後一個 checkpoint 時尚未完成，以及之後才開始的 transaction。

## 第 59 張：重點整理

講稿：

- 判斷解法時逐項找反例。；flag 表示想進入，turn 讓給對方。；號碼小的先，相同比編號。；負值的絕對值是等待數。；沒人等待時不會被記住。

## 第 60 張：Process Synchronization

講稿：

- Race condition 與 critical section 的三個 requirement；Peterson、Bakery、TestAndSet、Swap；Semaphore、classical problems、monitor 與 atomic transaction
