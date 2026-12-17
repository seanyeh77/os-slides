# Motion Canvas 動畫

簡報中會動的機制圖，依簡報分組：

| 場景 | 簡報 | 內容 | 步數 |
|---|---|---|---|
| `rr` | Process Scheduling | Round-Robin，quantum 20 ms，四個 process 輪流並畫出 Gantt chart | 4 |
| `race` | Process Synchronization | `counter++` 與 `counter--` 交錯造成 race condition | 6 |
| `ragAvoid` | Deadlocks | Resource-allocation graph algorithm：形成 cycle 時拒絕分配 | 4 |
| `safeState` | Deadlocks | 12 台 tape drive 的 safe sequence 與 unsafe 反例 | 5 |
| `banker` | Deadlocks | Banker's algorithm 的 safety algorithm | 6 |
| `fcfs` | Mass Storage System | Disk scheduling：FCFS | 8 |
| `sstf` | Mass Storage System | Disk scheduling：SSTF | 8 |
| `scan` | Mass Storage System | Disk scheduling：SCAN | 9 |
| `cscan` | Mass Storage System | Disk scheduling：C-SCAN | 10 |
| `clook` | Mass Storage System | Disk scheduling：C-LOOK | 8 |

Disk scheduling 的五個場景共用 `src/scenes/disk.tsx`，每個場景只列出磁頭依序前往的 cylinder；Lecture 5 到 7 的場景共用 `src/components/os.tsx`。同步演算法的場景（`dining` 除外）共用 `src/components/syncStage.tsx`：上方是 shared variable，下方三個區域，每個 process 只在自己的列左右移動。

```bash
npm install
npm start          # 編輯器 http://localhost:9000
npm run build      # 播放頁輸出到 dist/
npm run preview    # 預覽 dist/，http://localhost:4174/?scene=cscan
```

`slides/scripts/build-all.mjs` 會先建置這裡，再複製到每份簡報的 `motion/`。顏色、字級與尺寸都定義在 `src/theme.ts`。
