# File System Interface：大綱與動畫分析

一列是一張投影片，動畫欄寫 `animated` 或 `static: 理由`。動畫是預設，每一頁都先問「這頁的內容能不能拆成依序出現的步驟，而且拆開後聽眾更容易跟上」，答案是否定的頁面才標 static，並依這一頁的內容寫出理由，animated 的頁面則在「做法」欄寫它怎麼動。「變化」欄寫按一下時畫面怎麼變，從出現、標示、移動、成長、數值、輸入選一個或幾個，static 的列留空；最後三欄「過程：跟著的例子」「過程：資料來源（哪次執行）」「過程：每一步什麼變成什麼」只給過程頁填。

第二輪分析用排除法檢查每個多步驟動畫：每一步只是同一種內容換一列而且短到一眼可讀、每一步只是同一個公式代入不同數字，或同一種內容超過六步，這些情況合併成較少的步驟，其餘保留多步並寫出理由，結果寫在「步數」與「多步驟分析」兩欄。

`slides/scripts/check-all.sh` 會把這份表交給 checker，和建置出來的簡報逐張對照：標 animated 的頁面必須有點擊步驟，沒有點擊步驟的頁面必須標 static 並寫理由，點擊次數必須等於「步數」，張數也必須一致。

| # | 標題 | 動畫（animated / static: 理由） | 變化（出現／標示／移動／成長／數值／輸入） | 做法 | 步數（clicks） | 多步驟分析 | 版型 | 過程：跟著的例子 | 過程：資料來源（哪次執行） | 過程：每一步什麼變成什麼 |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- | --- |
| 1 | File System Interface | static: 封面，只有標題與副標 |  |  | 0 |  | cover |  |  |  |
| 2 | 學習目標 | static: 學習目標要一次看到全部，作為整份簡報的地圖 |  |  | 0 |  | objectives |  |  |  |
| 3 | File Concept | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 4 | File | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 5 | File 的屬性 | animated | 出現、標示 | 分組揭示表格的值，分組見「多步驟分析」 | 3 | 合併為 3 步：七個屬性分成識別（Identifier、Name、Type）、位置與大小、存取（Protection、Time）三組 | reference |  |  |  |
| 6 | File Operations | animated | 出現 | 重點逐點出現 | 6 | 保留多步：每一步是不同的概念，各自需要解說 | textbook |  |  |  |
| 7 | open() 之後不必再搜尋 directory | static: 只有一句結論與它的原因，沒有可以拆開的步驟 |  |  | 0 |  | statement |  |  |  |
| 8 | 兩層 Open-File Table | animated | 出現 | 逐列揭示兩邊的值 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 9 | 兩個 Process 開啟同一個檔案 | animated | 輸入、移動、成長、標示、數值、出現 | 跟著 `./two foo.txt` 的一次執行：P1 open、P2 open、P1 close 各進入 OS 內部一次，兩層 table 一直留在畫面上，每步用框標示一個 table，再出現 entry、箭頭或新的 count，每個 call 之後回到 terminal 顯示輸出 | 10 | 保留多步：每一步是一個 table 的一次改變，順序就是重點 | figure | `./two foo.txt`：foo.txt 有 19 bytes（one two three four），P1 open 後讀 8 bytes，P2 open，P1 close，P2 再讀 4 bytes | 自編的 two.c，`./two foo.txt`，2026-12-14，Debian 13（Linux 6.12.63），uid 1000，檔案在 tmpfs（NOTES-fs-interface.md）；open count 是課本的欄位，不是程式的輸出 | P1 open("foo.txt") → system-wide table 新增 entry，open count 1 → P1 table 的 fd 3，pointer 0，指向這個 entry → P1 read 8 bytes，pointer 8 → P2 open → 同一個 entry，open count 2 → P2 table 的 fd 3，pointer 0 → P1 close(3) → P1 的 fd 3 移除 → open count 1，entry 保留 → P2 read(3) 從 0 讀到 "one "，4 bytes |
| 10 | Open-File 屬性存放的位置 | animated | 出現、標示 | 先列出屬性，讓聽眾判斷該放哪一層，再逐列揭曉 | 4 | 保留多步：每一步都是先讓聽眾判斷的問題 | reference |  |  |  |
| 11 | Q1．依下表的順序執行後，foo.txt 的 open count 為何？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 12 | 小結：File Concept | animated | 出現 | 逐列揭示，一列一個比較項目 | 4 | 保留多步：每一列是不同的概念，逐列對照 | reference |  |  |  |
| 13 | Access Methods | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 14 | 三種 Access Method | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | focus |  |  |  |
| 15 | Index Access 的查詢過程 | animated | 輸入、移動、標示、出現 | 跟著 `./lookup Smith Jones` 的一次執行：框在 index file 中移到 Smith，得到 block 95，這個結果移到上方成為 relative file 的輸入，再直接標示 block 95，最後回到 terminal 顯示輸出 | 4 | 保留多步：機制的過程，一步一個結構 | figure | `./lookup Smith Jones`：people.idx 有 7 筆，people.dat 有 100 個 4096 bytes 的 block | 自編的 lookup.c，`./lookup Smith Jones`，2026-12-14，Debian 13（Linux 6.12.63），uid 1000，檔案在 tmpfs（NOTES-fs-interface.md） | Smith → index file 以 binary search 先比 Baker，再找到 Smith → block 95 → 95 × 4096 = byte 389120 → 直接讀 relative file 的 block 95 → Smith, John, 45；Jones 不在 index 中，不讀資料檔 |
| 16 | Sequential 與 Direct Access 的比較 | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 17 | Q2．先查存放 pointer 的小檔案，再直接讀取紀錄所在的 block，屬於哪一種方法？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 18 | 小結：三種 Access Method 的異同 | animated | 出現 | 逐列揭示，一列一個比較項目 | 3 | 保留多步：每一列是不同的概念，逐列對照 | reference |  |  |  |
| 19 | Directory Structure | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 20 | Partition、Volume 與 Directory | animated | 出現、標示 | 三個名詞逐一說明並舉例 | 4 | 保留多步：每一步是不同的概念，各自需要解說 | reference |  |  |  |
| 21 | Directory Operations | animated | 出現 | 重點逐點出現 | 6 | 保留多步：每一步是不同的概念，各自需要解說 | textbook |  |  |  |
| 22 | 五種 Directory 結構 | animated | 標示、出現 | 左側索引逐項前進，一次講一個項目 | 4 | 保留多步：步驟有先後或因果，順序本身就是重點 | focus |  |  |  |
| 23 | Tree-Structured Directory 的兩種路徑 | animated | 出現 | 逐列揭示兩邊的值 | 2 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 24 | Acyclic-Graph Directory 的 Link | animated | 出現、成長、移動、標示 | 分步圖：畫出 link，標記沿著路徑移動，最後檔案淡出（appear、move） | 3 | 保留多步：建立、使用、刪除後失效，順序就是重點 | figure | root 底下 dict（words）與 spell（count、list），以 ln -s 讓 /dict/count 指向 /spell/count，之後刪除 /spell/count | 2026-12-14，Debian 13（Linux 6.12.63），暫存資料夾中實際執行 `ln -s ../spell/count dict/count`、`readlink`、`cat`、`rm spell/count`（NOTES-fs-interface.md）；圖上把相對路徑寫成從 root 開始的路徑 | count 只有路徑 /spell/count → ln -s 後 dict 多一個 link，內容是路徑 /spell/count → 開啟 /dict/count：從 link 讀出路徑 → root → spell → count → rm /spell/count 後 count 消失，link 留下 → 再開啟得到 No such file or directory |
| 25 | 刪除有 Link 的檔案 | animated | 出現、標示 | 先列出三種做法，再逐列揭曉結果 | 3 | 保留多步：每一步都是先讓聽眾判斷的問題 | reference |  |  |  |
| 26 | General Graph 的 Cycle | animated | 出現 | 重點逐點出現 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 27 | Q3．在 general graph 中，為什麼 reference count 無法正確回收空間？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 28 | 小結：五種 Directory 結構的異同 | animated | 出現 | 逐列揭示，一列一個比較項目 | 5 | 保留多步：每一列是不同的概念，逐列對照 | reference |  |  |  |
| 29 | Mounting and Sharing | static: 章節頁，只列出這一章的小節，作為導覽 |  |  | 0 |  | section |  |  |  |
| 30 | Mount Point | animated | 出現 | 先講定義，點擊後出現例子，讓聽眾先試著自己想例子 | 1 | 只有一步 | definition |  |  |  |
| 31 | Mount 前後的 Directory Tree | animated | 出現、成長、移動 | 分步圖：畫出 mount 的連線，標記沿著 /users/bill 移動，最後 umount（appear、move） | 4 | 保留多步：遮住、走進 volume、恢復，順序就是重點 | figure | / 底下 bin 與 users（有 note），另一個 volume 有 root 與 bill、fred、help，mount 到 /users 後開啟 /users/bill，最後 umount | 2026-12-14，Debian 13（Linux 6.12.63），在 `unshare -rm` 的 mount namespace 中執行 `mount -t tmpfs volume tree/users`、`ls`、`umount tree/users`，以 tmpfs 代替另一顆磁碟（NOTES-fs-interface.md） | mount 前 /users 底下是 note → mount 後 volume 的 root 接在 /users，note 被遮住 → 開啟 /users/bill：/ → users，是 mount point → 改從 volume 的 root → bill → umount /users 後 note 恢復 |
| 32 | Mount 的時機 | animated | 出現 | 分組揭示表格的值，分組見「多步驟分析」 | 1 | 只有一步 | reference |  |  |  |
| 33 | 多使用者的 File Sharing | animated | 出現 | 重點逐點出現 | 3 | 保留多步：機制的過程，一步一個動作 | textbook |  |  |  |
| 34 | Access-Control List 的兩種做法 | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 35 | `chmod 664 intro.ps` 的權限 | animated | 出現、標示 | 分組揭示表格的值，分組見「多步驟分析」 | 2 | 合併為 2 步：owner 與 group 都是 6，一起出現，others 再單獨出現 | textbook |  |  |  |
| 36 | Consistency Semantics | animated | 出現、標示 | 三種語意逐一說明 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | reference |  |  |  |
| 37 | Remote File Systems | animated | 出現 | 重點逐點出現 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | textbook |  |  |  |
| 38 | 遠端存取的兩種 Protocol | animated | 出現 | 逐列揭示兩邊的值 | 3 | 保留多步：每一步是不同的概念，各自需要解說 | compare |  |  |  |
| 39 | Q4．report.txt 的權限為 640，group 中的使用者可以做什麼？ | animated | 標示、出現 | 先讓聽眾作答，點擊後揭曉答案與解釋 | 1 | 只有一步 | quiz |  |  |  |
| 40 | 小結：Mounting and Sharing | animated | 出現 | 逐列揭示，一列一個比較項目 | 4 | 保留多步：每一列是不同的概念，逐列對照 | reference |  |  |  |
| 41 | 重點整理 | static: 重點整理要同時看到全部重點，方便對照回想 |  |  | 0 |  | bento |  |  |  |
| 42 | File System Interface | static: 結尾頁，只有本份重點與下一份簡報 |  |  | 0 |  | end |  |  |  |

