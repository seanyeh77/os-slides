# File System Interface 講稿

每張投影片列出 note 欄各步驟的重點，再接講稿。對應課本為 Operating System Concepts 第 9 版第 11 章。

## 第 1 張　File System Interface

講稿：這份簡報介紹 OS 提供給使用者與程式的檔案介面，包括 file 的屬性與操作、存取方式、directory 結構，以及 mount 與共享。下一份 File System Implementation 才會說明這些介面在磁碟上如何實作。

## 第 2 張　學習目標

講稿：三個目標分別對應後面的章節。第一個是 Ch 1，第二個是 Ch 2 與 Ch 3，第三個是 Ch 4。

## 第 3 張　File Concept（章節頁）

講稿：先定義 file，再看 OS 如何記錄已開啟的檔案。

## 第 4 張　File（定義）

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：磁碟的實體單位是 sector 與 track，使用者不會直接處理這些。File 是 OS 建立的邏輯單位，讓使用者只需要記得檔名。

## 第 5 張　File 的屬性

動畫：合併為 3 步：七個屬性分成識別（Identifier、Name、Type）、位置與大小、存取（Protection、Time）三組。

講稿：Identifier 與 name 的差別在於前者是給 file system 用的編號，後者是給人看的名字。改檔名不會改變 identifier。

## 第 6 張　File Operations

Note：
- 步驟 2：Read 與 write 共用同一個 file pointer。
- 步驟 4：Seek 又稱 repositioning within a file。
- 步驟 6：Truncate 之後檔案大小為 0，名字與權限不變。

講稿：六個基本操作依序出現。強調 read、write 都從 file pointer 的位置開始，seek 只移動 pointer。Truncate 與 delete 的差別在於檔案本身與屬性是否保留。

## 第 7 張　open() 之後不必再搜尋 directory

講稿：每次 read 都去 directory 找檔案太慢，所以要先 open。Open 把檔案資訊放進記憶體中的 open-file table，下一張說明這個 table 分成兩層。

## 第 8 張　兩層 Open-File Table

講稿：逐列說明。Per-process table 記錄與這個 process 有關的資訊，system-wide table 記錄與檔案本身有關的資訊。Open count 決定 system-wide entry 何時可以移除。

## 第 9 張　兩個 Process 開啟同一個檔案

講稿：步驟 1，P1 開檔，open count 為 1。步驟 2，P2 開同一個檔案，各自的 file pointer 不同，但 system-wide entry 只有一份，count 變成 2。步驟 3，P1 關檔，count 降為 1，entry 留給 P2。圖中的 FCB 是磁碟上記錄檔案資訊的結構，下一份簡報會詳細介紹。

## 第 10 張　Open-File 屬性存放的位置

動畫：先列出屬性，讓聽眾判斷該放哪一層，再逐列揭曉。

講稿：用「每個 process 是否不同」判斷屬性放在哪一層。File pointer 與 access rights 因 process 而異，open count 與 disk location 只需要一份。

## 第 11 張　Q1．依下表的順序執行後，foo.txt 的 open count 為何？

講稿：先請大家舉手作答，再揭曉。三次 open 加到 3，一次 close 減到 2。

## 第 12 張　Access Methods（章節頁）

講稿：接下來看讀取檔案內容的三種方式。

## 第 13 張　三種 Access Method

講稿：Sequential 像錄音帶，只能往下讀。Direct 像陣列，給編號就能讀。Index 是在 direct 之上多建一層 index。

## 第 14 張　Index Access 的查詢過程

講稿：三個步驟對應 index access 的定義：先搜尋 index，再取得 pointer，最後直接讀 block。檔案很大時 index 也會很大，可以再建一層 index。

## 第 15 張　Sequential 與 Direct Access 的比較

講稿：逐列比較。關鍵差別是操作是否需要位置參數。

## 第 16 張　Q2．先查存放 pointer 的小檔案，再直接讀取紀錄所在的 block，屬於哪一種方法？

