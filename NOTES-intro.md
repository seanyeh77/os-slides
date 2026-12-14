# Introduction 講稿

每張投影片列出 note 欄各步驟的重點，再接講稿。對應課本為 Operating System Concepts 第 9 版第 1 章。

## 第 1 張　Introduction

講稿：這份簡報的主題是作業系統的角色與它依賴的硬體機制。

## 第 2 張　學習目標

講稿：三個目標依序對應後面的章節，最後的重點整理會再回到這三點。

## 第 3 張　What Is an Operating System（章節頁）

講稿：這一章依序介紹 Computer System 的組成、定義與目標。

## 第 4 張　Computer System 的四個組成

動畫：由 user 往下到 hardware 逐層介紹。

講稿：逐列說明：User、Application、Operating system、Hardware。

## 第 5 張　Operating System

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：一套常駐的軟體，向下控制硬體，向上把硬體抽象化，提供給應用程式使用。應用程式透過作業系統提供的 API 使用硬體資源。例子：程式呼叫 read() 讀檔，不必知道檔案在哪一顆磁碟的哪個 sector。

## 第 6 張　作業系統的三種定義角度

講稿：逐項點開說明：Resource Allocator，管理並分配 CPU、記憶體、I/O 等資源，確保效率與公平。Control Program，控制使用者程式與 I/O 裝置的執行，避免錯誤或不當的使用。Kernel，電腦上唯一一直在執行的程式，其他都是 system program 或 application program。

## 第 7 張　Kernel

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：作業系統的核心程式，擁有存取所有硬體的權限，從開機到關機都常駐在記憶體中。它不是一個獨立執行的 process：process 呼叫 system call 或發生 interrupt 時，CPU 才切到 kernel mode 執行 kernel 的程式碼。例子：程式呼叫 read() 時，CPU 切到 kernel mode 執行 kernel 的讀檔程式，完成後再回到程式。

## 第 8 張　作業系統的兩個目標

講稿：逐列比較。意義方面，Convenience 為讓電腦容易使用，Efficiency 為有效率地使用硬體。重視的系統方面，Convenience 為小型 PC，Efficiency 為大型、多人共用的系統。

## 第 9 張　Convenience 與 Efficiency 有時互相衝突

講稿：這張的結論是：Convenience 與 Efficiency 有時互相衝突。早期電腦昂貴，efficiency 比較重要。

## 第 10 張　Q1．下列哪一個描述最符合 kernel？

講稿：先請大家舉手作答，再揭曉。答案是「常駐記憶體、在 kernel mode 執行的作業系統核心」。Kernel 常駐在記憶體中，發生 system call 或 interrupt 時 CPU 切到 kernel mode 執行它。它不是 user process，shell 與檔案管理程式都是在 user mode 執行的程式。

## 第 11 張　Computer-System Organization（章節頁）

講稿：這一章依序介紹 Device Controller、Polling 與 Interrupt-driven I/O、Interrupt 與 Trap。

## 第 12 張　CPU 與 Device Controller

Note：
- 步驟 1：CPU 與裝置會競爭 memory cycle。
- 步驟 2：Register 是 CPU 或 controller 內部最快的小型儲存空間。

講稿：逐項點開：共用 bus，一顆以上的 CPU 與多個 device controller 透過共用的 bus 存取 shared memory，彼此可以同時執行。Controller，每個 device controller 負責一種裝置，有自己的 local buffer、status register 與 data register。資料搬移，I/O 在裝置與 controller 的 local buffer 之間進行，CPU 負責在 main memory 與 local buffer 之間搬移資料。

## 第 13 張　Busy-wait I/O

Note：
- 開始時：逐字輸出字串，又稱 polling。
- 步驟 1：poke 把字元寫進裝置的 data register。
- 步驟 2：每寫一個字就原地讀 status register，等裝置完成：CPU 在這段時間不能做其他事。

講稿：程式碼依高亮的順序說明，每一步的重點寫在右側的 note 欄。

## 第 14 張　Interrupt-driven I/O 的流程

