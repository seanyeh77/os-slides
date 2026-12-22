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

- Critical Section：每個 process 中存取 shared data、與其他 process 同時執行會出錯的程式碼。目標：一個 process 在它的 CS 中時，其他 process 不能進入它們的 CS。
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

## 第 13 張：小結：Race Condition 與 Critical Section

講稿：

- 先說問題，再說解法要包住哪一段，最後是判斷解法的三個 requirement。
- 後面每一種解法，都回到這三項逐一檢查。

## 第 14 張：Software Solutions

講稿：

- 2.1 以 turn 輪流；2.2 Peterson's Solution；2.3 Bakery Algorithm

## 第 15 張：Strict Alternation：P0 與 P1 依 turn 輪流進入 CS

圖說：

- 第 0 次點擊：只有 P0 與 P1，j 是對方。turn 初始為 0，表示輪到 P0。
- 第 1 次點擊：P1 先到，但 turn 是 0，P1 只能等待，反覆檢查 turn。
- 第 2 次點擊：P0 檢查 turn 為 0，輪到自己，P0 進入 CS。
- 第 3 次點擊：P0 離開時把 turn 設為 1，交給 P1，P1 進入 CS。
- 第 4 次點擊：P1 離開時把 turn 設回 0，又輪到 P0。

講稿：

- 左邊的狀態與右邊的程式標出同一個動作。每按一下說明一個動作，先請聽眾預測下一步由誰前進、執行哪一行，再按下一步。

## 第 16 張：以 turn 輪流的分析

講稿：

- Mutual Exclusion：是否成立 成立；原因 turn 同時只有一個值
- Progress：是否成立 不成立；原因 必須嚴格輪流，P1 不想進入時，P0 用完一次就再也進不去
- Bounded Waiting：是否成立 成立；原因 對方最多先進入一次

## 第 17 張：Peterson：P0 與 P1 同時想進入

圖說：

- 第 0 次點擊：flag[i] 表示 Pi 想進入 CS，turn 表示同時想進入時由誰先。
- 第 1 次點擊：P0 想進入，先把 flag[0] 設為 TRUE。
- 第 2 次點擊：P1 也想進入，把 flag[1] 設為 TRUE。
- 第 3 次點擊：P0 把 turn 設為 1，讓 P1 先。
- 第 4 次點擊：P1 把 turn 設為 0，讓 P0 先，蓋掉 P0 寫的 1。
- 第 5 次點擊：對方的 flag 為 TRUE 且 turn 是對方時才等待。turn 為 0，P0 進入，P1 等待。
- 第 6 次點擊：P0 離開時把 flag[0] 設為 FALSE，P1 進入 CS。

講稿：

- 左邊的狀態與右邊的程式標出同一個動作。每按一下說明一個動作，先請聽眾預測下一步由誰前進、執行哪一行，再按下一步。

## 第 18 張：Peterson's Solution 的證明

講稿：

- Mutual Exclusion：兩者都先設 flag 再寫 turn。假設 P0 較晚寫，turn 為 1，而 P1 的 flag 早已是 true，所以 P0 檢查時兩個條件都成立，必須等待。較晚寫 turn 的人一定等待，前提是 flag 先設好。
- Progress：P1 沒準備好時 flag[1] 為 false，P0 直接進入，兩者都準備好時，turn 是哪個值就由誰進入。
- Bounded Waiting：P1 離開時把 flag[1] 設為 false，即使它立刻又想進入，也會把 turn 設為 0，讓 P0 先進入。

## 第 19 張：對調前兩行：turn = j 先於 flag[i] = TRUE

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：空白
- 第 2 次點擊：空白
- 第 3 次點擊：空白
- 第 4 次點擊：空白
- 第 5 次點擊：兩個 process 同時在 CS，mutual exclusion 被破壞，所以兩行的順序不能對調。

講稿：

- 逐列說明：步驟，執行者，動作，結果；1，P0，turn = 1，turn = 1；2，P1，turn = 0，turn = 0；3，P1，flag[1] = TRUE，flag[0] 仍為 false；4，P1，檢查 flag[0] && turn == 0，條件不成立，進入 CS；5，P0，flag[0] = TRUE，檢查 turn == 1，turn 為 0，也進入 CS

## 第 20 張：Q2．Peterson 中 P0 等待時，P1 離開又立刻想再進入，結果為何？

講稿：

- 先讓大家選，再按下一步公布答案：C。P1 重新進入時執行 turn = 0，覆蓋 P0 的設定，所以 P0 最多等 P1 一次，滿足 bounded waiting。

## 第 21 張：CS 包住整個迴圈：Consumer 在 CS 內等資料

動畫：左邊是 producer 與 consumer 的位置與 counter，右邊是兩段程式，每按一下兩邊標出同一個動作。

講稿：

