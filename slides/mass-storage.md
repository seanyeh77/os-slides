---
theme: none
title: Mass Storage System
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
subtitle: 磁碟的結構、排程、管理與 RAID
---

# Mass Storage System

---
layout: objectives
chapter: Objectives
---

# 學習目標

1. 說明 logical block 的對應方式與 disk access time 的組成
2. 以 FCFS、SSTF、SCAN、C-SCAN、C-LOOK 排程並計算磁頭移動量
3. 說明 disk formatting、bad block、swap space，以及 RAID 各等級的取捨

---
src: ./pages/mass-storage/01-structure.md
---

---
src: ./pages/mass-storage/02-scheduling.md
---

---
src: ./pages/mass-storage/03-management.md
---

---
src: ./pages/mass-storage/04-raid.md
---

---
src: ./pages/mass-storage/05-summary.md
---
