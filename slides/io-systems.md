---
theme: none
title: I/O Systems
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
subtitle: OS 控制各種 I/O 裝置的方法
---

# I/O Systems

---
layout: objectives
chapter: Objectives
---

# 學習目標

1. 說明 port、bus、controller，以及 port-mapped 與 memory-mapped I/O 的差異
2. 比較 polling、interrupt、DMA，並說明 interrupt 與 DMA 的處理步驟
3. 說明 kernel I/O subsystem 提供的服務與 application I/O interface

---
src: ./pages/io-systems/01-hardware.md
---

---
src: ./pages/io-systems/02-methods.md
---

---
src: ./pages/io-systems/03-kernel.md
---

---
src: ./pages/io-systems/04-interface.md
---

---
src: ./pages/io-systems/05-summary.md
---