- 開始：entry 與 exit section 包住整個迴圈，連等待用的 while 都在 CS 內。buffer 是空的，counter 為 0。computing() 不碰共用資料。
- 第 1 次點擊：consumer 先到，CS 沒有人，consumer 進入 CS。
- 第 2 次點擊：consumer 執行 while (counter == 0)。counter 為 0，條件成立，它在 CS 內反覆檢查，不會往下走，也不會離開 CS。
- 第 3 次點擊：producer 要放資料，但 CS 被 consumer 佔著，producer 停在 entry section。
- 第 4 次點擊：consumer 要等 counter 變大，而能讓 counter 變大的只有 producer 的 counter++；counter++ 在 CS 內，producer 進不去。兩者互相等待，誰都無法前進，這就是 deadlock。buffer 滿時情形相同：producer 在 CS 內等 counter 變小，consumer 進不來。重點：等待條件成立的迴圈不能放在 CS 內，因為能讓條件成立的一方也需要進同一個 CS。

## 第 22 張：CS 包住 counter 的更新與 computing()

動畫：左邊是 producer 與 consumer 的位置與 counter，右邊是兩段程式，每按一下兩邊標出同一個動作。

講稿：

- 開始：等待的 while 與存取 buffer 的那一行移到 CS 外，CS 包住 counter 的更新與 computing()。buffer 有 1 筆資料，counter 為 1。
- 第 1 次點擊：producer 放好資料，進入 CS 執行 counter++，counter 變成 2。
- 第 2 次點擊：producer 接著在 CS 內執行 computing()。computing() 不碰共用資料，放在 CS 內沒有必要。
- 第 3 次點擊：consumer 取出資料，要執行 counter--，但 producer 還在 CS 內，consumer 停在 entry section。
- 第 4 次點擊：producer 做完 computing() 才離開，consumer 進入 CS，counter 回到 1。counter 的更新受到保護，結果正確；但 consumer 等了整段 computing()，兩者的 computing() 也無法同時執行，效能差。

## 第 23 張：CS 只包 counter++ 與 counter--

動畫：左邊是 producer 與 consumer 的位置與 counter，右邊是兩段程式，每按一下兩邊標出同一個動作。

講稿：

- 開始：CS 只包 counter++ 與 counter--，computing() 移到 exit section 之後。buffer 有 1 筆資料，counter 為 1。
- 第 1 次點擊：producer 進入 CS 執行 counter++，counter 變成 2，隨即離開。
- 第 2 次點擊：producer 在 CS 外執行 computing()，consumer 同時進入 CS 執行 counter--，counter 回到 1，不必等待。
- 第 3 次點擊：consumer 也離開 CS，兩者的 computing() 同時進行。CS 最短，concurrency 最高。
- 被問到時：只讀 counter 的 while 放在 CS 外沒有問題，讀到舊值最多只是多等一輪。存取 buffer 的那一行放在 CS 外，是因為只有一個 producer 與一個 consumer 時，in 只有 producer 使用，out 只有 consumer 使用，counter 又保證兩者不會同時碰同一格。下一張看多個 producer 的情形。

## 第 24 張：兩個 Producer 寫入同一格 buffer[in]

動畫：左邊是 buffer、in、counter 與兩個 producer 的位置，右邊是 producer 的程式，每按一下兩邊標出同一個動作。

講稿：

- 開始：兩個 producer 執行上一張的程式，CS 只包 counter++。要放入的資料分別是 A 與 B（卡片右邊的字母）。buffer 是空的，「-」表示空格，in 與 counter 為 0。
- 第 1 次點擊：Producer 1 執行 buffer[in] = item，in 為 0，A 寫入第 0 格。
- 第 2 次點擊：Producer 1 還沒更新 in 就發生 context switch，換 Producer 2 執行。in 仍為 0，B 也寫入第 0 格，A 被蓋掉。
- 第 3 次點擊：Producer 2 繼續執行，把 in 更新為 1，進入 CS，counter 變成 1。
- 第 4 次點擊：切回 Producer 1，它把 in 更新為 2，進入 CS，counter 變成 2。counter 說有 2 筆資料，buffer 卻只有第 0 格的 B：A 不見了，consumer 讀第 1 格會讀到沒寫過的資料。
- 結論：有多個 producer 時，buffer[in] 與 in 也是共用資料，必須和 counter++ 一起放進 CS；多個 consumer 時 buffer[out] 與 out 也一樣。

## 第 25 張：小結：Producer 與 Consumer 的 CS 範圍

講稿：

- 三種範圍並列：包太多會 deadlock 或拖慢效能，只包 counter 的更新時 concurrency 最高，但只適用一個 producer 與一個 consumer。

## 第 26 張：Bakery Algorithm (n processes)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Bakery Algorithm：像麵包店抽號碼牌：進入 CS 前先拿一個號碼，號碼最小的先進入。號碼可能重複，相同時 process 編號 i 較小的先。
- 例子：比較規則 (a, b) 小於 (c, d)：a 小於 c，或 a 等於 c 且 b 小於 d。例如 (6, 1) 小於 (6, 4)。

