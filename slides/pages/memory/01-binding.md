---
layout: section
number: 1
chapter: Ch 1 · Address Binding
---

# Address Binding

- **1.1** 三個 Binding 時間點
- **1.2** MMU 與 Logical Address
- **1.3** Loading 與 Linking

---
layout: definition
chapter: Ch 1 · Address Binding
term: Address Binding
kind: TERM
clicks: 1
---

把程式中的 symbolic address 轉成實際位址。Symbolic address 是用名字代表的位址，例如變數 data 或函式 print。

::example::

變數 data 在編譯後變成 0x1018，或載入到 0x2000 後變成 0x2018，取決於 binding 發生的時間。

---
layout: reference
chapter: Ch 1 · Address Binding
clicks: 3
---

# 三個 Binding 時間點

<RevealTable
  :head="['時間點', '編譯產生', 'data 在記憶體中的位址', '起始位置改變時']"
  :rows="[
    ['Compile time', 'Absolute code，以 .BASE 0x1000 編譯', '0x1018', '重新編譯'],
    ['Load time', 'Relocatable code，寫成起始位址加 0x18', '載入到 0x2000 後為 0x2018', '重新載入'],
    ['Execution time', 'Logical address 0x18', '每次存取時由 MMU 轉換', '程式不必修改，OS 更新 relocation register'],
  ]"
/>

---
layout: definition
chapter: Ch 1 · Address Binding
term: MMU
kind: TERM
clicks: 1
---

Memory-management unit，把 logical address 對應到 physical address 的硬體。最簡單的做法是 relocation register：user process 產生的每個位址，送到記憶體前都加上 relocation register 的值。

::example::

Relocation register 為 14000，CPU 產生 logical address 346，送到記憶體的 physical address 是 14346。

---
layout: compare
chapter: Ch 1 · Address Binding
corner: 項目
left: Logical address
right: Physical address
reveal: true
clicks: 3
rows:
  - [產生者, CPU，又稱 virtual address, 記憶體模組實際看到的位址]
  - [Compile time 與 load time binding, Logical 與 physical address 相同]
  - [Execution time binding, 兩者不同，user program 只看得到 logical address]
---

# Logical 與 Physical Address

---
layout: compare
chapter: Ch 1 · Address Binding
corner: 項目
left: Dynamic loading
right: Dynamic linking
reveal: true
clicks: 3
rows:
  - [做法, Routine 被呼叫時才載入記憶體, Library 的 linking 延後到執行時，透過 stub 載入]
  - [記憶體中的 library, Routine 屬於程式自己時各自一份，以 dlopen() 載入 shared library 時仍可共用, 所有程式共用一份]
  - [需要 OS 支援, 不需要，程式透過 dlopen() 等 API 自己做, 需要，例如 Windows 的 DLL]
---

# Dynamic Loading 與 Dynamic Linking

---
layout: textbook
chapter: Ch 1 · Address Binding
clicks: 2
---

# 執行時才載入 Math Library

```c {all|2|3-4}
double (*cosine)(double);
void *handle = dlopen("libm.so.6", RTLD_LAZY);
cosine = dlsym(handle, "cos");
printf("%f\n", (*cosine)(2.0));      /* -0.416147 */
```

::note::

<Note :notes="['', 'dlopen() 開啟 library 並準備使用。', 'dlsym() 查出 cos 的位址，再透過 function pointer 呼叫。']" />

---
layout: quiz
chapter: Ch 1 · Address Binding
question: Q1．Relocation register 為 14000，logical address 346 會對應到哪裡？
clicks: 1
answer: 2
options:
  - '346'
  - '13654'
  - '14346'
  - '14000'
---

MMU 把每個 logical address 加上 relocation register：14000 + 346 = 14346。User program 只會看到 346。
