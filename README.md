# Operating System 簡報

作業系統課程的 Slidev 簡報，教材為 Operating System Concepts 第 9 版，所有簡報共用同一套版型與元件。

| Lecture | 簡報 | 章節 | 線上版 | 講稿 |
| --- | --- | --- | --- | --- |
| 5 | Process Scheduling | 第 6 章 | https://seanyeh77.github.io/os-slides/sched/ | [SCRIPT-sched.md](SCRIPT-sched.md) |
| 6 | Process Synchronization | 第 5 章 | https://seanyeh77.github.io/os-slides/sync/ | [SCRIPT-sync.md](SCRIPT-sync.md) |
| 7 | Deadlocks | 第 7 章 | https://seanyeh77.github.io/os-slides/deadlock/ | [SCRIPT-deadlock.md](SCRIPT-deadlock.md) |
| 10 | File System Interface | 第 11 章 | https://seanyeh77.github.io/os-slides/fs-interface/ | [SCRIPT-fs-interface.md](SCRIPT-fs-interface.md) |
| 11 | File System Implementation | 第 12 章 | https://seanyeh77.github.io/os-slides/fs-implementation/ | [SCRIPT-fs-implementation.md](SCRIPT-fs-implementation.md) |
| 12 | Mass Storage System | 第 10 章 | https://seanyeh77.github.io/os-slides/mass-storage/ | [SCRIPT-mass-storage.md](SCRIPT-mass-storage.md) |
| 13 | I/O Systems | 第 13 章 | https://seanyeh77.github.io/os-slides/io-systems/ | [SCRIPT-io-systems.md](SCRIPT-io-systems.md) |

- 入口頁：https://seanyeh77.github.io/os-slides/
- 講稿逐張列出 NOTE 欄的筆記與講者要說的內容，投影片本身不含講者備註。

## 開發

```bash
cd slides
npm install
npx slidev fs-interface.md --open   # 預覽單一份簡報，按 p 開講者模式
npm run build                       # 所有簡報與入口頁輸出到 slides/dist
```

| 檔案 | 內容 |
| --- | --- |
| `slides/<deck>.md` | 每份簡報的設定與封面，依序引入 `slides/pages/<deck>/` |
| `slides/site/` | 入口頁 `index.html` 與首頁索引用的 `slides.json`，build 時複製到 `dist/` 根目錄 |
| `slides/layouts/` | Textbook 版型：cover、textbook、section、quiz、compare、focus、figure、reference、bento、end |
| `slides/components/` | `Note`、`Tile`、`RevealTable`、分步圖 `Dg` 與外框 `Stepper`、Lecture 5 到 7 用的 `Gantt`、`DgStates`、`DgLanes`、`DgPrec`、`DgRag`、`TerminalTyping`，以及播放動畫的 `MotionCanvas` |
| `slides/styles/` | 版型樣式與 ui-design-system 的 teaching preset |
| `motion/` | Motion Canvas 動畫，見 [motion/README.md](motion/README.md) |

新增一份簡報：加上 `slides/<deck>.md` 與 `slides/pages/<deck>/`，再把它列進 `slides/site/slides.json` 與 `slides/site/index.html`。

## 部署

push 到 `main` 後，GitHub Actions 依 `slides/site/slides.json` 建置每份簡報，發佈到 GitHub Pages。