## 第 27 張：Bakery：P0 先到，P1 與 P2 同時到

圖說：

- 第 0 次點擊：choosing[i] 為 T 表示 Pi 正在拿號碼，num[i] 為 0 表示沒有號碼。
- 第 1 次點擊：P0 拿號碼：目前最大的是 0，加 1 得到 1，拿完後 choosing[0] 回到 F。
- 第 2 次點擊：P1 與 P2 同時開始拿號碼，P0 必須等它們拿完才能比較。
- 第 3 次點擊：兩者都看到最大號碼是 1，都拿到 2，拿完後 choosing 回到 F。
- 第 4 次點擊：比較 (num, i)，號碼小的先進入。(1, 0) 最小，P0 進入 CS，其他人等待。
- 第 5 次點擊：P0 離開，num[0] 歸 0；P1 與 P2 號碼相同，編號小的 P1 先進入。
- 第 6 次點擊：P1 離開，num[1] 歸 0，P2 進入。先拿號碼的先進入，滿足 Bounded Waiting。

講稿：

- 左邊的狀態與右邊的程式標出同一個動作。每按一下說明一個動作，先請聽眾預測下一步由誰前進、執行哪一行，再按下一步。

## 第 28 張：少了 choosing 的問題

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：空白
- 第 2 次點擊：空白
- 第 3 次點擊：有 choosing 時，P4 會等 P1 拿完號碼，兩者都是 6 之後才依 (num, i) 決定順序。

講稿：

- 逐列說明：步驟，狀態，結果；1，目前最大號碼是 5，P1 與 P4 同時拿號碼，num[1] 與 num[4] 都將是 6；2，P4 先寫入 6，號碼 5 的 process 已離開，此時 num[1] 仍是 0，P4 認為 P1 不想進入，進入 CS；3，P1 接著寫入 6，比較 (6, 1) 小於 (6, 4)，P1 不用等 P4，也進入 CS；有 choosing 時，P4 會等 P1 拿完號碼，兩者都是 6 之後才依 (num, i) 決定順序。

## 第 29 張：Q3．P2 與 P5 都拿到號碼 3，且沒有更小的號碼，誰先進入 CS？

講稿：

- 先讓大家選，再按下一步公布答案：A。(3, 2) 小於 (3, 5)：號碼相同時比較 process 編號，編號小的先進入。

## 第 30 張：小結：三種軟體解法的異同

講稿：

- 三種解法都只用一般的變數，等待時都是 busy waiting。
- Peterson 在 turn 之外加上 flag，解決 progress；Bakery 把兩個 process 推廣到 n 個。

## 第 31 張：Synchronization Tools

講稿：

- 3.1 Pthread Mutex 與 Condition Variable；3.2 Synchronization Hardware；3.3 Semaphores

## 第 32 張：Pthread Mutex

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：宣告並初始化 mutex。
- 第 2 次點擊：lock 與 unlock 包住 CS。
- 第 3 次點擊：用完後銷毀。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 33 張：Condition Variable (CV)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Condition Variable：代表某個條件：thread 可以等待它發生 (wait)，或通知等待中的 thread 它已發生 (signal 叫醒一個、broadcast 叫醒全部)。
- 例子：一個 thread 要在 x 等於 0 時行動，另一個 thread 負責遞減 x，前者在 CV 上 wait，後者把 x 減到 0 時 signal。

## 第 34 張：CV 的操作都在 Mutex 鎖住時進行

圖說：

- 第 0 次點擊：T1 要等 x 為 0 才行動，T2 負責把 x 減 1。CV 不記錄 x，只記錄有哪些 thread 在 cond 上等待（cond 的 queue），負責 sleep 與叫醒。
- 第 1 次點擊：T1 lock mutex，檢查 x：是 1，要等待。先檢查是因為沒有人等待時 signal 會消失。
- 第 2 次點擊：T1 呼叫 wait：釋放 mutex，並進入 cond 的 queue sleep，兩件事不可分割。
- 第 3 次點擊：Mutex 已釋放，T2 才能 lock，把 x 減為 0。
- 第 4 次點擊：T2 呼叫 signal：從 cond 的 queue 取出 T1 並叫醒；T1 改等 mutex，mutex 仍在 T2 手上，T1 還不能繼續。
- 第 5 次點擊：T2 unlock，T1 取回 mutex，wait 才 return。wait 共三步：釋放 mutex 並 sleep、被叫醒、重新取得 mutex。
- 第 6 次點擊：用 while 再檢查：醒來時 x 可能又被改過，或沒有 signal 就醒來。x 為 0，執行 action 後 unlock。

講稿：

