# Motion Canvas 動畫

Mass Storage System 的 disk scheduling 動畫：磁頭在 cylinder 0 到 199 之間移動，依演算法的順序服務 request，右上角累計總移動量。

| 場景 | 演算法 | 步數 |
|---|---|---|
| `fcfs` | FCFS | 8 |
| `sstf` | SSTF | 8 |
| `scan` | SCAN | 9 |
| `cscan` | C-SCAN | 10 |
| `clook` | C-LOOK | 8 |

五個場景共用 `src/scenes/disk.tsx`，每個場景只列出磁頭依序前往的 cylinder。

```bash
npm install
npm start          # 編輯器 http://localhost:9000
npm run build      # 播放頁輸出到 dist/
npm run preview    # 預覽 dist/，http://localhost:4174/?scene=cscan
```

`slides/scripts/build-all.mjs` 會先建置這裡，再複製到每份簡報的 `motion/`。顏色、字級與尺寸都定義在 `src/theme.ts`。
