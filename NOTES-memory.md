# Memory Management 講稿

每張投影片列出 note 欄各步驟的重點，再接講稿。對應課本為 Operating System Concepts 第 9 版第 8 章。

## 第 1 張　Memory Management

講稿：這份簡報的主題是程式如何載入、配置與轉換記憶體位址。

## 第 2 張　學習目標

講稿：三個目標依序對應後面的章節，最後的重點整理會再回到這三點。

## 第 3 張　Address Binding（章節頁）

講稿：這一章依序介紹三個 Binding 時間點、MMU 與 Logical Address、Loading 與 Linking。

## 第 4 張　Address Binding

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：把程式中的 symbolic address 轉成實際位址。Symbolic address 是用名字代表的位址，例如變數 data 或函式 print。例子：變數 data 在編譯後變成 0x1018，或載入到 0x2000 後變成 0x2018，取決於 binding 發生的時間。

## 第 5 張　三個 Binding 時間點

動畫：三個時間點逐列說明，同一個變數 data 的位址如何變化。

講稿：逐列說明：Compile time、Load time、Execution time。

## 第 6 張　MMU

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Memory-management unit，把 logical address 對應到 physical address 的硬體。最簡單的做法是 relocation register：user process 產生的每個位址，送到記憶體前都加上 relocation register 的值。例子：Relocation register 為 14000，CPU 產生 logical address 346，送到記憶體的 physical address 是 14346。

## 第 7 張　Logical 與 Physical Address

講稿：逐列比較。產生者方面，Logical address 為 CPU，又稱 virtual address，Physical address 為記憶體模組實際看到的位址。Compile time 與 load time binding：兩者相同。Execution time binding：兩者不同，user program 只看得到 logical address。

## 第 8 張　Dynamic Loading 與 Dynamic Linking

講稿：逐列比較。做法方面，Dynamic loading 為 Routine 被呼叫時才載入記憶體，Dynamic linking 為 Library 的 linking 延後到執行時，透過 stub 載入。記憶體中的 library 方面，Dynamic loading 為 routine 屬於程式自己時各自一份，以 dlopen() 載入 shared library 時仍可共用，Dynamic linking 為所有程式共用一份。需要 OS 支援方面，Dynamic loading 為不需要，程式透過 dlopen() 等 API 自己做，Dynamic linking 為需要，例如 Windows 的 DLL。

## 第 9 張　執行時才載入 Math Library

Note：
- 步驟 1：dlopen() 開啟 library 並準備使用。
- 步驟 2：dlsym() 查出 cos 的位址，再透過 function pointer 呼叫。

講稿：程式碼依高亮的順序說明，每一步的重點寫在右側的 note 欄。

## 第 10 張　Q1．Relocation register 為 14000、logical address 為 346，physical address 是多少？

講稿：先請大家舉手作答，再揭曉。答案是「14346」。MMU 把每個 logical address 加上 relocation register：14000 + 346 = 14346。User program 只會看到 346。

## 第 11 張　Swapping 與 Contiguous Allocation（章節頁）

講稿：這一章依序介紹 Swapping、First-fit、Best-fit 與 Worst-fit、Fragmentation。

## 第 12 張　Swapping

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：把 process 換出到 backing store，之後再搬回記憶體繼續執行，由 medium-term scheduler 使用。Backing store 是磁碟上存放換出內容的空間，常用獨立的 partition，也可以是檔案。例子：Roll out、roll in：把 priority 低的 process 換出去，讓 priority 高的 process 進來。

## 第 13 張　Swapping 的限制

Note：
- 步驟 2：另一個解法是 I/O 一律透過 OS buffer 進行。

講稿：逐項點開：搬回的位置，Compile time 與 load time binding 必須搬回原本的位址，execution time binding 可以換位置。Pending I/O，正在等 I/O 的 process 不能換出，I/O 完成時資料會寫進它原本的記憶體，那塊可能已分給別人。Swap 時間，主要是 transfer time，與換出的記憶體大小成正比。

## 第 14 張　兩種 Contiguous Allocation