- 左邊的狀態與右邊的程式標出同一個動作。每按一下說明一個動作，先請聽眾預測下一步由誰前進、執行哪一行，再按下一步。
- 固定寫法只有兩處要換：while 的條件，以及改變條件的那一行。
- 沒有 signal 就醒來稱為 spurious wakeup，POSIX 允許這種情況。
- 被問到「T2 先執行完，T1 會不會永遠 sleep」：不會。T1 取得 mutex 後先檢查 x，x 已是 0，不會呼叫 wait。
- 檢查 x 與進入 sleep 之間不能插入 signal，否則 signal 會遺失，所以檢查與 wait 都在 mutex 內，而且 wait 釋放 mutex 與 sleep 不可分割。
- mutex 的初始化寫法在 Pthread Mutex 那一張。

## 第 35 張：Hardware Support

講稿：

- 修改可能被中斷：CS problem 的根源是修改 shared variable 的過程可能被 interrupt。
- Disable Interrupt：Multiprocessor 上其他 CPU 仍在執行，而且 clock interrupt 也無法發生，時鐘與 scheduling 都受影響。
- Atomic Instruction：硬體提供以不可分割的單位執行的指令，例如 TestAndSet 與 Swap。

## 第 36 張：TestAndSet：P0 先拿到 lock

圖說：

- 第 0 次點擊：TestAndSet 取回 lock 的舊值，同時把 lock 設為 TRUE，整個動作不可分割。
- 第 1 次點擊：P0 取回 FALSE，表示原本沒人上鎖；lock 變 TRUE，P0 進入 CS。
- 第 2 次點擊：P1 取回 TRUE，表示有人在 CS；lock 仍是 TRUE，P1 在迴圈中重試。
- 第 3 次點擊：P0 離開 CS，把 lock 設回 FALSE。
- 第 4 次點擊：P1 再試一次，這次取回 FALSE，P1 進入 CS，lock 又變 TRUE。

講稿：

- 左邊的狀態與右邊的程式標出同一個動作。每按一下說明一個動作，先請聽眾預測下一步由誰前進、執行哪一行，再按下一步。

## 第 37 張：Swap：P0 先拿到 lock

圖說：

- 第 0 次點擊：每個 process 把自己的 key 設為 TRUE，再與共用的 lock 交換，交換不可分割。
- 第 1 次點擊：P0 的 key 與 lock 交換：key 變 FALSE，lock 變 TRUE，P0 進入 CS。
- 第 2 次點擊：P1 交換後 key 仍是 TRUE，表示有人在 CS，留在迴圈中重試。
- 第 3 次點擊：P0 離開 CS，把 lock 設回 FALSE，表示沒人上鎖。
- 第 4 次點擊：P1 再交換一次，key 變 FALSE，P1 進入 CS，lock 又變 TRUE。

講稿：

- 左邊的狀態與右邊的程式標出同一個動作。每按一下說明一個動作，先請聽眾預測下一步由誰前進、執行哪一行，再按下一步。

## 第 38 張：Hardware 解法的分析

講稿：

- Mutual Exclusion：TestAndSet 成立，兩者相同
- Progress：TestAndSet 成立，兩者相同
- Bounded Waiting：TestAndSet 不成立：lock 釋放時誰搶到是隨機的，兩者相同

## 第 39 張：Semaphore (TERM)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Semaphore：記錄某種資源還有幾個可用的整數，只能透過兩個 atomic 操作存取：wait 與 signal。只有 1 個時稱為 binary semaphore (mutex lock)，多於 1 個稱為 counting semaphore。
- 例子：3 台印表機用 counting semaphore，初始值 3：每借一台 wait 一次，歸還時 signal 一次。

## 第 40 張：Spinlock：S 初始為 2，三個 Process

圖說：

- 第 0 次點擊：S 是可用資源的數量，初始為 2。
- 第 1 次點擊：P0 wait：S 大於 0，減為 1，取得資源。
- 第 2 次點擊：P1 wait：S 仍大於 0，減為 0，也取得資源。
- 第 3 次點擊：P2 wait：S 為 0，在迴圈中反覆檢查 S，一直佔用 CPU，這就是 busy waiting。
- 第 4 次點擊：P0 歸還資源，signal 把 S 加為 1。
- 第 5 次點擊：P2 發現 S 大於 0，離開迴圈，把 S 減為 0，取得資源。

講稿：

- 左邊的狀態與右邊的程式標出同一個動作。每按一下說明一個動作，先請聽眾預測下一步由誰前進、執行哪一行，再按下一步。

## 第 41 張：POSIX Semaphore

動畫：合併為 1 步：五個 routine 的說明都只有一兩個詞，逐列停頓沒有內容可講。

講稿：

- | Routine | 功能 |；| --- | --- |；| sem_init(sem, pshared, value) | 初始化，value 是初始值 |；| sem_wait(sem) | wait |；| sem_post(sem) | signal |；| sem_getvalue(sem, valptr) | 取得目前的值 |；| sem_destroy(sem) | 銷毀 |；Semaphore 屬於 POSIX 標準，但不屬於 Pthread，沒有 thread 也能使用。