## 過程頁

### 第 9 張　兩個 Process 開啟同一個檔案

- 範例與執行：自編的 `two.c`，`./two foo.txt`，2026-12-14，Debian 13，uid 1000。每一行由呼叫的 process 印出。
- 資料的變化：P1 open foo.txt → system-wide table 的 entry（open count 1）→ fd 3（pointer 0）。P2 open foo.txt → 同一個 entry（open count 2）→ P2 的 fd 3（pointer 0，P1 已經是 8）。P1 close fd 3 → 移除 P1 的 entry → open count 1，entry 保留。最後 P2 read 得到開頭的 4 bytes。
- 檢查與失敗：兩次 open() 都要找到檔案並通過權限檢查，寫在步驟 3 與 6 的說明。實測檔案權限為 000 與檔案不存在，兩個 process 都得到 -1。實測重複 close() 得到 EBADF。
- Open count 是課本的欄位，不是程式的輸出，畫在圖中，不放進 terminal。

### 第 15 張　Index Access 的查詢過程

- 範例與執行：自編的 `lookup.c`，`./lookup Smith Jones`，2026-12-14，Debian 13，uid 1000。
- 資料的變化：Smith → index file 的 block 95 → byte 389120 → Smith, John, 45。
- 檢查與失敗：Jones 不在 index 中，程式不讀取資料檔，顯示在同一次執行的最後一行。

- 第 24 張：ln -s 建立的 link 內容是路徑 /spell/count。開啟 /dict/count 時讀出這個路徑，再從 root 走到檔案。失敗情況是刪除檔案後再開啟 link，得到 No such file or directory。依實際執行的結果畫成圖，指令在 NOTES。
- 第 31 張：mount 前先檢查 file system 與 mount point，mount 後 /users 的 note 被遮住，路徑 /users/bill 走到 users 後改從 volume 的 root 繼續，umount 後 note 恢復。失敗情況是 target is busy。依實際執行的結果畫成圖，指令在 NOTES。