講稿：逐列比較。做法方面，Fixed partition 為記憶體切成固定大小的 partition，每個 process 放一個，Variable-size partition 為 Process 到達時分配一個夠大的 hole，釋放後與相鄰的 hole 合併。Fragmentation 方面，Fixed partition 為 Internal，Variable-size partition 為 External。

## 第 15 張　從 Hole 中分配記憶體

講稿：逐項點開說明：First-fit，分配第一個夠大的 hole，找到就停，速度最快。Best-fit，分配夠大的 hole 中最小的一個，剩下的空間最小，必須搜尋整個 list。Worst-fit，分配最大的 hole，讓剩下的空間還能再用，也必須搜尋整個 list。

## 第 16 張　三種策略的配置結果

動畫：先給請求大小，讓聽眾自己配置，再逐列揭曉三種策略的結果。

講稿：逐列說明：212、417、112、426。Hole 由低位址到高位址為 100、500、200、300、600 KB，表中的數字單位都是 KB。只有 best-fit 能滿足所有請求。

## 第 17 張　兩種 Fragmentation

講稿：逐列比較。意義方面，External fragmentation 為空閒記憶體總量足夠，但不連續，Internal fragmentation 為分配出去卻沒有用到的記憶體。發生在方面，External fragmentation 為 Variable-size partition，Internal fragmentation 為 Fixed partition。

## 第 18 張　Compaction 只能用在 Execution Time Binding

講稿：這張的結論是：Compaction 只能用在 Execution Time Binding。把空閒記憶體搬到一起之後，process 的位址必須重新對應。

## 第 19 張　Paging（章節頁）

講稿：這一章依序介紹 Page 與 Frame、Address Translation、TLB 與 EMAT、Protection 與 Shared Pages。

## 第 20 張　Page 與 Frame

Note：
- 步驟 3：Process 的實體位址可以不連續，沒有 external fragmentation，internal fragmentation 只發生在最後一個 page。

講稿：逐項點開：Frame，實體記憶體切成固定大小的 block。Page，Logical address space 切成同樣大小的 block，n 個 page 的程式找 n 個空的 frame 載入。Page table，每個 process 一份，記錄每個 page 放在哪個 frame。

## 第 21 張　Paging 的位址轉換

動畫：terminal 輸入指令後停住，畫面換成硬體內部。每次點擊進入下一個結構，上方是收到的資料，下方是結果，結果再成為下一步收到的資料。

講稿：

- 開始：nm 列出 data 的位址是 0x4a40d0。程式使用的都是 logical address，這台機器的 page size 是 4 KB。
- 第 1 次點擊：load 讀取兩個位址，第一個是 data，第二個沒有對應到任何資料。轉換由 MMU 在每次存取時完成，OS 只負責準備 page table。
- 第 2 次點擊：4 KB 需要 12 bit 表示 offset，十六進位的一個數字是 4 bit，所以最後三個數字是 offset，前面是 page number。十六進位可以直接切開，不必計算。
- 第 3 次點擊：以 page number 為 index 找到 entry，先看 valid bit，再看是否允許這種存取，兩者都通過才使用 frame number。Valid bit 之後會有一張投影片說明。
- 第 4 次點擊：Frame number 換掉 page number，offset 照舊，這是 paging 位址轉換的結論。
- 第 5 次點擊：到 frame f 取出 offset 0x0d0 的 byte，內容是 A。
- 第 6 次點擊：第一次讀取完成，load 接著讀取 0x3a40d0，它的 offset 相同，page number 不同。
- 第 7 次點擊：Page 0x3a4 的 entry 是 invalid，轉換在這裡停止，沒有 physical address，硬體 trap 到 OS。
- 第 8 次點擊：OS 判斷這個位址不屬於 load，送出 SIGSEGV 終止它，shell 顯示 Segmentation fault。

數字來源：2026-12-14，Debian 13（Linux 6.12.63），uid 1000、x86-64 上實際執行的輸出。Page 0x4a4 為 present、0x3a4 不是 present，由同一個程式在讀取前查 /proc/self/pagemap 得到。pagemap 的 frame number 對沒有 CAP_SYS_ADMIN 的使用者一律顯示 0，所以投影片寫成 f，沒有填入數字。Access 的 rw- 來自 `readelf -lW load` 的 segment 權限。