## 第 42 張：以 Semaphore 解 n 個 Process 的 CS

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：初始值 1：第一個 process 把它減為 0 進入，其他人等待。
- 第 2 次點擊：Progress 成立，bounded waiting 則取決於先等待的 process 是否先被放行。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 43 張：S.value 初始為 1，FIFO Queue

圖說：

- 第 0 次點擊：S.value 加上一個 process queue S.L：等待的 process 進入 S.L，不佔用 CPU。
- 第 1 次點擊：P0 wait：value 為 0，進入 CS。
- 第 2 次點擊：P1 wait：value 為 -1，P1 進入 S.L 並 block。
- 第 3 次點擊：P2 wait：value 為 -2，P2 排在 P1 後面，絕對值 2 是等待中的 process 數。
- 第 4 次點擊：P0 signal：value 為 -1，仍小於等於 0，S.L.pop() 取出最前面的 P1 並叫醒。
- 第 5 次點擊：P1 signal：value 為 0，叫醒 P2，S.L 已空。

講稿：

- 左邊的狀態與右邊的程式標出同一個動作。每按一下說明一個動作，先請聽眾預測下一步由誰前進、執行哪一行，再按下一步。

## 第 44 張：Busy 與 Non-busy Waiting 的實作

NOTE 欄：

- 第 0 次點擊：Non-busy 版的 semaphore 是 value 加上一個 process queue S.L。
- 第 1 次點擊：Busy 版先檢查再減，value 不會小於 0；non-busy 版先減再檢查，小於 0 就加入 queue 並 sleep，不佔用 CPU。
- 第 2 次點擊：先加 1；加完仍小於等於 0 表示有人在等，S.L.pop() 取出最前面的 process 並叫醒。value 為負時，絕對值就是等待的 process 數。

講稿：

- 依序說明亮起的程式行，重點寫在 NOTE 欄。

## 第 45 張：如何讓 wait 與 signal 成為 Atomic

講稿：

- Disable Interrupt：執行 wait 與 signal 期間關閉 interrupt。
- Hardware 或 Software 解法：用 TestAndSet、Swap，或 Peterson、Bakery 保護 wait 與 signal 本身，在 sleep 或 wakeup 之前先離開。
- 極短的 Busy Waiting：Entry section 仍會 busy waiting，但只限於 wait 與 signal 的約 10 個指令。

## 第 46 張：以 Semaphore 控制執行順序

圖說：

- 第 0 次點擊：目標是 S1 先執行，S2 後執行。sync 初始為 0，這裡用 busy waiting 版。
- 第 1 次點擊：P2 先執行 wait(sync)，但 sync 為 0，所以 P2 等待，S2 還沒執行。
- 第 2 次點擊：P1 不用等待，直接執行 S1。
- 第 3 次點擊：P1 做完 S1 後執行 signal(sync)，sync 加為 1。
- 第 4 次點擊：P2 的 wait 通過，sync 減回 0，開始執行 S2。

講稿：

- 左邊的狀態與右邊的程式標出同一個動作。每按一下說明一個動作，先請聽眾預測下一步由誰前進、執行哪一行，再按下一步。

## 第 47 張：Precedence Graph 與對應的程式

動畫：左邊是圖，右邊是同一張圖的程式。每次點擊讓圖的一列變深、入邊變強調色，程式標示同時移到對應的行。

講稿：

- 開始：P1 沒有入邊，不用 wait；出邊 a 與 b 各 signal 一次。
- 第 1 次點擊：入邊 a 對應 P2 的 wait(a)，入邊 b 對應 P3 的 wait(b)；P2 與 P3 可以同時執行。
- 第 2 次點擊：P4 等 P2：wait(c)。它有兩條出邊，所以 signal 兩次。
- 第 3 次點擊：P5 與 P6 都等 P4；P6 另外要等 P3，兩條入邊就有兩個 wait。
- 第 4 次點擊：P7 等 P5 與 P6 都完成才執行 S7。
- 可以先遮住程式，請聽眾看圖說出下一個 process 要 wait 哪幾個 semaphore，再按下一步。
- 結論：每條邊一個初始為 0 的 semaphore，入邊是 wait，出邊是 signal。

## 第 48 張：Deadlock 與 Starvation

講稿：

- 意義：Deadlock 兩個以上 process 無限期等待對方釋放資源；Starvation 某個 process 無限期等不到資源，其他 process 仍在前進
- 例子：Deadlock S 與 Q 初始為 1，P0 wait(S) 後等 Q，P1 wait(Q) 後等 S；Starvation Semaphore 的 queue 使用 LIFO，後到的先被叫醒，先到的可能一直等

## 第 49 張：以相反順序取得 S 與 Q

動畫：左邊是兩個 process 的位置與 semaphore 的值，右邊是兩段程式，每按一下兩邊標出同一個動作。

講稿：

