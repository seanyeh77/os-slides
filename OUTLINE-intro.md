# Introduction：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 做法 | 步數（clicks） | 多步驟分析 | 版型 |
| --- | --- | --- | --- | ---: | --- | --- |
| 1 | Introduction | static: 封面，只有標題與副標 |  | 0 |  | cover |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  | 0 |  | objectives |
| 3 | What Is an Operating System | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 4 | Computer System 的四個組成 | animated | 由 user 往下到 hardware 逐層介紹 | 4 | 保留多步：步驟有先後或因果，順序本身就是重點 | reference |
| 5 | Operating System | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 6 | 作業系統的三種定義角度 | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 7 | Kernel | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 8 | 作業系統的兩個目標 | animated | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 9 | Convenience 與 Efficiency 有時互相衝突 | static: 只有一句結論與一句歷史背景，沒有可以拆開的步驟 |  | 0 |  | statement |
| 10 | Q1．下列哪一個描述最符合 kernel？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 11 | Computer-System Organization | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 12 | CPU 與 Device Controller | animated | 重點逐點出現 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |
| 13 | Busy-wait I/O | animated | 程式碼逐段標示 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |
| 14 | Interrupt-driven I/O 的流程 | animated | 左側索引逐項前進，一次講一個項目 | 6 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |
| 15 | Interrupt 與 Trap | animated | 逐列揭示兩邊的值 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 16 | Interrupt Vector | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 17 | Interrupt 的共同機制 | animated | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |
| 18 | Q2．程式執行 read() 進入作業系統，屬於哪一種情況？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 19 | Storage Structure | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 20 | Storage-Device Hierarchy | static: 七層是同一條由快到慢的軸，要一次看到整體排序和 volatile 的分界，逐列出現會把分界拆散 |  | 0 |  | reference |
| 21 | Main Memory 與 Secondary Storage | animated | 重點逐點出現 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | textbook |
| 22 | DRAM 與 SRAM | animated | 逐列揭示兩邊的值 | 5 | 保留多步：每一步是不同的概念，各自需要解說 | compare |
| 23 | Magnetic Disk 的存取時間 | animated | 先講 transfer time，再講 positioning time 與它的兩個組成，逐步建立公式 | 4 | 保留多步：步驟有先後或因果，順序本身就是重點 | reference |
| 24 | Caching | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 25 | Coherency 與 Consistency | animated | 由單一 task 到分散式系統逐步變難，逐列出現呈現難度遞增 | 3 | 保留多步：步驟有先後或因果，順序本身就是重點 | reference |
| 26 | Q3．CPU 可以直接存取下列哪一種儲存裝置的資料？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 27 | Hardware Protection | static: 章節頁，只列出這一章的小節，作為導覽 |  | 0 |  | section |
| 28 | 一個錯誤的程式不能讓其他程式出錯 | static: 章節開頭的一句主旨，沒有可以拆開的步驟 |  | 0 |  | statement |
| 29 | Dual-Mode Operation | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 30 | Privileged Instruction | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 31 | I/O Protection | animated | 重點逐點出現 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |
| 32 | Base 與 Limit Register | animated | 重點逐點出現 | 2 | 保留多步：機制的過程，一步一個動作 | textbook |
| 33 | 硬體檢查位址的流程 | animated | 跟著 load 讀取兩個位址的一次執行：terminal 輸入指令後進入硬體內部，一次一個比較，結果移到上方成為下一步的輸入，最後 terminal 顯示合法位址的內容與不合法位址的 Segmentation fault | 7 | 保留多步：兩個比較與記憶體各一步，最後兩步是第二個比較不通過的對照 | figure |
| 34 | CPU Protection | animated | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |
| 35 | Q4．base = 300040、limit = 120900 時，下列哪一個位址不合法？ | animated | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |
| 36 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  | 0 |  | bento |
| 37 | Introduction | static: 結尾頁，只有本份重點與下一份簡報 |  | 0 |  | end |

## 過程頁

### 第 33 張　硬體檢查位址的流程

- 跟著的例子：load 讀取 300040（範圍的第一個位址）與 420940（超出範圍的第一個位址）
- 哪次執行：2026-12-14，Debian 13（Linux 6.12.63），uid 1000，Intel i5-13500H，指令 `./load 300040 420940`。程式以 x86 segment 設定 base 與 limit，由 CPU 檢查
- 什麼變成什麼：位址 300040 → 不小於 base → 小於 base + limit，合法 → A。位址 420940 → 不小於 base + limit → trap
- 檢查與失敗：小於 base 或不小於 base + limit 時 trap。300039、420940 都實際得到 Segmentation fault，300040、420939 都讀取成功
