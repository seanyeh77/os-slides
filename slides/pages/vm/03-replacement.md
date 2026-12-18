---
layout: section
number: 3
chapter: Ch 3 · Page Replacement
---

# Page Replacement

- **3.1** Replacement 的步驟
- **3.2** FIFO、Optimal 與 LRU
- **3.3** LRU 的近似做法

---
layout: focus
chapter: Ch 3 · Page Replacement
clicks: 3
items:
  - label: 步驟 1
    title: 找到 Page
    text: 找到需要的 page 在磁碟上的位置。
  - label: 步驟 2
    title: 選出 Victim
    text: 沒有空的 frame 時，用 replacement 演算法選一個 victim frame，dirty bit 為 1 就先寫回磁碟。
  - label: 步驟 3
    title: 讀入
    text: 把需要的 page 讀進空出來的 frame，更新 page table 與 frame table。
  - label: 步驟 4
    title: 重新執行
    text: 重新執行引發 page fault 的指令。
---

# Page Replacement 的步驟

---
layout: definition
chapter: Ch 3 · Page Replacement
term: Dirty Bit
kind: TERM
clicks: 1
---

又稱 modify bit，page 被寫入時硬體把它設為 1。只有被修改過的 victim 才需要寫回磁碟，沒修改過的直接覆蓋，少一次 I/O。

::example::

程式碼的 page 從不被寫入，dirty bit 永遠是 0，替換時不必寫回。

---
layout: focus
chapter: Ch 3 · Page Replacement
clicks: 2
items:
  - label: 演算法 1
    title: FIFO
    text: 替換最早進來的 page。4 個 frame 時存取 5，最早進來的 1 被替換。
  - label: 演算法 2
    title: Optimal
    text: 替換未來最久不會用到的 page。存取 5 時，1、2、3、4 下次被用到的位置依序是第 8、9、10、11 個，替換 4。
  - label: 演算法 3
    title: LRU
    text: 替換過去最久沒用到的 page。存取 5 時，3 是最久以前用過的，替換 3。
---

# 三種 Replacement 演算法

---
layout: reference
chapter: Ch 3 · Page Replacement
clicks: 2
---

# 不同 Frame 數的 Page Fault 次數

<RevealTable
  :groups="[1, 2]"
  :head="['演算法', '1 frame（次）', '2 frames（次）', '3 frames（次）', '4 frames（次）', '5 frames（次）']"
  :rows="[
    ['FIFO', '12', '12', '9', '10', '5'],
    ['Optimal', '12', '9', '7', '6', '5'],
    ['LRU', '12', '12', '10', '8', '5'],
  ]"
  :num="[1, 2, 3, 4, 5]"
/>

Reference string 為 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5，共 12 次存取。

---
layout: statement
chapter: Ch 3 · Page Replacement
---

# FIFO：Frame 變多，Page Fault 反而變多

Frame 從 3 個增加到 4 個，page fault 從 9 次變成 10 次。這個現象稱為 Belady's anomaly。Optimal 是理論上的最佳值，無法得知未來，只用來比較。

---
layout: definition
chapter: Ch 3 · Page Replacement
term: Stack Algorithm
kind: TERM
clicks: 1
---

n 個 frame 時記憶體中的 page 集合，永遠是 n + 1 個 frame 時的子集合。小的那組沒有 page fault 時，大的那組一定也沒有，所以不會有 Belady's anomaly。

::example::

LRU 保留最近用過的 n 個 page，一定包含在最近用過的 n + 1 個裡。FIFO 存取 5 之後，3 個 frame 是 1、2、5，4 個 frame 是 2、3、4、5，page 1 只在小的那組。

---
layout: compare
chapter: Ch 3 · Page Replacement
corner: 項目
left: Counter
right: Stack
reveal: true
clicks: 2
rows:
  - [Page 被參照時, 把目前的時間戳記寫進它的 counter, 把它移到 doubly linked list 的最上方]
  - [需要替換時, 線性搜尋 counter 最舊的 page, 直接移除最下方的 page]
---

# LRU 的兩種實作

---
layout: focus
chapter: Ch 3 · Page Replacement
clicks: 2
items:
  - label: 近似 1
    title: Additional-reference-bits
    text: 每個 page 有 8 bit 的 history，每隔 100 ms 右移一位，把 reference bit 放進最高位。數值最小的被替換，例如 11000000 比 01110000 晚被用過。
  - label: 近似 2
    title: Second-chance
    text: Page 排成一圈，指針指到 reference bit 為 1 的 page 就清為 0 並前進，遇到 0 才替換，又稱 clock algorithm。
  - label: 近似 3
    title: Enhanced Second-chance
    text: 用（reference bit, dirty bit）分成四類，優先替換（0, 0），再依序是（0, 1）、（1, 0）、（1, 1）。
---

# LRU 的近似做法

---
layout: definition
chapter: Ch 3 · Page Replacement
term: Reference Bit
kind: TERM
clicks: 1
---

Page 被參照時硬體把它設為 1，作業系統定期清為 0。很少系統提供實作真正 LRU 的硬體，多數只有這一個 bit，它只能告訴我們最近有沒有被用過。

::example::

圈上依序是 A（1）、B（0）、C（1）、D（1），指針在 A：A 清為 0 後前進，B 是 0，替換 B。

---
layout: compare
chapter: Ch 3 · Page Replacement
corner: 項目
left: LFU
right: MFU
reveal: true
clicks: 2
rows:
  - [替換, 被參照次數最少的 page, 被參照次數最多的 page]
  - [理由, 常用的 page 次數應該很大, 次數少的可能剛搬進來，還沒開始用]
---

# Counting Algorithms

---
layout: quiz
chapter: Ch 3 · Page Replacement
question: Q2．哪一種演算法可能發生 Belady's anomaly？
clicks: 1
answer: 0
options:
  - FIFO
  - LRU
  - Optimal
  - 以上皆不會
---

FIFO 保留哪些 page 取決於進來的時間，frame 數不同時內容各走各的，不是 stack algorithm。LRU 與 optimal 都是 stack algorithm，frame 越多 page fault 不會越多。