- 開始：S 與 Q 初始都是 1，兩個 process 都要兩個 semaphore 才能工作。卡片上的 holds 表示它已經取得哪一個。
- 第 1 次點擊：P0 取得 S。
- 第 2 次點擊：在 P0 還沒執行 wait(Q) 時切換到 P1，P1 取得 Q。
- 第 3 次點擊：P0 要 Q，Q 在 P1 手上，P0 sleep。Sleep 不會放掉已經取得的 S。
- 第 4 次點擊：P1 要 S，S 在 P0 手上，P1 也 sleep。寫 deadlock 的說明時，要寫出誰等誰做什麼：P0 等 P1 執行 signal(Q)，P1 等 P0 執行 signal(S)。

## 第 50 張：以相同順序取得 S 與 Q

動畫：左邊是兩個 process 的位置與 semaphore 的值，右邊是兩段程式，每按一下兩邊標出同一個動作。

講稿：

- 開始：和前一張只差在 P1 的 wait 順序，現在兩者都先 S 後 Q。改 P0 或改 P1 都可以，重點是順序一致。
- 第 1 次點擊：P0 取得 S。
- 第 2 次點擊：P1 睡在第一個 wait，卡片上的 none 表示它手上什麼都沒有。這是不會 deadlock 的原因。
- 第 3 次點擊：P0 只拿到 S、還沒拿 Q 時，也一定拿得到 Q，因為沒有人拿著 Q 睡著。
- 第 4 次點擊：P0 歸還兩者，signal(S) 叫醒 P1。
- 第 5 次點擊：P1 接著取得 Q。被問到時：這就是下一份簡報 Deadlocks 中，資源編號、依遞增順序要求的做法。

## 第 51 張：Q4．Non-busy waiting semaphore 的 S.value 為 −3，代表什麼？

講稿：

- 先讓大家選，再按下一步公布答案：B。wait 先減 1 再判斷，所以每多一個等待的 process，value 就再減 1，因此負值的絕對值就是 queue 中的 process 數。

## 第 52 張：小結：Synchronization Tools 的異同

講稿：

- 差別在等待時佔不佔用 CPU：前兩種一直檢查，後兩種讓 process sleep。
- 這些工具都要靠 atomic 的操作，semaphore 的 wait 與 signal 本身也要 atomic。

## 第 53 張：Classical Problems and Monitors

講稿：

- 4.1 Classical Synchronization Problems；4.2 Monitors；4.3 Atomic Transactions

## 第 54 張：測試同步機制的三個問題

講稿：

- Bounded-Buffer：一組 n 個 buffer。Producer 沒有空 buffer 時等待；consumer 所有 buffer 都空時等待。
- Readers-Writers：多個 reader 可以同時讀，writer 必須獨佔。First 版本 reader 優先；second 版本 writer 準備好後不再讓新的 reader 開始。
- Dining-Philosophers：每人在思考與吃飯之間切換，吃飯需要左右兩支筷子，一次拿一支。五人同時拿起左邊的筷子就會 deadlock。

## 第 55 張：Bounded-Buffer：Buffer 滿時 Producer 先等 empty

動畫：左邊是兩個 process 的位置與 semaphore 的值，右邊是兩段程式，每按一下兩邊標出同一個動作。

講稿：

- 開始：先說明三個 semaphore 各代表什麼。empty 由 consumer 加 1，full 由 producer 加 1，mutex 由剛用完 buffer 的一方加 1。程式第一行的初始值是空的 buffer，這裡從已經放滿 2 筆的狀態開始。
- 第 1 次點擊：wait 先減 1 再判斷，所以 empty 是 0 - 1 = -1，-1 的絕對值 1 就是等待的 process 數。Producer 睡著時沒有拿 mutex。
- 第 2 次點擊：Consumer 不受影響：full 是 2 - 1 = 1，mutex 是 1 - 1 = 0。
- 第 3 次點擊：empty 是 -1 + 1 = 0，小於等於 0，表示有人在等，叫醒 producer。
- 第 4 次點擊：Producer 從 wait(empty) 之後繼續，這時才拿 mutex。
- 第 5 次點擊：結論：先等資源，最後才拿 mutex。下一張看順序對調的結果。

## 第 56 張：對調兩個 wait：Producer 拿著 mutex 等 empty

動畫：左邊是兩個 process 的位置與 semaphore 的值，右邊是兩段程式，每按一下兩邊標出同一個動作。

講稿：

- 開始：和前一張只差在 producer 的兩個 wait 對調，狀態同樣是 buffer 已滿。從空的 buffer 開始時，producer 要先放滿 2 筆才會走到這個狀態。
- 第 1 次點擊：Producer 拿到 mutex，還在執行。
- 第 2 次點擊：empty 是 0 - 1 = -1，producer 睡著，mutex 還在它手上。先問聽眾：現在誰能讓 empty 加 1？
- 第 3 次點擊：full 是 2 - 1 = 1，consumer 通過第一個 wait。
- 第 4 次點擊：mutex 是 0 - 1 = -1，consumer 也睡著。右邊標出兩個 signal 與 consumer 停住的 wait：producer 等 consumer 執行 signal(empty)，consumer 等 producer 執行 signal(mutex)。只有 buffer 滿的時候會發生，測試時不一定遇得到。

