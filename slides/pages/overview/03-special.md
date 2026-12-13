---
layout: section
number: 3
chapter: Ch 3 · Special-purpose Systems
---

# Special-purpose Systems

- **3.1** Real-time System
- **3.2** Multimedia System
- **3.3** Handheld 與 Embedded System

---
layout: definition
chapter: Ch 3 · Special-purpose Systems
term: Real-time System
kind: TERM
clicks: 1
---

有明確且固定的時間限制，必須保證在期限內回應。常用於專用的控制裝置，例如科學實驗、醫療影像、工業控制。

::example::

汽車的安全氣囊必須在碰撞後的固定時間內展開，晚了就沒有用。

---
layout: statement
chapter: Ch 3 · Special-purpose Systems
---

# Real-time 的意思是守住 Deadline，而不是速度快

---
layout: compare
chapter: Ch 3 · Special-purpose Systems
corner: 項目
left: Soft real-time
right: Hard real-time
reveal: true
clicks: 3
rows:
  - [錯過 deadline, 不希望發生，但不會立即造成嚴重後果, 造成根本性的失敗]
  - [做法, 重要的 real-time task 優先執行，並保持優先權直到完成, Secondary storage 很少或沒有，資料存在短期記憶體或 ROM]
  - [例子, 多媒體串流, 核電廠控制器]
---

# Soft 與 Hard Real-time

---
layout: focus
chapter: Ch 3 · Special-purpose Systems
clicks: 2
items:
  - label: 需求 1
    title: Timing Constraint
    text: 影片每秒要顯示 24 到 30 個 frame。
  - label: 需求 2
    title: On-demand 與 Live Streaming
    text: 媒體邊傳邊播放，不需要先完整儲存。
  - label: 需求 3
    title: Compression
    text: 多媒體的資料量與傳輸速率都很大，必須壓縮。
---

# Multimedia System 的需求

---
layout: focus
chapter: Ch 3 · Special-purpose Systems
clicks: 3
items:
  - label: 限制 1
    title: 記憶體有限
    text: 作業系統與程式都必須精簡。
  - label: 限制 2
    title: 處理器較慢
    text: 處理器較慢才能降低耗電與成本。
  - label: 限制 3
    title: 電池
    text: 作業系統要管理耗電，例如讓閒置的元件休眠。
  - label: 限制 4
    title: 螢幕較小
    text: 介面要針對小螢幕設計。
---

# Handheld 與 Embedded System 的限制

---
layout: quiz
chapter: Ch 3 · Special-purpose Systems
question: Q3．錯過 deadline 會造成根本性的失敗，屬於哪一種系統？
clicks: 1
answer: 1
options:
  - Soft real-time
  - Hard real-time
  - Time-sharing
  - Multimedia
---

Hard real-time 錯過 deadline 就是失敗，例如核電廠控制器。Soft real-time 只讓重要的 task 優先，錯過不會立即造成嚴重後果，例如多媒體串流。
