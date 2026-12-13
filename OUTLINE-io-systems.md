# I/O Systems：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 做法 | 步數（clicks） | 多步驟分析 | 版型 |
| --- | --- | --- | --- | ---: | --- | --- |
| 1 | I/O Systems | static: 封面，只有標題與副標 |  | 0 |  | cover |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  | 0 |  | objectives |
| 3 | I/O Hardware | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 4 | I/O Subsystem | animated | 重點逐點出現 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | textbook |
| 5 | I/O 裝置的分類 | animated | 分組揭示表格的值，分組見「多步驟分析」 | 1 | 只有一步 | reference |
| 6 | Port、Bus、Controller | animated | 三個名詞逐一說明並舉例 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 7 | 典型的 PC Bus 架構 | animated | 由 CPU 與記憶體開始，依 bus 的層級逐步畫出各裝置 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | figure |
| 8 | I/O Port 的四個 Register | animated | 分組揭示表格的值，分組見「多步驟分析」 | 2 | 合併為 2 步：data-in 與 data-out 是一組資料暫存器，status 與 control 是一組控制暫存器 | reference |
| 9 | 定址裝置的兩種方式 | animated | 逐列揭示兩邊的值 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 10 | Q1．顯示卡要在記憶體與裝置之間搬移大量畫面資料，適合哪一種方式？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 11 | I/O Methods | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 12 | 與裝置互動的兩種方式 | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 13 | CPU 與裝置的 Interrupt Handshake | animated | 分步圖，每一步加入或標示一個元素 | 5 | 保留多步：機制的過程，一步一個動作 | figure |
| 14 | Interrupt 的優先權 | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 15 | 由誰控制資料傳輸 | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 16 | DMA 的六個步驟 | animated | 分步圖，每一步加入或標示一個元素 | 5 | 保留多步：機制的過程，一步一個動作 | figure |
| 17 | Q2．以 DMA 從磁碟傳輸 4 KB 資料到記憶體，CPU 何時收到 interrupt？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 18 | Kernel I/O Subsystem | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 19 | Kernel 提供的 I/O 服務 | animated | 左側索引逐項前進，一次講一個項目 | 5 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 20 | Buffer 與 Cache 的差異 | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 21 | UNIX 把所有 I/O 裝置當成檔案 | static: 只有一句結論與它的做法，沒有可以拆開的步驟 |  | 0 |  | statement |
| 22 | Blocking 與 Nonblocking I/O | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 23 | 一個 I/O Request 的生命週期 | animated | 分步圖，每一步加入或標示一個元素 | 6 | 保留多步：步驟有先後或因果，順序本身就是重點 | figure |
| 24 | I/O 影響系統效能的原因 | animated | 四個原因逐一說明 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | reference |
| 25 | 提升 I/O 效能的方法 | animated | 左側索引逐項前進，一次講一個項目 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 26 | Q3．多個 process 同時列印，印表機不能交錯列印，kernel 用哪一種服務處理？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 27 | Application I/O Interface | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 28 | Kernel I/O Structure | animated | 由上往下逐層畫出：kernel I/O subsystem、driver、controller、device | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | figure |
| 29 | Device Class | animated | 分組揭示表格的值，分組見「多步驟分析」 | 1 | 只有一步 | reference |
| 30 | Block 與 Character Device | animated | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 31 | select() | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 32 | STREAMS 的結構 | animated | 由 STREAM head 到 driver end 依資料流向逐步畫出 | 2 | 保留多步：步驟有先後或因果，順序本身就是重點 | figure |
| 33 | Q4．程式要使用 driver 的特殊功能，又不想新增系統呼叫，應該用哪一個？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 34 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  | 0 |  | bento |
| 35 | I/O Systems | static: 結尾頁，只有本份重點與下一份簡報 |  | 0 |  | end |