## 第 57 張：對調兩個 signal：Consumer 只是多等一下

動畫：左邊是兩個 process 的位置與 semaphore 的值，右邊是兩段程式，每按一下兩邊標出同一個動作。

講稿：

- 開始：wait 的順序是對的，只對調 producer 的兩個 signal。先讓聽眾猜會不會 deadlock。
- 第 1 次點擊：empty 是 2 - 1 = 1，mutex 是 1 - 1 = 0。
- 第 2 次點擊：full 是 0 + 1 = 1。Producer 還拿著 mutex。
- 第 3 次點擊：full 是 1 - 1 = 0，mutex 是 0 - 1 = -1。Consumer 睡著，等 producer 執行 signal(mutex)。
- 第 4 次點擊：Producer 沒有在等任何人，只剩 signal(mutex)，一定執行得到。這是和對調 wait 的差別。
- 第 5 次點擊：代價只是 consumer 多睡一次、多一次切換。回答這類題目時先寫結論「不會 deadlock」，再寫理由。

## 第 58 張：小結：等待時手上拿著什麼

講稿：

- 每一列先問聽眾：等待的一方手上有什麼？對方要往下執行時需要它嗎？再按下一步公布。
- 前兩種寫法等待時沒有拿 mutex，對方能繼續，等待就會結束。
- 後三種寫法拿著對方需要的東西等對方，兩者互相等待。CS 內的 while 是 consumer 佔著 CS 等 producer 執行 counter++。
- 檢查程式時，找出每一個可能停住的 wait 或 while，看停住時手上拿著什麼。

## 第 59 張：First Readers-Writers：R1 先讀，W 與 R2 後到

圖說：

- 第 0 次點擊：readcount 是正在讀的 reader 數，由 mutex 保護；wrt 為 1 表示資料沒有人使用。
- 第 1 次點擊：R1 是第一個 reader：readcount 加為 1，並對 wrt 執行 wait，wrt 減為 0。
- 第 2 次點擊：W 也對 wrt 執行 wait，但 wrt 為 0，W 只能等待。
- 第 3 次點擊：R2 不是第一個 reader，不用碰 wrt：readcount 加為 2，直接進來讀，排在 W 前面。
- 第 4 次點擊：R1 離開，readcount 減為 1。只要一直有 reader，它不會回到 0，W 可能 starvation。
- 第 5 次點擊：R2 是最後一個 reader：readcount 歸 0，signal 把 wrt 加為 1，W 取得 wrt 開始寫。

講稿：

- 左邊的狀態與右邊的程式標出同一個動作。每按一下說明一個動作，先請聽眾預測下一步由誰前進、執行哪一行，再按下一步。

## 第 60 張：Semaphore 的正確性依賴程式設計者

講稿：

- 每個 process 都必須在正確的位置、以正確的順序呼叫 wait 與 signal，一處錯誤就會破壞同步。

## 第 61 張：Monitor：P0 在裡面時，P1 進不來

圖說：

- 第 0 次點擊：Monitor 是高階語言的結構，把 shared data 與 procedure 包在一起，同時只有一個 process active。
- 第 1 次點擊：P0 呼叫 deposit(50)：裡面沒有人，直接進入。
- 第 2 次點擊：P1 呼叫 withdraw(30)：P0 還在裡面，P1 在 entry queue 等。程式裡沒有寫任何 lock。
- 第 3 次點擊：P0 把 balance 改為 100 + 50 = 150 後離開，monitor 自動讓 P1 進入。
- 第 4 次點擊：P1 把 balance 改為 150 − 30 = 120 後離開。兩次修改沒有交錯，結果正確。

講稿：

- 灰色大框是 monitor，balance 在框裡，只有 monitor 的 procedure 能存取它。Procedure 也只能存取 monitor 內的變數與自己的參數。
- 先請聽眾預測 P1 呼叫 withdraw 時會發生什麼，再按下一步。
- Concurrent Pascal、C#、Java 都有類似的設計。

## 第 62 張：Condition：餘額不足時，P0 在 Monitor 內等待

圖說：

- 第 0 次點擊：Condition 讓 process 在 monitor 內等待：wait() 暫停自己，signal() 恢復一個等待的 process。
- 第 1 次點擊：P0 呼叫 withdraw(30)，進入 monitor：balance 是 0，小於 30，不能扣款。
- 第 2 次點擊：P0 執行 enough.wait()：暫停並讓出 monitor，否則 P1 無法進入存款。
- 第 3 次點擊：P1 呼叫 deposit(50)：沒有人 active，進入並把 balance 加為 0 + 50 = 50。
- 第 4 次點擊：P1 執行 enough.signal() 後離開，P0 才恢復，因為同時只能有一個 process active。
- 第 5 次點擊：P0 從 wait() 的下一行繼續，扣款 50 − 30 = 20，離開 monitor。

