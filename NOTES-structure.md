# OS Structure 講稿

每張投影片列出 note 欄各步驟的重點，再接講稿。對應課本為 Operating System Concepts 第 9 版第 2 章。

## 第 1 張　OS Structure

講稿：這份簡報的主題是作業系統的服務、介面與內部架構。

## 第 2 張　學習目標

講稿：三個目標依序對應後面的章節，最後的重點整理會再回到這三點。

## 第 3 張　OS Services（章節頁）

講稿：這一章依序介紹兩類服務、User Interface 與 Communication。

## 第 4 張　作業系統提供的服務

講稿：逐列比較。服務方面，幫助使用者為 User interface、program execution、I/O operations、file-system manipulation、communication、error detection，維持系統效率為 Resource allocation、accounting、protection and security。

## 第 5 張　Protection 與 Security

講稿：逐列比較。防範的對象方面，Protection 為系統內部的 process 互相干擾，Security 為外部的攻擊與非法存取。做法方面，Protection 為讓 process 彼此隔離，Security 為驗證使用者身分。

## 第 6 張　兩種 User Interface

講稿：逐列比較。全名方面，CLI 為 Command line interface，GUI 為 Graphical user interface。操作方式方面，CLI 為 Shell 讀取使用者輸入的指令並執行，例如 bash，GUI 為用滑鼠、鍵盤與螢幕操作，以 icon 代表檔案與程式。

## 第 7 張　兩種 Communication Model

講稿：逐列比較。做法方面，Message passing 為透過 kernel 傳遞訊息，Shared memory 為兩個 process 共用同一塊記憶體。Kernel 介入方面，Message passing 為每次 send 與 receive 都是 system call，Shared memory 為建立後直接讀寫，不需要 kernel。

## 第 8 張　Application-OS Interface（章節頁）

講稿：這一章依序介紹 System Call、API 與 Library、傳遞參數。

## 第 9 張　System Call

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：作業系統提供給執行中程式的介面。程式透過 trap 明確地向 kernel 請求服務，通常以組合語言指令的形式提供。例子：把檔案複製到另一個檔案，需要 open、read、write、close 等一連串 system call。

## 第 10 張　一次 System Call 的路徑

動畫：terminal 輸入指令後停住，畫面換成 C library 與 kernel 內部。每次點擊進入下一個結構，上方是收到的資料，下方是結果，結果再成為下一步收到的資料。右側的 mode bit 在 trap 時由 1 變成 0，返回時再變回 1。

講稿：

- 開始：hello.c 有三個呼叫，第一個是 printf()，後面兩個故意失敗，請聽眾先猜失敗的原因。
- 第 1 次點擊：strace 記錄 system call 與回傳值，-o 把記錄寫進 log，才不會和 Hello 混在一起。
- 第 2 次點擊：C library 整理好輸出的內容，把 system call 編號、fd、buffer 位址與長度放進 register，然後執行 trap 指令，x86-64 的名稱是 syscall。Mode bit 由 1 變成 0。
- 第 3 次點擊：Kernel 先確認編號在 table 的範圍內，再以編號為 index 找到 write routine。
- 第 4 次點擊：參數來自 user program，不能直接相信。Kernel 檢查 fd 已開啟而且可以寫入，也檢查 buffer 位址，否則程式可以要求 kernel 讀取不屬於它的記憶體。
- 第 5 次點擊：檢查通過後才執行輸出，6 bytes 寫到 terminal，回傳值是 6。
- 第 6 次點擊：回傳值放進 register，mode bit 變回 1，從 trap 的下一個指令繼續，printf() 再返回 hello。
- 第 7 次點擊：第一行是 hello 的輸出，後面是 strace 的記錄。失敗的呼叫同樣會進入 kernel 再返回，差別是回傳值為 -1 與錯誤碼。

數字來源：2026-12-14，Debian 13（Linux 6.12.63），uid 1000、strace 6.13 上實際執行的輸出。Table 的編號 0 到 3 是 x86-64 Linux 的 read、write、open、close，0x3e7 是 999 的十六進位。strace 加上 -e write 時，也會列出它不認得的編號。-a 32 調整等號的位置，-qq 省略程式結束的訊息。

hello.c 以 `gcc -static -w -o hello hello.c` 編譯：

