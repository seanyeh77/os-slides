# Operating System 簡報

作業系統課程的 Slidev 簡報，教材為 Operating System Concepts 第 9 版，所有簡報共用同一套版型與元件。

| Lecture | 簡報 | 章節 | 線上版 | 講稿 |
| --- | --- | --- | --- | --- |
| 0 | Historical Perspective | 第 1 章 | https://seanyeh77.github.io/os-slides/overview/ | [NOTES-overview.md](NOTES-overview.md) |
| 1 | Introduction | 第 1 章 | https://seanyeh77.github.io/os-slides/intro/ | [NOTES-intro.md](NOTES-intro.md) |
| 2 | OS Structure | 第 2 章 | https://seanyeh77.github.io/os-slides/structure/ | [NOTES-structure.md](NOTES-structure.md) |
| 3 | Process Concept | 第 3 章 | https://seanyeh77.github.io/os-slides/process/ | [NOTES-process.md](NOTES-process.md) |
| 4 | Multithreaded Programming | 第 4 章 | https://seanyeh77.github.io/os-slides/threads/ | [NOTES-threads.md](NOTES-threads.md) |
| 5 | Process Scheduling | 第 6 章 | https://seanyeh77.github.io/os-slides/sched/ | [NOTES-sched.md](NOTES-sched.md) |
| 6 | Process Synchronization | 第 5 章 | https://seanyeh77.github.io/os-slides/sync/ | [NOTES-sync.md](NOTES-sync.md) |
| 7 | Deadlocks | 第 7 章 | https://seanyeh77.github.io/os-slides/deadlock/ | [NOTES-deadlock.md](NOTES-deadlock.md) |
| 8 | Memory Management | 第 8 章 | https://seanyeh77.github.io/os-slides/memory/ | [NOTES-memory.md](NOTES-memory.md) |
| 9 | Virtual Memory Management | 第 9 章 | https://seanyeh77.github.io/os-slides/vm/ | [NOTES-vm.md](NOTES-vm.md) |
| 10 | File System Interface | 第 11 章 | https://seanyeh77.github.io/os-slides/fs-interface/ | [NOTES-fs-interface.md](NOTES-fs-interface.md) |
| 11 | File System Implementation | 第 12 章 | https://seanyeh77.github.io/os-slides/fs-implementation/ | [NOTES-fs-implementation.md](NOTES-fs-implementation.md) |
| 12 | Mass Storage System | 第 10 章 | https://seanyeh77.github.io/os-slides/mass-storage/ | [NOTES-mass-storage.md](NOTES-mass-storage.md) |
| 13 | I/O Systems | 第 13 章 | https://seanyeh77.github.io/os-slides/io-systems/ | [NOTES-io-systems.md](NOTES-io-systems.md) |

- 入口頁：https://seanyeh77.github.io/os-slides/
- 每份簡報都能按 `/`（或點下方導覽列的放大鏡）搜尋全部簡報的標題、章節與內文，選一筆就跳到那一頁；別份簡報的結果會開啟那份簡報。索引由 `scripts/slide-index.mjs` 在 build 與 `slidev` 預覽時從原始檔產生（`vite.config.ts`），不必手動維護。定義頁與小測驗以名詞或題目為頁標題，按 `g` 跳頁時也找得到。
- 講稿（NOTES 檔）逐張列出 NOTE 欄的筆記與講者要說的內容，投影片本身不含講者備註。
- 事實清單（FACTS 檔）列出過程頁必須有的步驟、檢查與失敗，由沒看過投影片的人只依標題寫。`check-all.sh` 先用它比對投影片與講稿。`must: false` 且 reason 為 `open, see audit` 的項目還沒有決定。
- 大綱（OUTLINE 檔）逐張寫出這一頁要不要動畫：要動畫的寫做法，不動畫的寫依內容判斷的理由。新增或修改投影片時先改這份表，checker 會拿它和建置出來的簡報逐張對照。
- 同一件事的兩種表示（圖與對應的程式、演算法的動畫與程式、Gantt chart 與由它算出的表）放在同一頁並排，同一次點擊標示兩邊的同一步。寫大綱時逐列做遮蓋測試：只看這一頁，用到的名稱、代號、數字是否都有定義；要翻上一頁才看得懂，就合併兩頁。

## 開發

```bash
cd slides
npm install
npx slidev fs-interface.md --open   # 預覽單一份簡報，按 p 開講者模式
npm run build                       # 所有簡報與入口頁輸出到 slides/dist
scripts/check-all.sh                # 只檢查和 origin/main 不同的簡報，改到共用檔時加一份小樣本
scripts/check-all.sh vm memory      # 檢查指定的簡報
scripts/check-all.sh --all          # 檢查每份簡報，CI 執行的就是這個
```

| 檔案 | 內容 |
| --- | --- |
| `slides/<deck>.md` | 每份簡報的設定與封面，依序引入 `slides/pages/<deck>/` |
| `slides/site/` | 入口頁 `index.html` 與首頁索引用的 `slides.json`，build 時複製到 `dist/` 根目錄 |
| `slides/layouts/` | Textbook 版型：cover、textbook、section、quiz、compare、focus、figure、reference、bento、end |
| `slides/components/` | `Note`、`Tile`、`RevealTable`、分步圖 `Dg` 與外框 `Stepper`、Lecture 5 到 7 用的 `Gantt`、`DgStates`、`DgLanes`、`DgPrec`、`DgRag`、演算法狀態與程式並排的 `SyncCode`（Dining Philosophers 的圓桌是 `DiningTable`，monitor 的內外是 `MonitorRoom`）、`TerminalTyping`，以及播放動畫的 `MotionCanvas` |
| `slides/components/SlideSearch.vue`、`slides/utils/search.js` | 跨簡報搜尋的對話框與比對、排序 |
| `slides/styles/` | 版型樣式與 ui-design-system 的 teaching preset |
| `motion/` | Motion Canvas 動畫，見 [motion/README.md](motion/README.md) |

新增一份簡報：加上 `slides/<deck>.md` 與 `slides/pages/<deck>/`，再把它列進 `slides/site/slides.json` 與 `slides/site/index.html`。

## 部署

push 到 `main` 後，GitHub Actions 依 `slides/site/slides.json` 建置每份簡報，發佈到 GitHub Pages。Pull request 與 push 都會執行 `check` job，用 `slides/scripts/check-all.sh --all` 檢查每份簡報，通過後才部署，有問題時顯示紅色的 check。
