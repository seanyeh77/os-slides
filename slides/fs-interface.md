---
theme: none
title: File System Interface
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
subtitle: OS 在儲存裝置之上提供的邏輯儲存單位
---

# File System Interface

---
layout: objectives
chapter: Objectives
---

# 學習目標

1. 說明 file 的屬性、操作，以及 per-process 與 system-wide open-file table 的分工
2. 比較 sequential、direct、index 三種 access method 與五種 directory 結構
3. 說明 mount、access-control list 與 consistency semantics 的作用

---
src: ./pages/fs-interface/01-concept.md
---

---
src: ./pages/fs-interface/02-access.md
---

---
src: ./pages/fs-interface/03-directory.md
---

---
src: ./pages/fs-interface/04-sharing.md
---

---
src: ./pages/fs-interface/05-summary.md
---