講稿：逐項點開說明：啟動 I/O，Device driver 啟動 I/O。Controller 執行，Device controller 開始執行 I/O。CPU 做別的事，CPU 繼續執行其他程式，並在每個指令之間檢查是否有 interrupt。發出 Interrupt，I/O 完成或發生錯誤時，controller 發出 interrupt 訊號。交給 Handler，CPU 收到 interrupt，把控制權交給 interrupt handler。處理資料，Interrupt handler 處理資料後，從 interrupt 返回。回到原工作，CPU 回到被中斷的工作繼續執行。

## 第 15 張　Interrupt 與 Trap

講稿：逐列比較。觸發來源方面，Hardware interrupt 為外部硬體裝置，Software interrupt（trap）為正在執行的指令。時機方面，Hardware interrupt 為 Asynchronous，任何時間都可能發生，Software interrupt（trap）為 Synchronous，由特定指令引發。原因方面，Hardware interrupt 為 I/O 完成、timer 到期，Software interrupt（trap）為錯誤，或使用者請求 OS 服務。例子方面，Hardware interrupt 為鍵盤輸入、網卡收到封包，Software interrupt（trap）為除以零、segmentation fault、read()。

## 第 16 張　Interrupt Vector

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：以 interrupt 編號為 index 的陣列，每一格存放該 interrupt 的處理程式位址。發生編號 i 的 interrupt 時，CPU 直接跳到第 i 格記錄的位址執行。例子：鍵盤的 interrupt 編號為 1 時，CPU 讀出第 1 格的位址，跳到鍵盤的 interrupt service routine。

## 第 17 張　Interrupt 的共同機制

講稿：逐項點開說明：透過 Vector 跳轉，Interrupt 透過 interrupt vector 把控制權交給對應的 interrupt service routine。保存返回位址，必須保存被中斷指令的位址，處理完才能回到原本的位置。暫停新的 Interrupt，處理一個 interrupt 時先 disable 新進來的 interrupt，避免 interrupt 遺失。

## 第 18 張　Q2．程式執行 read() 進入作業系統，屬於哪一種情況？

講稿：先請大家舉手作答，再揭曉。答案是「Trap」。read() 是 system call，由正在執行的指令刻意引發，屬於 synchronous 的 software interrupt，也就是 trap。Trap 是 user program 取得作業系統服務的唯一方式。

## 第 19 張　Storage Structure（章節頁）

講稿：這一章依序介紹 Storage-Device Hierarchy、Caching 與一致性。

## 第 20 張　Storage-Device Hierarchy

講稿：逐列說明：1、2、3、4、5、6、7。表中由上到下由快到慢：越上層越快、越貴、容量越小。

## 第 21 張　Main Memory 與 Secondary Storage

Note：
- 步驟 1：RAM 是 random access memory 的縮寫。
- 步驟 2：Nonvolatile 表示斷電後資料仍在。

講稿：逐項點開：Main memory，CPU 唯一能直接存取的大容量儲存媒介，也就是 RAM。Secondary storage，Main memory 的延伸，提供大容量的 nonvolatile 空間，例如 magnetic disk。磁碟上的資料必須先透過 I/O 搬到 main memory，CPU 才能使用。

## 第 22 張　DRAM 與 SRAM

講稿：逐列比較。每個 bit 的電晶體數（個）方面，DRAM 為 1，SRAM 為 6。耗電方面，DRAM 為較低，SRAM 為較高。Refresh 方面，DRAM 為需要週期性 refresh，SRAM 為不需要，通電就能保持。存取時間（ns）方面，DRAM 為 80 到 250，SRAM 為 0.5 到 25。用途方面，DRAM 為 Main memory，SRAM 為 Cache memory。

## 第 23 張　Magnetic Disk 的存取時間

動畫：先講 transfer time，再講 positioning time 與它的兩個組成，逐步建立公式。

講稿：逐列說明：Transfer time、Positioning time、Seek time、Rotational latency。

## 第 24 張　Caching

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：把正在使用的資料暫時從較慢的儲存裝置複製到較快的裝置。需要資料時先檢查 cache，在裡面就直接使用，不在就先複製到 cache 再使用。例子：CPU 讀變數 x 時先找 cache，找不到才到 main memory 讀，並把 x 留在 cache 中供下次使用。