講稿：答案是 index access。選項 D 是下一份簡報的內容，用來提醒 access method 與 allocation method 是不同層次的問題。

## 第 17 張　Directory Structure（章節頁）

講稿：本章從 partition 與 volume 開始，再看 directory 的五種結構。

## 第 18 張　Partition、Volume 與 Directory

動畫：三個名詞逐一說明並舉例。

講稿：重點是 volume 等於建立了 file system 的 partition。Raw partition 沒有 file system，例如 swap space 由 OS 直接管理。

## 第 19 張　Directory Operations

Note：
- 步驟 1：Directory 與檔案本身都存放在磁碟上。
- 步驟 6：Directory 結構決定這六個操作的效率。

講稿：這六個操作是評估 directory 結構的依據，下一張的五種結構可以用搜尋與命名兩個角度比較。

## 第 20 張　五種 Directory 結構

講稿：從 single-level 到 general graph，每一種都在解決前一種的問題。Two-level 解決不同使用者檔名衝突，tree 讓使用者自己分類，acyclic graph 讓檔案共用，general graph 允許 cycle 但帶來回收問題。

## 第 21 張　Tree-Structured Directory 的兩種路徑

講稿：Absolute path 從 root 開始，relative path 從目前的 directory 開始。

## 第 22 張　Acyclic-Graph Directory 的 Link

講稿：

- 步驟 1：count 只有一個路徑 /spell/count。
- 步驟 2：ln -s 在 dict 底下建立 symbolic link。Link 本身是一個小檔案，內容是路徑，不是檔案的位置。
- 步驟 3：開啟 /dict/count。OS 讀到 link，取出路徑 /spell/count，再從 root 經過 spell 找到檔案。
- 步驟 4：反例。刪除檔案後 link 還在，再開啟就失敗，這是 dangling pointer。

數字來源：2026-12-14 在 Debian 13（Linux 6.12.63）的暫存資料夾中實際執行。資料夾不是 root，所以 link 寫成相對路徑 ../spell/count：

```text
$ ln -s ../spell/count dict/count
$ readlink dict/count
../spell/count
$ cat dict/count
hi
$ rm spell/count
$ cat dict/count
cat: dict/count: No such file or directory
```

被問到時：

- ln -s 不檢查目標是否存在，指向不存在的檔案也會成功（同一天實測）。Link 的名稱已經存在時才會失敗：File exists。
- 刪除後再建立同名的 /spell/count，link 又能使用，而且開到的是新的檔案（同一天實測）。
- Hard link（ln，不加 -s）讓兩個 directory entry 指向同一個 inode，link count 變成 2。刪除其中一個名稱，檔案仍可由另一個名稱讀取，不會 dangling（同一天實測）。課本的 acyclic graph 兩種做法都有討論。
- 內容以 / 開頭的 link 從 root 開始找，其他從 link 所在的 directory 開始找。

## 第 23 張　刪除有 Link 的檔案

動畫：先列出三種做法，再逐列揭曉結果。

講稿：三種處理方式。UNIX 的 hard link 使用 reference count，symbolic link 則可能成為 dangling pointer。

## 第 24 張　General Graph 的 Cycle

Note：
- 步驟 1：Reference count 只算被指向的次數，看不出是不是只有自己指向自己。
- 步驟 2：GC 是 garbage collection 的縮寫。

講稿：問題、解法一、解法二依序出現。Garbage collection 正確但很慢，因此實務上多半在建立 link 時就避免 cycle。

## 第 25 張　Q3．在 general graph 中，為什麼 reference count 無法正確回收空間？

講稿：答案是 B。這題整理上一張的問題。

## 第 26 張　Mounting and Sharing（章節頁）

講稿：最後一章說明 file system 如何接上 directory tree，以及多個使用者如何共享與保護檔案。

## 第 27 張　Mount Point（定義）

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：以 USB 隨身碟為例，mount 之後才看得到裡面的檔案。

## 第 28 張　Mount 前後的 Directory Tree

