# Historical Perspective 講稿

每張投影片列出 note 欄各步驟的重點，再接講稿。對應課本為 Operating System Concepts 第 9 版第 1 章。

## 第 1 張　Historical Perspective

講稿：這份簡報的主題是作業系統的演進與電腦系統的分類。

## 第 2 張　學習目標

講稿：三個目標依序對應後面的章節，最後的重點整理會再回到這三點。

## 第 3 張　Mainframe Systems（章節頁）

講稿：這一章依序介紹 Batch System、Multi-programming System、Time-sharing System。

## 第 4 張　Mainframe

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：最早期的電腦，I/O 裝置非常慢，例如讀卡機、印表機、磁帶機。作業系統依序演進為 batch、multi-programming、time-sharing，每一階段都在解決上一階段的問題。例子：Mainframe 到今天仍用於需要高可靠度與安全性的領域，例如銀行與醫院的大量資料處理。

## 第 5 張　Job

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：使用者交給電腦執行的一個工作。Batch 時代的 job 由程式、資料與 control card 組成。例子：一疊打孔卡：前幾張是程式，接著是資料，control card 告訴系統要如何執行。

## 第 6 張　Batch System 的處理流程

講稿：逐項點開說明：送出 Job，使用者送出 job，包含 program、data 與 control card。排在一起，操作員把需求相似的 job 排在一起，一批一批送進電腦。交接控制權，作業系統只在一個 job 結束後，把控制權交給下一個 job，不需要做任何決策。

## 第 7 張　Batch System 的缺點

動畫：三個缺點各自獨立，逐列講原因。

講稿：逐列說明：一次只執行一個 job、使用者無法與 job 互動、CPU 經常閒置。

## 第 8 張　Multi-programming

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：同時把多個 job 放在 main memory 中。執行中的 job 等待 I/O 時，CPU 切換去執行另一個 job，讓 I/O 與計算重疊。例子：Job A 讀檔時，CPU 改執行 job B，CPU 與 I/O 裝置的使用率都提高。

## 第 9 張　Batch 與 Multi-programming 的 CPU 使用

講稿：步驟 1，Batch：job A 等 I/O 的 2 個單位 CPU 閒置，job B 要等 A 全部做完才能開始，共 10 個單位。步驟 2，Multi-programming：A 等 I/O 時 CPU 改執行 B，只剩 1 個單位閒置，共 7 個單位。結論：示意圖。Multi-programming 讓 job B 使用 job A 等待 I/O 的時間，兩個 job 提早 3 個單位做完。

## 第 10 張　Multi-programming 需要的作業系統功能

講稿：逐項點開說明：Memory Management，多個 job 同時在記憶體中，作業系統要決定每個 job 放在哪裡。CPU Scheduling，有多個 job 可以執行時，作業系統要選出下一個使用 CPU 的 job。I/O System，提供 I/O routine 並分配裝置，I/O 進行時不需要 CPU 介入。

## 第 11 張　Spooling

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：Simultaneous Peripheral Operation On-Line。I/O 不需要 CPU 介入，資料先暫存在磁碟，I/O 完成時才通知 CPU。例子：印表機很慢，要列印的資料先寫到磁碟，印表機依序取出列印，CPU 不必等待。

## 第 12 張　Time-sharing

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：又稱 multi-tasking。CPU 在多個 job 之間非常頻繁地切換，使用者可以直接與執行中的程式互動，多位使用者也能同時共用一台電腦。例子：使用者輸入指令後在 1 秒內看到結果，這段時間稱為 response time。

## 第 13 張　Time-sharing 切換 Job 的時機

動畫：前兩個時機和 multi-programming 相同，第三列是 time-sharing 新增的，逐列出現才凸顯它。

講稿：逐列說明：Job 執行結束、Job 等待 I/O、Job 已執行一小段時間。

## 第 14 張　Time-sharing 需要的作業系統功能

講稿：逐項點開說明：Virtual Memory，讓 job 在記憶體與磁碟之間 swap in 與 swap out，維持合理的 response time。File System 與 Disk Management，管理多位使用者的檔案與磁碟空間。Synchronization 與 Deadlock，多個程式並行執行，需要協調共用的資料與資源。

## 第 15 張　三個階段的比較

動畫：逐項比較三個階段，每列講完一個面向再看下一個。

講稿：逐列說明：System model、目的、作業系統功能。

## 第 16 張　Q1．Multi-programming 主要的目的是什麼？

講稿：先請大家舉手作答，再揭曉。答案是「提高 CPU 與 I/O 裝置的使用率」。Multi-programming 讓 I/O 與計算重疊，目的是 resource utilization。縮短 response time、讓多位使用者互動是 time-sharing 的目的，兩者容易對調。

## 第 17 張　Computer-System Architecture（章節頁）

講稿：這一章依序介紹 Desktop System、Parallel System、Distributed 與 Clustered System。

## 第 18 張　Desktop System

講稿：給單一使用者使用的 personal computer，重視使用便利性與反應速度，因此有 GUI。早期 PC 的作業系統缺少檔案與系統保護，容易受 worm 與 virus 攻擊。例子：Windows、macOS、Linux。

## 第 19 張　Parallel System

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：又稱 multiprocessor 或 tightly coupled system，有一顆以上的 CPU 或 core，通常透過 shared memory 溝通。目的是提高 throughput、比多台電腦省成本，以及提高 reliability。例子：一台伺服器插兩顆各 32 core 的 CPU，共用同一組記憶體。

## 第 20 張　Tightly Coupled 與 Loosely Coupled

講稿：逐項點開：Tightly coupled，多顆處理器共用同一塊記憶體與 bus，彼此溝通很快，例如 parallel system。Loosely coupled，每顆處理器有自己的記憶體，透過網路或 I/O bus 傳遞訊息，例如 distributed system。

