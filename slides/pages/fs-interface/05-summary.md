---
layout: bento
chapter: Summary
---

# 重點整理

<Tile variant="hero" label="File" value="邏輯儲存單位">OS 把磁碟的 sector 與 track 包裝成有名字、可讀寫的檔案</Tile>
<Tile label="Open-file table" value="兩層">File pointer 在 per-process，open count 與 disk location 在 system-wide</Tile>
<Tile label="Access method" value="三種">Sequential、direct、index</Tile>
<Tile label="Directory" value="Tree 到 Graph">Link 讓檔案有多個路徑，cycle 讓 reference count 失效</Tile>
<Tile label="Protection" value="RWX" mono>Owner、group、others 各 3 個 bit，例如 664</Tile>
<Tile variant="accent" label="Consistency" value="何時看見寫入">UNIX semantics 立即看見，session semantics 在關閉檔案後</Tile>
<Tile label="Mount" value="Mount point">新的 file system 接在既有 tree 的一個 directory</Tile>
<Tile label="Remote" value="Stateless">每個 request 獨立，server 重新啟動即可繼續</Tile>

---
layout: end
chapter: End
next: File System Implementation
nextNumber: 11
---

# File System Interface

- `open-file table`
- `access method`
- `acyclic graph`
- `mount point`
- `chmod 664`