```c
#include <stdio.h>
#include <unistd.h>
#include <sys/syscall.h>
int main() {
    printf("Hello\n");
    write(9, "Hello\n", 6);
    syscall(999, 0, 0, 0, 0, 0, 0);
}
```

被問到時：

- Buffer 位址不合法時會怎樣？實際執行 `write(1, (char *)1, 6)` 回傳 -1 EFAULT，程式不會被終止，因為檢查由 kernel 完成。
- printf() 一定會呼叫 write() 嗎？不一定。內容先放進 buffer，輸出到 terminal 時遇到換行才寫出。實際測試三次 printf() 依序印出 a、b、c 加換行，只有一次 write()。
- 錯誤碼如何交給程式？Linux kernel 回傳負的錯誤碼，C library 把它存進 errno，再回傳 -1。
- 課本與 Linux 的差異？課本由 system call interface 依編號呼叫對應的 routine，Linux 相同。參數檢查在 Linux 中是 write routine 的一部分，投影片分成兩步。

## 第 11 張　System Call 的五類

動畫：合併為 1 步：類別名稱一開始就在，揭示的只是各類的幾個 system call 名稱，逐列停頓沒有內容可講。

講稿：逐列說明：Process control、File management、Device management、Information maintenance、Communications。

## 第 12 張　API

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Application program interface。使用者大多是對 API 寫程式，而不是直接呼叫 system call，API 通常由程式語言的 library 實作，例如 C library。例子：Win32 API 用於 Windows，POSIX API 用於 UNIX、Linux 與 macOS，Java API 用於 JVM。

## 第 13 張　一個 API 對應幾個 System Call

動畫：先讓聽眾猜每個 API 會用到幾個 system call，再逐列揭曉。

講稿：逐列說明：abs()、printf()、malloc()。

## 第 14 張　同一個 Interface 的三種實作

Note：
- 開始時：使用者程式只依賴 interface，換成哪一種實作都不必修改。
- 步驟 1：實作 1：用迴圈乘 y 次 2。
- 步驟 2：實作 2：左移 y 個 bit。
- 步驟 3：實作 3：交給硬體指令。

講稿：程式碼依高亮的順序說明，每一步的重點寫在右側的 note 欄。

## 第 15 張　使用 API 的理由

講稿：逐項點開說明：Simplicity，API 層級較高，buffering、錯誤碼等細節由 library 處理。Portability，同一份程式可以在支援該 API 的不同系統上編譯。Efficiency，不是每個功能都要進入 kernel，可以省下 mode 切換的成本。

## 第 16 張　System Call 傳遞參數的三種方式

動畫：三種方式逐一說明做法與取捨。

講稿：逐列說明：Register、Table in memory、Stack。Linux 採用前兩種的組合：參數不超過 register 數量時放在 register，超過時改用 table。

## 第 17 張　Q1．呼叫 abs() 會用到幾個 system call？

講稿：先請大家舉手作答，再揭曉。答案是「0 個」。abs() 只做計算，不需要作業系統的服務，library 直接算出結果，不必進入 kernel。這也是 API 比直接呼叫 system call 有效率的原因之一。

## 第 18 張　OS Structure（章節頁）

講稿：這一章依序介紹 Simple 與 Layered、Microkernel、Modular 與 Hybrid。

## 第 19 張　設計作業系統的兩種目標

講稿：逐列比較。要求方面，User goals 為容易使用與學習，可靠、安全、快速，System goals 為容易設計、實作與維護，可靠、沒有錯誤、有效率。

## 第 20 張　Simple Structure

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：只有一到兩層程式碼，沒有清楚的分層與保護。例子：MS-DOS 與早期 UNIX，缺點是不安全、難以擴充。

## 第 21 張　Layered Structure

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：第 N 層只能使用第 0 到 N − 1 層提供的服務，下層不依賴上層。例子：從第 0 層往上逐層驗證：第 N − 1 層正常而第 N 層出錯時，錯誤一定在第 N 層，所以容易 debug。代價是要求必須逐層傳遞，效率較低，也很難決定每一層放什麼。

## 第 22 張　Microkernel

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：把盡量多的功能從 kernel 搬到 user space，kernel 只保留最基本的功能。User space 的服務之間透過 message passing 溝通。例子：File system 與 device driver 各自是獨立的 process，其中一個崩潰不會拖垮 kernel。

## 第 23 張　讀一個檔案要進出 Kernel 幾次

