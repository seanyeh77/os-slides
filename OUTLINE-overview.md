# Historical Perspective：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 做法 | 步數（clicks） | 多步驟分析 | 版型 |
| --- | --- | --- | --- | ---: | --- | --- |
| 1 | Historical Perspective | static: 封面，只有標題與副標 |  | 0 |  | cover |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  | 0 |  | objectives |
| 3 | Mainframe Systems | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 4 | Mainframe | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 5 | Job | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 6 | Batch System 的處理流程 | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |
| 7 | Batch System 的缺點 | animated | 三個缺點各自獨立，逐列講原因 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 8 | Multi-programming | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 9 | Batch 與 Multi-programming 的 CPU 使用 | animated | 分步圖，每一步加入或標示一個元素 | 1 | 只有一步 | figure |
| 10 | Multi-programming 需要的作業系統功能 | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 11 | Spooling | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 12 | Time-sharing | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 13 | Time-sharing 切換 Job 的時機 | animated | 前兩個時機和 multi-programming 相同，第三列是 time-sharing 新增的，逐列出現才凸顯它 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | reference |
| 14 | Time-sharing 需要的作業系統功能 | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 15 | 三個階段的比較 | animated | 逐項比較三個階段，每列講完一個面向再看下一個 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 16 | Q1．Multi-programming 主要的目的是什麼？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 17 | Computer-System Architecture | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 18 | Desktop System | static: 例子只是 Windows、macOS、Linux 三個名稱，和定義一起看即可，分開出現只多一次點擊 |  | 0 |  | definition |
| 19 | Parallel System | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 20 | Tightly Coupled 與 Loosely Coupled | animated | 重點逐點出現 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | textbook |
| 21 | 兩種 Multiprocessor | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 22 | Multi-core Processor | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 23 | UMA 與 NUMA | animated | 分步圖，每一步加入或標示一個元素 | 1 | 只有一步 | figure |
| 24 | Distributed System | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 25 | Distributed System 的兩種架構 | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 26 | Clustered System | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 27 | 由 Tightly 到 Loosely Coupled | animated | 由上到下耦合程度遞減，逐列出現讓聽眾跟著從 tightly 走到 loosely | 5 | 保留多步：步驟有先後或因果，順序本身就是重點 | reference |
| 28 | Q2．每顆處理器有自己的記憶體、透過網路傳訊息，屬於哪一種系統？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 29 | Special-purpose Systems | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 30 | Real-time System | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 31 | Real-time 的意思是守住 Deadline，而不是速度快 | static: 只有一句結論，沒有可以拆開的步驟 |  | 0 |  | statement |
| 32 | Soft 與 Hard Real-time | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 33 | Multimedia System 的需求 | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 34 | Handheld 與 Embedded System 的限制 | animated | 左側索引逐項前進，一次講一個項目 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 35 | Q3．錯過 deadline 會造成根本性的失敗，屬於哪一種系統？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 36 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  | 0 |  | bento |
| 37 | Historical Perspective | static: 結尾頁，只有本份重點與下一份簡報 |  | 0 |  | end |
