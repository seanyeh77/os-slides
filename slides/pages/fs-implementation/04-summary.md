---
layout: bento
chapter: Summary
---

# 重點整理

<Tile variant="hero" label="Layered file system" value="六層">從 application programs 到 device，檔名一路轉成磁碟命令</Tile>
<Tile label="On-disk" value="FCB">每個檔案一個，UFS 稱為 inode</Tile>
<Tile label="In-memory" value="Open-file table">System-wide 存 FCB 複本，per-process 存 file descriptor</Tile>
<Tile label="Contiguous" value="起點與長度">存取快，但有 external fragmentation</Tile>
<Tile label="Linked 與 FAT" value="指標串接">FAT 把指標集中，random access 變快</Tile>
<Tile variant="accent" label="Indexed" value="Inode">12 個 direct 加三種 indirect，約 4 TB</Tile>
<Tile label="Free space" value="Bit vector">1 TB、4 KB block 需要 32 MB</Tile>
<Tile label="VFS" value="同一組介面">新增 file system 不必修改系統呼叫</Tile>

---
layout: end
chapter: End
next: Mass Storage System
nextNumber: 12
---

# File System Implementation

- `layered file system`
- `FCB`
- `FAT`
- `inode`
- `bit vector`