load.c 以 `gcc -static -no-pie -w -o load load.c` 編譯，沒有 PIE，所以 data 的位址每次執行都相同：

```c
#include <stdio.h>
#include <stdlib.h>

char data[] = "A";

int main(int argc, char **argv) {
    for (int i = 1; i < argc; i++) {
        char *p = (char *)strtoul(argv[i], 0, 16);
        printf("load %p: ", p);
        fflush(stdout);
        char c = *p;
        printf("%c\n", c);
    }
}
```

被問到時：

- Page table 真的是一張表嗎？投影片畫成一張表。x86-64 通常用四層的 page table，前幾層沒有 entry 時就不會走到最後一層，page 0x3a4 正是沒有 entry 的情況。這份簡報的 Page Table Structure 一章會說明多層的做法。
- 每次都要查 page table 嗎？硬體先查 TLB，查不到才讀 page table。
- 寫入唯讀的 page 會怎樣？同樣是 trap，實際測試也得到 Segmentation fault。
- 課本與 Linux 的差異？課本在 memory 這一章把 invalid 視為不合法的位址。Linux 的 present bit 為 0 也可能表示 page 還沒有載入，由 OS 判斷，Virtual Memory 會說明。

## 第 22 張　計算 Physical Address

講稿：逐項點開：條件，Page size 1 KB，page 2 放在 frame 5，logical address 的 page number 為 2、offset 為 20。公式依序出現。

## 第 23 張　32 bit Logical 與 36 bit Physical Address

動畫：先列出計算式，再逐列揭曉結果。

講稿：逐列說明：Page offset、Page number、程式最大記憶體、實體記憶體、Frame number。

## 第 24 張　TLB

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Translation look-aside buffer，page table 的 cache，用 associative memory 實作，所有 entry 同時比對 page number。Page table 放在記憶體中時，每次存取要讀 2 次記憶體，TLB hit 時只要 1 次。例子：TLB 由所有 process 共用，context switch 後要 flush，或在 entry 加上 address-space identifier 區分 process。

## 第 25 張　Effective Memory-Access Time

動畫：先列出計算式，再逐列揭曉 EMAT。

講稿：逐列說明：70、98、不用 TLB。TLB 搜尋 20 ns、記憶體存取 100 ns。TLB miss 時多讀一次記憶體中的 page table。

## 第 26 張　Valid-Invalid Bit

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Page table 每個 entry 附帶的 protection bit。Valid 表示這個 page 在 process 的 logical address space 內，invalid 表示不在，存取時 trap。另外可以有 read、write、execute 權限。例子：Process 只用到 0 到 10468，page size 2 KB 時 page 0 到 5 為 valid。Page 5 涵蓋到 12287，其中 10469 以後雖然 valid，卻不是 process 真正使用的範圍。

## 第 27 張　Shared Page

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：多個 process 的 page table 把各自的 page 對應到同一個 frame，實體記憶體中只需要一份。共用的程式碼必須是 reentrant code，也就是執行過程中不會被修改。例子：三個 process 都執行同一個 text editor，三份 page table 都把 editor 的程式碼對應到 frame 3、4、6，各自的資料則放在不同的 frame。

## 第 28 張　Q2．TLB 搜尋 20 ns、記憶體存取 100 ns、hit ratio 80%，EMAT 是多少？

講稿：先請大家舉手作答，再揭曉。答案是「140 ns」。0.8 × (20 + 100) + 0.2 × (20 + 100 + 100) = 96 + 44 = 140 ns。

## 第 29 張　Page Table Structure（章節頁）

講稿：這一章依序介紹 Hierarchical Paging、Hashed Page Table、Inverted Page Table。

## 第 30 張　一份 Page Table 可能需要 4 MB 的連續記憶體

講稿：這張的結論是：一份 Page Table 可能需要 4 MB 的連續記憶體。4 GB 的 logical address space、page size 4 KB 時有 2²⁰ 個 entry，每個 4 B。

## 第 31 張　Two-level Paging

動畫：三個欄位由高位到低位逐一說明。

