# OS Structure：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 做法 | 步數（clicks） | 多步驟分析 | 版型 |
| --- | --- | --- | --- | ---: | --- | --- |
| 1 | OS Structure | static: 封面，只有標題與副標 |  | 0 |  | cover |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  | 0 |  | objectives |
| 3 | OS Services | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 4 | 作業系統提供的服務 | animated | 逐列揭示兩邊的值 | 1 | 只有一步 | compare |
| 5 | Protection 與 Security | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 6 | 兩種 User Interface | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 7 | 兩種 Communication Model | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 8 | Application-OS Interface | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 9 | System Call | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 10 | 一次 System Call 的路徑 | animated | 跟著 hello 的一次執行：terminal 輸入指令後由 C library 進入 kernel，一次一個結構，右側的 mode bit 顯示目前的模式，每一步的結果移到上方成為下一步的輸入，最後 terminal 同時顯示成功與兩種失敗的回傳值 | 7 | 保留多步：每一步查詢的結構或動作不同，順序就是重點，最後一次點擊同時顯示成功與兩種失敗 | figure |
| 11 | System Call 的五類 | animated | 分組揭示表格的值，分組見「多步驟分析」 | 1 | 只有一步 | reference |
| 12 | API | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 13 | 一個 API 對應幾個 System Call | animated | 先讓聽眾猜每個 API 會用到幾個 system call，再逐列揭曉 | 3 | 保留多步：每一步都是先讓聽眾判斷的問題 | reference |
| 14 | 同一個 Interface 的三種實作 | animated | 程式碼逐段標示 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | textbook |
| 15 | 使用 API 的理由 | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 16 | System Call 傳遞參數的三種方式 | animated | 三種方式逐一說明做法與取捨 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 17 | Q1．呼叫 abs() 會用到幾個 system call？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 18 | OS Structure | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 19 | 設計作業系統的兩種目標 | animated | 逐列揭示兩邊的值 | 1 | 只有一步 | compare |
| 20 | Simple Structure | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 21 | Layered Structure | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 22 | Microkernel | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 23 | 讀一個檔案要進出 Kernel 幾次 | animated | 先看兩種架構 file system 的位置，再逐列揭曉路徑與進出 kernel 的次數 | 2 | 保留多步：每一步都是先讓聽眾判斷的問題 | reference |
| 24 | Modular Structure | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 25 | 三種架構的比較 | animated | 三種架構逐列比較 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 26 | Hybrid Structure | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 27 | Q2．Microkernel 比 monolithic 慢的主要原因是什麼？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 28 | Virtual Machine | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 29 | Virtual Machine | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 30 | Critical Instruction | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 31 | Virtual Machine 的用途 | animated | 左側索引逐項前進，一次講一個項目 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 32 | 三種虛擬化做法 | animated | 三種做法逐個面向比較 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 33 | Java Virtual Machine | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 34 | Simulation | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 35 | Q3．Guest OS 必須修改才能執行，屬於哪一種做法？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 36 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  | 0 |  | bento |
| 37 | OS Structure | static: 結尾頁，只有本份重點與下一份簡報 |  | 0 |  | end |

## 過程頁

### 第 10 張　一次 System Call 的路徑

- 跟著的例子：hello 呼叫 printf()，再呼叫 fd 沒有開啟的 write() 與編號不存在的 system call
- 哪次執行：2026-12-14，Debian 13（Linux 6.12.63），uid 1000，strace 6.13，指令 `strace -e write -a 32 -qqo log ./hello; cat log`
- 什麼變成什麼：printf("Hello\n") → 編號 1、fd 1、6 bytes → write routine → 參數檢查通過 → 回傳值 6 → 回到 printf()
- 檢查與失敗：編號不在 system call table 中回傳 ENOSYS，fd 沒有開啟回傳 EBADF，buffer 位址不合法回傳 EFAULT，三種都實際執行過，EFAULT 只寫在 NOTES
