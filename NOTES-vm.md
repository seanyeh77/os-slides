# Virtual Memory Management 講稿

每張投影片列出 note 欄各步驟的重點，再接講稿。對應課本為 Operating System Concepts 第 9 版第 9 章。

## 第 1 張　Virtual Memory Management

講稿：這份簡報的主題是程式不必全部在記憶體中就能執行。

## 第 2 張　學習目標

講稿：三個目標依序對應後面的章節，最後的重點整理會再回到這三點。

## 第 3 張　Demand Paging（章節頁）

講稿：這一章依序介紹 Virtual Memory、Page Fault、Effective Access Time。

## 第 4 張　Virtual Memory

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：把使用者的 logical memory 與 physical memory 分開，程式不必全部放在記憶體中就能執行，logical address space 可以遠大於實體記憶體。例子：處理罕見錯誤的程式碼、很少用到的功能、配置了卻沒用的 array，都不必放進記憶體。

## 第 5 張　Demand Paging

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Page 只在被參照時才搬進記憶體，而不是整個 process 一次搬進來，需要的 I/O 與記憶體都較少。Process 啟動時一個 page 都不載入，稱為 pure demand paging。例子：Page table 的 valid-invalid bit 為 1 表示 page 在記憶體中，為 0 表示不在或不合法，一開始全部是 0。

## 第 6 張　Swapper 與 Pager

講稿：逐列比較。搬移單位方面，Swapper 為整個 process，Pager 為一個 page。搬出期間方面，Swapper 為 Process 無法執行，Pager 為只要部分 page 在記憶體中就能執行。

## 第 7 張　處理 Page Fault 的步驟

動畫：terminal 輸入指令後停住，畫面換成硬體與 OS 內部。每次點擊進入下一個結構，上方是收到的資料，下方是結果，結果再成為下一步收到的資料。

講稿：

- 開始：data.txt 有 16384 bytes，也就是 4 個 page。load 把它對應到 0x10000000 起的位址，這時只登記範圍，沒有讀取內容。
- 第 1 次點擊：load 讀取三個位址，前兩個相同，第三個超出 data.txt 的範圍。請聽眾先猜各有幾次 page fault。
- 第 2 次點擊：0x10002010 在 page 0x10002，entry 的 valid bit 為 0，硬體 trap 到 OS，這就是 page fault。此時硬體還不知道參照是否合法。
- 第 3 次點擊：OS 查 process 的位址範圍，找到 data.txt，而且允許讀取，所以參照合法，要載入的是 data.txt 的 page 2。
- 第 4 次點擊：OS 從 free-frame list 取得 frame f。沒有空的 frame 時，要先選出 victim，之後的 Page Replacement 一章會說明。
- 第 5 次點擊：發出磁碟讀取後，process 進入 waiting，CPU 交給其他 process。讀取完成時由 interrupt 通知 OS。
- 第 6 次點擊：先填入 frame number，再把 valid bit 改成 1，page table 才指向正確的內容。
- 第 7 次點擊：回到同一個 load 指令重新執行，不是下一個指令，因為它當初沒有完成。這次轉換成功，讀到 C。
- 第 8 次點擊：第一次讀取是 1 次 major page fault，表示需要讀取磁碟。第二次讀取沒有 page fault，因為 entry 已經是 valid。
- 第 9 次點擊：0x10005010 同樣引發 page fault，但是 OS 找不到包含它的範圍，所以不會取得 frame，也不會讀取磁碟。
- 第 10 次點擊：OS 終止 load。Valid bit 為 0 有兩種意義，由 OS 區分：page 不在記憶體中就載入，參照不合法就終止。

數字來源：2026-12-14，Debian 13（Linux 6.12.63），uid 1000、ext4、4 KB page 上實際執行的輸出。位址範圍由同一個程式的 /proc/<pid>/maps 取得，只列出三個，其餘省略，stack 的位址每次執行都不同。Linux 不讓一般使用者看到 frame number，所以寫成 f。data.txt 的四個 page 依序填滿 A、B、C、D。

load.c 以 `gcc -static -w -o load load.c` 編譯。posix_fadvise() 先把 data.txt 移出 page cache，madvise() 關閉預先讀取：

