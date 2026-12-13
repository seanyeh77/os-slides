---
theme: none
title: File System Implementation
titleTemplate: '%s'
colorSchema: light
canvasWidth: 1920
aspectRatio: 16/9
lineNumbers: false
transition: view-transition
routerMode: hash
drawings:
  enabled: false
layout: cover
subtitle: 檔案與 directory 在磁碟上的存放方式
---

# File System Implementation

---
layout: objectives
chapter: Objectives
---

# 學習目標

1. 說明 layered file system，以及 open 與 read 用到的 on-disk 與 in-memory 結構
2. 比較 contiguous、linked、indexed 三種 allocation，並計算 inode 可表示的檔案大小
3. 比較 bit vector、linked list、grouping、counting 四種 free-space 管理方法

---
src: ./pages/fs-implementation/01-structure.md
---

---
src: ./pages/fs-implementation/02-allocation.md
---

---
src: ./pages/fs-implementation/03-free.md
---

---
src: ./pages/fs-implementation/04-summary.md
---