講稿：

- 步驟 1：兩棵獨立的 tree。/users 底下有檔案 note，volume 的檔案從系統的 / 走不到。
- 步驟 2：mount 之前 OS 會檢查 volume 上的 file system 與 mount point。成功後 volume 的 root 接在 /users，note 被遮住，沒有被刪除。
- 步驟 3：開啟 /users/bill，先從 / 走到 users，OS 發現它是 mount point。
- 步驟 4：改從 volume 的 root 繼續，找到 bill。檔案一直在 volume 上，沒有複製。
- 步驟 5：umount 之後 note 又出現。

數字來源：2026-12-14 在 Debian 13（Linux 6.12.63）以 unshare -rm 取得自己的 mount namespace，用 tmpfs 代替另一顆磁碟，不需要 root：

```text
$ ls tree/users
note
$ mount -t tmpfs volume tree/users
$ touch tree/users/bill tree/users/fred tree/users/help
$ ls tree/users
bill
fred
help
$ cat tree/users/note
cat: tree/users/note: No such file or directory
$ umount tree/users
$ ls tree/users
note
```

被問到時：

- 失敗情況（同一天實測）：一般使用者執行 mount 得到 must be superuser to use mount，mount point 不存在得到 mount point does not exist，目前的工作 directory 在 volume 裡時 umount 得到 target is busy。
- 檢查 file system 的步驟沒有實測，因為 tmpfs 沒有磁碟內容可以檢查。依課本，OS 請 device driver 讀取 device 的 directory，確認格式正確。
- 課本提到有些系統不允許 mount 到非空的 directory，Linux 允許，原本的內容會被遮住。

## 第 29 張　Mount 的時機

動畫：合併為 1 步：三個時機都是簡短的例子，彼此沒有先後，逐列停頓沒有內容可講。

講稿：三種時機。開機時 mount 的設定在 Linux 是 /etc/fstab。

## 第 30 張　多使用者的 File Sharing

Note：
- 步驟 2：Owner 是建立檔案的使用者。
- 步驟 3：Root 是系統管理者帳號。

講稿：每個操作都帶著使用者的 user ID 與 group ID，OS 用這兩個 ID 判斷屬於哪一類使用者。

## 第 31 張　Access-Control List 的兩種做法

講稿：完整的 ACL 很彈性但長度不固定，三類使用者的做法只要 9 個 bit。

## 第 32 張　chmod 664 intro.ps 的權限

動畫：合併為 2 步：owner 與 group 都是 6，一起出現，others 再單獨出現。

Note：
- 開始時：每一位八進位數字對應一類使用者，依序為 owner、group、others。
- 步驟 1：6 的二進位為 110：R 與 W 為 1，X 為 0。
- 步驟 3：4 的二進位為 100：只有 R 為 1。

講稿：逐列揭曉。RWX 的權重分別是 4、2、1，加起來就是八進位數字。

## 第 33 張　Consistency Semantics

動畫：三種語意逐一說明。

講稿：重點是其他使用者何時看到寫入。UNIX semantics 立即看到，session semantics 要等關檔後的新 session。

## 第 34 張　Remote File Systems

Note：
- 步驟 3：Server 擁有檔案並服務多個 client，client 存取遠端的檔案。

講稿：從手動傳輸到 distributed file system，自動化程度越來越高。NFS 與 CIFS 都是 client-server model。

## 第 35 張　遠端存取的兩種 Protocol

講稿：Stateless 的好處是 server 當機後容易恢復，代價是每個 request 要帶完整資訊。

## 第 36 張　Q4．report.txt 的權限為 640，group 中的使用者可以做什麼？

講稿：答案是只能讀。可以接著問 others 能做什麼，答案是不能做任何事。

## 第 37 張　重點整理

講稿：每一格對應一個章節的重點，可以請大家對照回想。

## 第 38 張　File System Interface（結尾）

講稿：下一份 File System Implementation 說明 directory、FCB 與檔案資料在磁碟上如何存放。