講稿：逐列說明：p1、p2、d。32 bit 位址。1024 個 entry × 4 B = 4 KB，每張表剛好放進一個 page，沒用到的區域不必建立 inner page table。一次存取要讀 3 次記憶體。

## 第 32 張　64 bit 位址的兩種切法

動畫：先列出兩種切法，再逐列揭曉表的大小與存取次數。

講稿：逐列說明：42 + 10 + 12、12 + 10 + 10 + 10 + 10 + 12。每個 entry 4 B。層數越多每張表越小，但一次存取要讀的次數越多，所以 64 bit 系統不適合只用 hierarchical paging。

## 第 33 張　Hashed Page Table

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：把 virtual page number 經過 hash function 放進 hash table，同一個 bucket 的 element 串成 linked list，每個 element 記錄 page number、frame number 與 next pointer。常用於大於 32 bit 的位址空間。例子：Hash function 為 p 除以 5 的餘數，page 14、59、54 都放在 bucket 4，查 page 54 時要依序比對 14、59 才找到。

## 第 34 張　Inverted Page Table

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：整個系統只有一份表，每個實體 frame 一個 entry，記錄（PID, page number）。查詢時用（PID, p）搜尋整張表，找到的 entry 位置 i 就是 frame number。例子：省下所有 process 的 page table 空間，代價是每次存取都要搜尋，而且一個 frame 只能記錄一組，難以共用 page。

## 第 35 張　三種結構的比較

動畫：三種結構逐一比較。

講稿：逐列說明：Hierarchical、Hashed、Inverted。

## 第 36 張　Segmentation（章節頁）

講稿：這一章依序介紹 Segment Table、Paging 與 Segmentation、Segmentation with Paging。

## 第 37 張　Segmentation

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：配合使用者對記憶體看法的管理方式。程式是一組 segment，每個 segment 是一個邏輯單位，logical address 寫成（segment number, offset）。例子：Main program、function、stack、symbol table、array 各是一個 segment。

## 第 38 張　Segmentation 的位址轉換

Note：
- 步驟 1：STBR 存放 segment table 的位址，STLR 存放 segment 的數量。
- 步驟 3：Segment 2 的 base 4300、limit 400：offset 53 得到 4353，offset 500 則 trap。

講稿：逐項點開：查表，用 segment number 查 segment table，得到這個 segment 的 base 與 limit。檢查，Offset 必須小於 limit，否則 trap，視為 addressing error。相加，Physical address = base + offset。

## 第 39 張　Paging 與 Segmentation

講稿：逐列比較。長度方面，Paging 為固定，Segmentation 為不固定。Fragmentation 方面，Paging 為 Internal，Segmentation 為 External。Table entry 方面，Paging 為 Page number 對應 frame number，Segmentation 為 Segment number 對應 base 與 limit。觀點方面，Paging 為實體記憶體，Segmentation 為使用者程式。

## 第 40 張　Segmentation with Paging

講稿：逐項點開說明：CPU，CPU 產生 logical address，交給 segmentation unit。Segmentation Unit，查 segment table，產生 linear address。Paging Unit，把 linear address 切成 page number 與 offset，查 page table。Physical Address，得到 main memory 的 physical address。兩個 unit 合起來就是 MMU。

## 第 41 張　轉換 Logical Address 0x448

動畫：轉換的四個步驟依序出現。

講稿：逐列說明：1、2、3、4。實體記憶體 512 B、page size 32 B、程式最多 8 個 segment，segment table 與 page table 的內容來自原講義的例題。

## 第 42 張　Q3．Segment 2 的 base 為 4300、limit 為 400，logical address（2, 500）會得到什麼？

講稿：先請大家舉手作答，再揭曉。答案是「Trap」。Offset 500 不小於 limit 400，超出 segment 的範圍，硬體 trap 到作業系統。Offset 53 才合法，得到 4300 + 53 = 4353。

## 第 43 張　重點整理

講稿：每一格對應一個重點，可以請大家對照回想前面的內容。

## 第 44 張　Memory Management（結尾）

講稿：下一份簡報是 Virtual Memory Management。