講稿：

- 互斥不足以處理「條件還沒成立」的情況，所以需要 condition。`enough` 是這個例子自己取的 condition 名稱。
- 重點是 wait() 會讓出 monitor：P0 還在 monitor 內，但不是 active，所以 P1 進得去。
- 這裡 signal() 是 deposit 的最後一行，P1 隨即離開，不會有兩個 process 同時 active。
- 沒有人等待時 signal() 沒有效果，下一張比較它與 semaphore 的 signal。

## 第 63 張：兩種 signal 的差異

講稿：

- 有 process 在等：Monitor x.signal() 恢復其中一個；Semaphore signal() value 加 1，並叫醒一個
- 沒有 process 在等：Monitor x.signal() 沒有效果，不會被記住；Semaphore signal() value 仍加 1，之後的 wait 可直接通過

## 第 64 張：Dining Philosophers 的 Monitor

圖說：

- 第 0 次點擊：每兩人之間一支筷子，吃飯需要左右兩支。state[5] 記錄狀態，self[5] 是 condition。
- 第 1 次點擊：P1 呼叫 pickup(1)：鄰居 P0 與 P2 都沒在吃，一次拿起兩支筷子，變 eating。
- 第 2 次點擊：P2 呼叫 pickup(2)：鄰居 P1 在吃，一支都不拿就 self[2].wait()，所以不會 deadlock。
- 第 3 次點擊：P1 呼叫 putdown(1)：放回筷子，變 thinking，並用 test 檢查左右鄰居能不能吃。
- 第 4 次點擊：test(2) 成立：先設為 eating 再 signal 叫醒 P2，醒來不用再檢查，所以用 if。
- 第 5 次點擊：P2 呼叫 putdown(2)：全部回到 thinking。

講稿：

- 左邊的狀態與右邊的程式標出同一個動作。每按一下說明一個動作，先請聽眾預測下一步由誰前進、執行哪一行，再按下一步。

## 第 65 張：Java 的同步工具

講稿：

- 對應：Synchronized method Monitor；Synchronized statement Mutex lock
- Lock：Synchronized method 被呼叫的 method 所屬的物件；Synchronized statement 指定的物件，只鎖住一個區塊

## 第 66 張：Q5．沒有 process 在等待時呼叫 monitor 的 x.signal()，會怎樣？

講稿：

- 先讓大家選，再按下一步公布答案：C。Monitor 的 signal 不會被記住；semaphore 的 signal 則一定把 value 加 1。

## 第 67 張：Atomic Transaction (TERM)

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：

- Atomic Transaction：執行單一邏輯功能的一組操作，要嗎全部完成 (commit)，要嗎完全不發生 (abort 後 roll back，復原所有修改)。
- 例子：轉帳：從 A 扣款與存入 B 必須一起成功，中途失敗時，A 的扣款也要復原。

## 第 68 張：Log-Based Recovery

講稿：

- Write-ahead Logging：每次 write 先在 stable storage 記下 transaction、資料名稱、舊值與新值，以及 Ti starts、Ti commits。故障後，有 commits 的 transaction 做 redo 套用新值，沒有的做 undo 回到舊值。Stable storage 的內容在故障後仍然保留。
- Checkpoint：定期把 log 與修改過的資料寫入 stable storage，再寫一筆 checkpoint 記錄。Recovery 只需處理最後一個 checkpoint 時尚未完成，以及之後才開始的 transaction。

## 第 69 張：故障後依 Log 決定 Undo 或 Redo

NOTE 欄：

- 第 0 次點擊：空白
- 第 1 次點擊：Commit 時新值可能只在 memory，還沒寫入 stable storage，所以已 commit 的也要 redo。
- 第 2 次點擊：T2 沒有完成，必須當作完全沒發生。

講稿：

- 先請聽眾看 log 判斷 T1 與 T2 各要做什麼，再逐列公布。判斷規則只有一條：log 中有沒有 commits 記錄。
- A 與 B 的數值是說明用的例子，不是實際執行。

## 第 70 張：小結：Semaphore 與 Monitor 的異同

講稿：

- Semaphore 是低階工具，monitor 把互斥交給語言處理。
- 兩者的 signal 不同：semaphore 會記住，monitor 的 x.signal() 沒人等就消失。
- Atomic transaction 處理的是故障後的一致性，和這兩種工具是不同層次的問題。

## 第 71 張：重點整理

講稿：

- 判斷解法時逐項找反例。；flag 表示想進入，turn 讓給對方。；號碼小的先，相同比編號。；負值的絕對值是等待數。；沒人等待時不會被記住。

## 第 72 張：Process Synchronization

講稿：

- Race condition 與 critical section 的三個 requirement；Peterson、Bakery、TestAndSet、Swap；Semaphore、classical problems、monitor 與 atomic transaction