```c
#define _GNU_SOURCE
#include <fcntl.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/mman.h>
#include <sys/resource.h>

int main(int argc, char **argv) {
    struct rusage a, b;
    int fd = open(argv[1], O_RDONLY);
    if (!getenv("KEEP")) posix_fadvise(fd, 0, 0, POSIX_FADV_DONTNEED);
    char *m = mmap((void *)0x10000000, 4 * 4096, PROT_READ, MAP_PRIVATE | MAP_FIXED, fd, 0);
    madvise(m, 4 * 4096, MADV_RANDOM);
    if (getenv("MAPS")) system("cat /proc/$PPID/maps");
    if (getenv("WRITE")) *m = 'x';
    for (int i = 2; i < argc; i++) {
        char *p = (char *)strtoul(argv[i], 0, 16);
        printf("load %p: ", p);
        fflush(stdout);
        getrusage(RUSAGE_SELF, &a);
        char c = *(volatile char *)p;
        getrusage(RUSAGE_SELF, &b);
        printf("%c, page faults: %ld major, %ld minor\n", c, b.ru_majflt - a.ru_majflt, b.ru_minflt - a.ru_minflt);
    }
}
```

KEEP、WRITE、MAPS 三個環境變數只用於下面的測試。檔案剛寫入時要先執行 `sync data.txt`，否則不能移出 page cache。

被問到時：

- Minor page fault 是什麼？Page 已經在記憶體中，只是 page table 還沒有對應，不必讀取磁碟。設定 KEEP=1 保留 page cache 時，第一次讀取變成 0 major、1 minor。
- Access 不允許時會怎樣？設定 WRITE=1 寫入唯讀的 data.txt 範圍，得到 Segmentation fault。
- 課本與 Linux 的差異？課本查的是 PCB 中的 internal table，再從 backing store 讀取。Linux 查的是 process 的 VMA，而且先查 page cache，沒有才讀取磁碟。VMA 以樹狀結構儲存，不是逐列比對，投影片為了容易理解才逐列標示。
- 每次 page fault 只讀一個 page 嗎？Linux 通常會預先讀取附近的 page，這個程式用 madvise() 關閉了。

## 第 8 張　Effective Access Time

Note：
- 步驟 3：每 1,000 次存取 1 次 page fault，比沒有 page fault 的 200 ns 慢了約 40 倍，時間幾乎都花在從磁碟讀入 page。

講稿：逐項點開：符號，p 是 page fault rate，memory 是記憶體存取時間 200 ns，fault 是處理 page fault 的時間 8 ms。公式依序出現。

## 第 9 張　效能下降 10% 以內，每 399,990 次存取只能有 1 次 Page Fault

講稿：這張的結論是：效能下降 10% 以內，每 399,990 次存取只能有 1 次 Page Fault。EAT 要小於 220 ns，p 必須小於 0.0000025。程式有 locality，一次 page fault 帶進 4 KB，實際上不常發生。

## 第 10 張　Q1．Page fault 處理完之後，process 從哪裡繼續執行？

講稿：先請大家舉手作答，再揭曉。答案是「重新執行引發 page fault 的指令」。引發 page fault 的指令當初沒有執行完成，page 讀入後要重新執行它，這次參照才會成功。

## 第 11 張　Process Creation（章節頁）

講稿：這一章依序介紹 Copy-on-Write、Memory-Mapped Files。

## 第 12 張　Copy-on-Write

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：fork() 之後 parent 與 child 共用記憶體中相同的 frame，任一方修改某個 frame 時，才複製一份給修改的一方。複製用的 frame 來自已經清為 0 的 frame pool。例子：Process 1 修改 page C 時得到一份新的 copy of page C，process 2 仍用原本的 page C，page A 與 B 繼續共用。Child 接著 exec() 時完全不必複製。

## 第 13 張　Memory-Mapped File

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：把檔案的 disk block 對應到 virtual address space，檔案一開始用 demand paging 讀入，之後的讀寫都是一般的記憶體存取，不必呼叫 read() 與 write()。例子：多個 process 對應同一個檔案時，共用記憶體中的 page。

## 第 14 張　Memory-Mapped File 的好處與疑慮