## 第 21 張　兩種 Multiprocessor

講稿：逐列比較。分工方面，Symmetric（SMP）為每顆處理器執行同一份作業系統，地位相同，Asymmetric 為每顆處理器負責特定工作，一顆 master 管理多顆 slave。使用範圍方面，Symmetric（SMP）為最常見的多處理器架構，Asymmetric 為較常見於非常大型的系統。代價方面，Symmetric（SMP）為需要大量 synchronization 保護共用資料，Asymmetric 為 Master 可能成為瓶頸。

## 第 22 張　Multi-core Processor

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：同一顆晶片（die）上有多個 core。晶片內的溝通比晶片之間快，一顆多核心晶片的耗電量也遠低於多顆單核心晶片。例子：Blade server 的機箱插著多張處理器板，每張 blade 各自開機、執行自己的作業系統。

## 第 23 張　UMA 與 NUMA

講稿：步驟 1，UMA：所有 CPU 透過同一條 system bus 共用一塊記憶體，最常見於 SMP。步驟 2，NUMA：每個 SMP node 有自己的 local memory，存取另一個 node 的記憶體要經過 interconnect。結論：UMA 存取任何記憶體的時間都相同，NUMA 存取別的 node 的記憶體要經過連結，比較慢。

## 第 24 張　Distributed System

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：又稱 loosely coupled system。每顆處理器有自己的 local memory，透過 I/O bus 或網路溝通，容易擴充到非常多的 node。目的是 resource sharing、load sharing 與 reliability。例子：Internet 上的服務由許多各自獨立的電腦一起提供。

## 第 25 張　Distributed System 的兩種架構

講稿：逐列比較。做法方面，Client-server 為由 server 提供服務給多個 client，Peer-to-peer 為每台機器角色相同，去中心化。優缺點方面，Client-server 為容易管理資源，但 server 是瓶頸與單一故障點，Peer-to-peer 為沒有單一故障點。例子方面，Client-server 為 FTP、Web，Peer-to-peer 為 BitTorrent。

## 第 26 張　Clustered System

講稿：逐列比較。連接：共用 storage，透過 LAN 或 InfiniBand 等高速 interconnect 連接。做法方面，Asymmetric clustering 為一台 server 執行應用程式，其他 server 待命，Symmetric clustering 為兩台以上的 host 都執行應用程式。故障時方面，Asymmetric clustering 為待命的 server 接手，Symmetric clustering 為互相監控，由其他 host 接手。

## 第 27 張　由 Tightly 到 Loosely Coupled

動畫：由上到下耦合程度遞減，逐列出現讓聽眾跟著從 tightly 走到 loosely。

講稿：逐列說明：Single core、Multi-core、Multiprocessor、Cluster、Distributed。

## 第 28 張　Q2．每顆處理器有自己的記憶體、透過網路傳訊息，屬於哪一種系統？

講稿：先請大家舉手作答，再揭曉。答案是「Distributed system」。Distributed system 是 loosely coupled：每個 node 有自己的記憶體，透過網路或 I/O bus 溝通。SMP、multi-core 與 UMA 都共用記憶體，屬於 tightly coupled。

## 第 29 張　Special-purpose Systems（章節頁）

講稿：這一章依序介紹 Real-time System、Multimedia System、Handheld 與 Embedded System。

## 第 30 張　Real-time System

動畫：先講定義，點擊後出現例子，讓聽眾先試著自己想例子。

講稿：有明確且固定的時間限制，必須保證在期限內回應。常用於專用的控制裝置，例如科學實驗、醫療影像、工業控制。例子：汽車的安全氣囊必須在碰撞後的固定時間內展開，晚了就沒有用。

## 第 31 張　Real-time 的意思是守住 Deadline，而不是速度快

講稿：這張的結論是：Real-time 的意思是守住 Deadline，而不是速度快。

## 第 32 張　Soft 與 Hard Real-time

講稿：逐列比較。錯過 deadline 方面，Soft real-time 為不希望發生，但不會立即造成嚴重後果，Hard real-time 為造成根本性的失敗。做法方面，Soft real-time 為重要的 real-time task 優先執行，並保持優先權直到完成，Hard real-time 為 Secondary storage 很少或沒有，資料存在短期記憶體或 ROM。例子方面，Soft real-time 為多媒體串流，Hard real-time 為核電廠控制器。

## 第 33 張　Multimedia System 的需求

講稿：逐項點開說明：Timing Constraint，影片每秒要顯示 24 到 30 個 frame。On-demand 與 Live Streaming，媒體邊傳邊播放，不需要先完整儲存。Compression，多媒體的資料量與傳輸速率都很大，必須壓縮。

## 第 34 張　Handheld 與 Embedded System 的限制

講稿：逐項點開說明：記憶體有限，作業系統與程式都必須精簡。處理器較慢，處理器較慢才能降低耗電與成本。電池，作業系統要管理耗電，例如讓閒置的元件休眠。螢幕較小，介面要針對小螢幕設計。

## 第 35 張　Q3．錯過 deadline 會造成根本性的失敗，屬於哪一種系統？

講稿：先請大家舉手作答，再揭曉。答案是「Hard real-time」。Hard real-time 錯過 deadline 就是失敗，例如核電廠控制器。Soft real-time 只讓重要的 task 優先，錯過不會立即造成嚴重後果，例如多媒體串流。

## 第 36 張　重點整理

講稿：每一格對應一個重點，可以請大家對照回想前面的內容。

## 第 37 張　Historical Perspective（結尾）

講稿：下一份簡報是 Introduction。