## 第 25 張　Coherency 與 Consistency

動畫：由單一 task 到分散式系統逐步變難，逐列出現呈現難度遞增。

講稿：逐列說明：Single task、Multi-task、Distributed system。同一份資料可能同時出現在 disk、main memory、cache 與 register，修改其中一份後，其他副本就不一致。

## 第 26 張　Q3．CPU 可以直接存取下列哪一種儲存裝置的資料？

講稿：先請大家舉手作答，再揭曉。答案是「Main memory」。Main memory 是 CPU 唯一能直接存取的大容量儲存媒介。磁碟與磁帶上的資料都必須先透過 I/O 搬到 main memory。

## 第 27 張　Hardware Protection（章節頁）

講稿：這一章依序介紹 Dual-Mode Operation、I/O Protection、Memory Protection、CPU Protection。

## 第 28 張　一個錯誤的程式不能讓其他程式出錯

講稿：這張的結論是：一個錯誤的程式不能讓其他程式出錯。系統資源由多個程式共用，作業系統依靠四種硬體機制保護它們。

## 第 29 張　Dual-Mode Operation

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：硬體至少提供兩種執行模式：user mode 代表使用者執行，kernel mode（又稱 monitor mode）代表作業系統執行。硬體用一個 mode bit 記錄目前的模式，kernel 為 0，user 為 1。例子：Process 呼叫 system call 時 trap 進入 kernel mode，mode bit 由 1 變 0，執行完返回前再設回 1。

## 第 30 張　Privileged Instruction

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：只能在 kernel mode 執行的指令。User mode 下執行會被 CPU 擋下並 trap 到作業系統，user program 需要時必須透過 system call 請作業系統代為執行。例子：I/O 指令、載入 timer、載入 base 與 limit register。

## 第 31 張　I/O Protection

Note：
- 步驟 2：惡意程式若把自己的位址寫進 interrupt vector，下一次 interrupt 時就會在 kernel mode 執行它。

講稿：逐項點開：I/O 指令，所有 I/O 指令都是 privileged instruction，因為 I/O 裝置由所有使用者共用。Interrupt vector，User program 不能在 kernel mode 下取得控制權，所以 interrupt vector 本身也要受保護。

## 第 32 張　Base 與 Limit Register

Note：
- 步驟 2：兩個 register 只能由作業系統以 privileged instruction 載入。

講稿：逐項點開：Base register，程式可以使用的最小實體位址。Limit register，合法範圍的大小。合法位址滿足 base ≤ address &lt; base + limit。

## 第 33 張　硬體檢查位址的流程

動畫：terminal 輸入指令後停住，畫面換成硬體內部。每次點擊進入下一個結構，上方是收到的資料，下方是結果，結果再成為下一步收到的資料。

講稿：

- 開始：load.c 設定 base 與 limit，合法範圍是 300040 到 420939，共 120900 bytes。
- 第 1 次點擊：load 讀取兩個位址，第一個是範圍的第一個 byte。檢查由硬體在每次存取時完成，如果交給 OS，每次存取都要 trap，速度會慢到無法使用。
- 第 2 次點擊：300040 等於 base，不小於 base，所以通過。
- 第 3 次點擊：硬體再比對 base + limit，也就是 420940，300040 比它小，通過。
- 第 4 次點擊：兩個比較都通過後，位址才送到記憶體，讀到 A。最後一個合法位址是 420939。
- 第 5 次點擊：load 接著讀取 420940，請聽眾先判斷是否合法。
- 第 6 次點擊：420940 通過第一個比較，但是等於 base + limit，第二個比較不通過，位址不會送到記憶體，硬體 trap 到 OS。
- 第 7 次點擊：OS 收到 trap 後終止 load，其他程式不受影響。