講稿：逐列比較。速度方面，好處為用記憶體存取取代 system call，存取較快，疑慮為需要更多的程式設計工作。共用方面，好處為多個 process 共用同一份 page，疑慮為略過 file system call 的檢查，有 security 疑慮。一致性方面，好處為修改先留在記憶體，疑慮為寫回磁碟前系統崩潰，資料會遺失。

## 第 15 張　Page Replacement（章節頁）

講稿：這一章依序介紹 Replacement 的步驟、FIFO、Optimal 與 LRU、LRU 的近似做法。

## 第 16 張　Page Replacement 的步驟

講稿：逐項點開說明：找到 Page，找到需要的 page 在磁碟上的位置。選出 Victim，沒有空的 frame 時，用 replacement 演算法選一個 victim frame，dirty bit 為 1 就先寫回磁碟。讀入，把需要的 page 讀進空出來的 frame，更新 page table 與 frame table。重新執行，重新執行引發 page fault 的指令。

## 第 17 張　Dirty Bit

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：又稱 modify bit，page 被寫入時硬體把它設為 1。只有被修改過的 victim 才需要寫回磁碟，沒修改過的直接覆蓋，少一次 I/O。例子：程式碼的 page 從不被寫入，dirty bit 永遠是 0，替換時不必寫回。

## 第 18 張　三種 Replacement 演算法

講稿：逐項點開說明：FIFO，替換最早進來的 page。4 個 frame 時存取 5，最早進來的 1 被替換。Optimal，替換未來最久不會用到的 page。存取 5 時，1、2、3、4 下次被用到的位置依序是第 8、9、10、11 個，替換 4。LRU，替換過去最久沒用到的 page。存取 5 時，3 是最久以前用過的，替換 3。

## 第 19 張　不同 Frame 數的 Page Fault 次數

動畫：合併為 2 步：先出現有 Belady's anomaly 的 FIFO，再一起出現作為比較的 Optimal 與 LRU。

講稿：逐列說明：FIFO、Optimal、LRU。Reference string 為 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5，共 12 次存取。

## 第 20 張　FIFO 的 Frame 從 3 個增加到 4 個，Page Fault 反而從 9 次變成 10 次

講稿：這張的結論是：FIFO 的 Frame 從 3 個增加到 4 個，Page Fault 反而從 9 次變成 10 次。這個現象稱為 Belady's anomaly。Optimal 是理論上的最佳值，無法得知未來，只用來比較。

## 第 21 張　Stack Algorithm

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：n 個 frame 時記憶體中的 page 集合，永遠是 n + 1 個 frame 時的子集合。小的那組沒有 page fault 時，大的那組一定也沒有，所以不會有 Belady's anomaly。例子：LRU 保留最近用過的 n 個 page，一定包含在最近用過的 n + 1 個裡。FIFO 存取 5 之後，3 個 frame 是 1、2、5，4 個 frame 是 2、3、4、5，page 1 只在小的那組。

## 第 22 張　LRU 的兩種實作

講稿：逐列比較。Page 被參照時方面，Counter 為把目前的時間戳記寫進它的 counter，Stack 為把它移到 doubly linked list 的最上方。需要替換時方面，Counter 為線性搜尋 counter 最舊的 page，Stack 為直接移除最下方的 page。

## 第 23 張　LRU 的近似做法

講稿：逐項點開說明：Additional-reference-bits，每個 page 有 8 bit 的 history，每隔 100 ms 右移一位，把 reference bit 放進最高位。數值最小的被替換，例如 11000000 比 01110000 晚被用過。Second-chance，Page 排成一圈，指針指到 reference bit 為 1 的 page 就清為 0 並前進，遇到 0 才替換，又稱 clock algorithm。Enhanced Second-chance，用（reference bit, dirty bit）分成四類，優先替換（0, 0），再依序是（0, 1）、（1, 0）、（1, 1）。

## 第 24 張　Reference Bit

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Page 被參照時硬體把它設為 1，作業系統定期清為 0。很少系統提供實作真正 LRU 的硬體，多數只有這一個 bit，它只能告訴我們最近有沒有被用過。例子：圈上依序是 A（1）、B（0）、C（1）、D（1），指針在 A：A 清為 0 後前進，B 是 0，替換 B。

## 第 25 張　Counting Algorithms