動畫：先看兩種架構 file system 的位置，再逐列揭曉路徑與進出 kernel 的次數。

講稿：逐列說明：Monolithic、Microkernel。Microkernel 多出來的切換，就是它效能較差的原因。

## 第 24 張　Modular Structure

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：核心元件各自獨立，透過定義好的介面溝通，需要時才載入 kernel，不必重新編譯或重新開機。大部分現代作業系統都實作 kernel module。例子：Linux 的 .ko 檔：插入新的網路卡時再載入它的 driver module。

## 第 25 張　三種架構的比較

動畫：三種架構逐列比較。

講稿：逐列說明：Layered、Microkernel、Modular。

## 第 26 張　Hybrid Structure

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：實際的作業系統多半結合多種架構。例子：macOS：Mach microkernel 負責 memory management、IPC 與 thread scheduling，BSD 部分提供 CLI、POSIX API、file system 與 networking，I/O Kit 處理 device driver，並支援動態載入的 module。

## 第 27 張　Q2．Microkernel 比 monolithic 慢的主要原因是什麼？

講稿：先請大家舉手作答，再揭曉。答案是「服務之間的 message 要多次進出 kernel」。Microkernel 的服務在 user space，彼此透過 message passing 溝通，每個要求都要經 kernel 轉送，讀一個檔案要進出 kernel 4 次，monolithic 只要 2 次。只能呼叫下層是 layered 的限制。

## 第 28 張　Virtual Machine（章節頁）

講稿：這一章依序介紹虛擬機的用途、三種虛擬化做法、JVM 與 Simulation。

## 第 29 張　Virtual Machine

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：把 layered 的做法推到極致：把硬體與 kernel 一起當成硬體，提供與底層硬體完全相同的介面，每個使用者都拿到一份虛擬的電腦。例子：一台實體伺服器上同時執行 Linux 與 Windows 兩個 guest OS。Host 是實際跑在硬體上的系統，guest 是跑在虛擬機裡的作業系統。

## 第 30 張　Critical Instruction

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：在 user mode 與 kernel mode 執行結果不同、在 user mode 執行時卻不會 trap 的指令。Guest OS 實際跑在 user mode，這類指令無法被攔截，是虛擬機難以實作的原因。例子：Guest kernel 以為自己在 kernel mode，執行 x86 的 popf 關閉 interrupt，硬體忽略這項修改卻沒有 trap，hypervisor 也就不知道要模擬它。

## 第 31 張　Virtual Machine 的用途

講稿：逐項點開說明：隔離與保護，VM 之間彼此隔離，完整保護系統資源。相容性，在同一台機器上執行不同的作業系統與舊程式。研究與開發，測試新的作業系統不會影響正常運作的系統。Cloud Computing，一台機器分給多個使用者，提高資源使用率。

## 第 32 張　三種虛擬化做法

動畫：三種做法逐個面向比較。

講稿：逐列說明：Guest OS 要修改、虛擬化的對象、位置、例子。位置以表中的例子為準：VMware Workstation 以應用程式形式跑在 host OS 上，同樣是 full virtualization 的 VMware ESXi 則直接在硬體上執行。

## 第 33 張　Java Virtual Machine

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Java 程式編譯成與平台無關的 bytecode，由 JVM 執行。JVM 包含 class loader、class verifier 與 runtime interpreter。例子：Just-in-time compiler 把常執行的 bytecode 編譯成原生機器碼，提高效能。

## 第 34 張　Simulation

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Host 與 guest 的架構不同時，用 emulator 把舊系統的每個指令轉成目前的指令集，讓為舊系統編譯的程式繼續執行，代價是通常慢 10 倍。例子：NachOS 以 user-level process 的形式跑在 Linux 上，模擬 MIPS 硬體，使用者程式要用 cross-compiler 編譯成 MIPS binary。

## 第 35 張　Q3．Guest OS 必須修改才能執行，屬於哪一種做法？

講稿：先請大家舉手作答，再揭曉。答案是「Para-virtualization」。Para-virtualization 提供的介面和原本的硬體類似但不完全相同，例如 Xen，guest OS 要修改，換來較高的效能。Full virtualization 的 guest 不必修改，container 則沒有獨立的 guest kernel。

## 第 36 張　重點整理

講稿：每一格對應一個重點，可以請大家對照回想前面的內容。

## 第 37 張　OS Structure（結尾）

講稿：下一份簡報是 Process Concept。