數字來源：2026-12-14，Debian 13（Linux 6.12.63），uid 1000、Intel i5-13500H 上實際執行的輸出。現代的 64-bit 程式以 page table 保護記憶體，不使用 base 與 limit register。為了得到真實的檢查結果，load 是 32-bit 程式，用 modify_ldt() 設定一個 base 為 300040、limit 為 120900 bytes 的 x86 segment，再透過它讀取，由 CPU 檢查。Register 的內容是程式設定的值，不是從硬體讀出來的。這些位址在 page table 中全部允許存取，不經過 segment 時 300039 與 420940 都讀取成功，所以擋下它們的是 segment 的檢查。

load.c 以 `gcc -m32 -O1 -nostdlib -ffreestanding -static -fno-pic -no-pie -fno-stack-protector -w -o load load.c` 編譯：

```c
// Reads the byte at each address given, through a segment with base 300040 and limit 120900.
#define BASE 300040
#define LIMIT 120900
static int sc3(int n, int a, int b, int c) {
    int r; asm volatile("int $0x80" : "=a"(r) : "a"(n), "b"(a), "c"(b), "d"(c) : "memory"); return r;
}
static void out(const char *s, int n) { sc3(4, 1, (int)s, n); }
static int len(const char *s) { int n = 0; while (s[n]) n++; return n; }
struct desc { unsigned entry, base, limit, flags; };
__attribute__((used)) static void run(int *sp) {
    int argc = sp[0]; char **argv = (char **)(sp + 1);
    // ordinary memory around the range, so that paging allows every address used here
    unsigned map[6] = { 290816, 139264, 3, 0x32, -1u, 0 };
    if (sc3(90, (int)map, 0, 0) != 290816) { out("mmap failed\n", 12); sc3(1, 1, 0, 0); }
    for (unsigned a = 290816; a < 290816 + 139264; a++) *(char *)a = 'A' + a % 26;
    struct desc d = { 0, BASE, LIMIT - 1, 1 | 0x40 }; // 32-bit data segment, limit in bytes, usable
    if (sc3(123, 1, (int)&d, sizeof d)) { out("modify_ldt failed\n", 18); sc3(1, 1, 0, 0); }
    asm volatile("mov %w0, %%fs" : : "r"(0x7));
    for (int i = 1; i < argc; i++) {
        unsigned a = 0; for (char *s = argv[i]; *s; s++) a = a * 10 + *s - '0';
        out("load ", 5); out(argv[i], len(argv[i])); out(": ", 2);
        char c[2] = { 0, '\n' };
        asm volatile("movb %%fs:(%1), %0" : "=q"(c[0]) : "r"(a - BASE));
        out(c, 2);
    }
    sc3(1, 0, 0, 0);
}
asm(".globl _start\n_start: mov %esp, %eax\n push %eax\n call run\n");
```

被問到時：

- 位址小於 base 時會怎樣？第一個比較不通過，同樣 trap。實際執行 `./load 300039` 得到 Segmentation fault，`./load 420939` 讀到 Z。
- 投影片與 x86 的差異？課本用完整的位址比較兩次。x86 的 segment 收到的是從 base 算起的 offset，只比較 offset 與 limit，再加上 base。load 先算出位址減 base，位址小於 base 時得到很大的正數，也會超出 limit，所以兩種檢查的結果相同。
- 作業系統也受這個範圍限制嗎？課本的模型中，kernel mode 可以存取所有記憶體，也只有 kernel mode 能載入這兩個 register。

## 第 34 張　CPU Protection

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：防止 user program 一直不交回 CPU，例如陷入無窮迴圈。硬體提供 timer，每個 clock tick 減 1，減到 0 時發出 interrupt，作業系統就取回控制權。例子：Time-sharing 用 timer 讓每個程式只執行一小段時間。載入 timer 是 privileged instruction。

## 第 35 張　Q4．base = 300040、limit = 120900 時，下列哪一個位址不合法？

講稿：先請大家舉手作答，再揭曉。答案是「420940」。合法範圍是 base ≤ address < base + limit，也就是 300040 到 420939。420940 等於 base + limit，超出範圍，會 trap 到作業系統。

## 第 36 張　重點整理

講稿：每一格對應一個重點，可以請大家對照回想前面的內容。

## 第 37 張　Introduction（結尾）

講稿：下一份簡報是 OS Structure。