講稿：逐列比較。替換方面，LFU 為被參照次數最少的 page，MFU 為被參照次數最多的 page。理由方面，LFU 為常用的 page 次數應該很大，MFU 為次數少的可能剛搬進來，還沒開始用。

## 第 26 張　Q2．哪一種演算法可能發生 Belady's anomaly？

講稿：先請大家舉手作答，再揭曉。答案是「FIFO」。FIFO 保留哪些 page 取決於進來的時間，frame 數不同時內容各走各的，不是 stack algorithm。LRU 與 optimal 都是 stack algorithm，frame 越多 page fault 不會越多。

## 第 27 張　Allocation of Frames 與 Thrashing（章節頁）

講稿：這一章依序介紹 Frame 的分配、Thrashing、Working Set 與 Page-Fault Frequency。

## 第 28 張　Minimum Frames

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：每個 process 至少要有的 frame 數，由指令集決定：一個指令執行時碰到的 page 必須同時在記憶體中，否則永遠無法完成。例子：IBM System/370 的 MOVE 指令本身、目的 operand、來源 operand 都可能跨越 page 邊界，最多涉及 6 個 page。

## 第 29 張　Frame 的分配方式

動畫：三種分配方式逐一說明並舉例。

講稿：逐列說明：Equal、Proportional、Priority。

## 第 30 張　Local 與 Global Allocation

講稿：逐列比較。替換對象方面，Local allocation 為只從自己的 frame 中選，Global allocation 為從所有的 frame 中選，可以拿走其他 process 的。特性方面，Local allocation 為每個 process 的 frame 數固定，Global allocation 為系統效能較好，較常用。

## 第 31 張　Thrashing

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Process 的 frame 不足以放下它正在使用的 page，造成非常頻繁的 paging，花在 paging 的時間比執行的時間還多。例子：Degree of multiprogramming 增加時 CPU utilization 先上升，超過某個點後急劇下降，下降的區域就是 thrashing。

## 第 32 張　Thrashing 的惡性循環

講稿：逐項點開說明：等待 Paging，Process 在 queue 中等 page fault 的 I/O。CPU 變閒，CPU utilization 變低。誤判，作業系統以為 CPU 太閒，提高 degree of multiprogramming。搶 Frame，新的 process 從舊的 process 拿走 frame。更多 Page Fault，Page fault 與 I/O 變多。更閒，CPU utilization 降得更低，回到第 2 步。

## 第 33 張　Working Set

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：最近 Δ 次存取中用到的 page 集合，重複的只算一次，用來估計 process 目前的 locality。Working-set size（WSS）是集合中的 page 數，也就是它現在大約需要的 frame 數。例子：Δ = 10，最近 10 次存取為 2, 6, 1, 5, 7, 7, 7, 7, 5, 1，working set 為 1、2、5、6、7，WSS = 5。

## 第 34 張　用 Working Set 防止 Thrashing

動畫：先看情況，再揭曉意義與作業系統的處理。

講稿：逐列說明：D 遠小於 m、D 大於 m。D 是所有 process 的 WSS 總和，m 是實體記憶體的 frame 數。三個 process 的 WSS 為 20、30、40 個 page 時 D = 90：m = 100 放得下，m = 80 要 suspend 一個 process。

## 第 35 張　兩種防止 Thrashing 的方法

講稿：逐列比較。做法方面，Working-set model 為計算每個 process 最近 Δ 次存取的 page，Page-fault frequency 為為 page fault rate 設上下限，超過上限給更多 frame，低於下限拿走 frame。成本方面，Working-set model 為每次存取都要記錄，成本高，Page-fault frequency 為只需要監控 page fault，較便宜。

## 第 36 張　Q3．三個 process 的 WSS 為 20、30、40 個 page，實體記憶體有 80 個 frame，應該怎麼做？

講稿：先請大家舉手作答，再揭曉。答案是「Suspend 一個 process」。D = 20 + 30 + 40 = 90，大於 m = 80，放不下每個 process 的 locality，會發生 thrashing。作業系統要 suspend 一個 process，把它的 frame 讓給其他 process。

## 第 37 張　重點整理

講稿：每一格對應一個重點，可以請大家對照回想前面的內容。

## 第 38 張　Virtual Memory Management（結尾）

講稿：下一份簡報是 File System Interface。
