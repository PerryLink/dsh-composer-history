# dsh-composer-history

> 像終端一樣按 ↑ 找回歷史——你打到一半的草稿一個字都不會丟。

[简体中文](README.md) · [English](README-en.md) · **繁體中文** · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

```sh
dsh plugin --profile web add dsh-composer-history
```

![DSH Web UI 實拍截圖：真實會話中開啟的 Ctrl+R 反向搜尋浮層](docs/assets/dsh-composer-history-hero-real.png)

## 簡介

`dsh-composer-history` 是面向 DeepSeek Harness Web GUI 作曲器的純前端輸入歷史外掛。它在不改動會話送出機制的條件下，提供邊緣優先的 `ArrowUp` / `ArrowDown` 歷史召回、未送出草稿暫存與 `Esc` 還原、瀏覽器 `localStorage` 持久化、`Ctrl+R` 反向搜尋、片段/範本庫、複用統計、壓縮摘要感知與版本化 JSON 備份。

## 快速上手

1. 安裝外掛至 Web profile：

```sh
dsh plugin --profile web add dsh-composer-history
```

2. 重新整理或重啟 DSH Web GUI，外掛將自動掛載到作曲器輸入框。
3. 在輸入框首行按 `↑` 召回上一條歷史、按 `↓` 或 `Esc` 回到正在編輯的草稿，或按 `Ctrl+R` 開啟反向搜尋浮層。

## 核心能力

- **邊緣優先召回與無損草稿暫存**：僅當游標位於首行/末行邊界時攔截方向鍵，進入歷史瀏覽前自動儲存 `{ draft, caret }`，返回底部或按下 `Esc` 立即還原。
- **`Ctrl+R` 反向搜尋與持久化儲存**：支援增量過濾會話歷史與瀏覽器 `localStorage` 持久化條目（`dsh.composer-history.v1`、`.snippets.v1`、`.templates.v1`、`.insights.v1`），跨重新整理不遺失。
- **片段庫與動態範本**：透過 `/save` 與 `/load` 管理常用提示詞片段，支援 `{{workspace}}`、`{{session}}`、`{{draft}}` 變數展開與複用洞察。
- **壓縮感知與版本化備份**：識別會話壓縮後的 `[compacted] …` 摘要並提供 `/compact` 提示；支援帶 `schemaVersion: 1` 的 JSON 匯入匯出備份。

## 工作原理

![dsh-composer-history 工作流程](docs/assets/dsh-composer-history-flow-v5-light.svg)

外掛僅執行於瀏覽器 Web 客戶端內：監聽作曲器按鍵與命令前綴，檢索記憶體會話訊息與 `localStorage` 分區索引，所有選取或展開結果均只透過 `setDraft` 寫入輸入框草稿，絕不代使用者自動送出訊息。

## 命令、工具與界面

| 入口 | 觸發方式 | 作用說明 |
| --- | --- | --- |
| `ArrowUp` / `ArrowDown` | 作曲器邊界按鍵 | 邊緣優先瀏覽輸入歷史，自動暫存與還原未送出草稿 |
| `Esc` | 歷史瀏覽狀態按鍵 | 立即退出歷史瀏覽並還原先前的草稿與游標位置 |
| `Ctrl+R` | 作曲器快捷鍵 | 開啟增量反向搜尋浮層並篩選歷史與片段 |
| `/save` | 作曲器斜線命令 | 將目前草稿或指定內容儲存為可複用片段 |
| `/load` | 作曲器斜線命令 | 檢索並展開已儲存的片段或動態範本至草稿 |

## 配置

以下列出最常用的 7 個核心設定鍵；完整 25 個設定鍵、型別與預設值請見 [docs/configuration.md](docs/configuration.md)。

| 設定鍵 | 型別 | 預設值 | 說明 |
| --- | --- | --- | --- |
| `recallWithDraft` | `boolean` | `true` | 輸入框已有未送出草稿時是否允許按邊界方向鍵召回歷史 |
| `restoreOnEscape` | `boolean` | `true` | 處於歷史瀏覽狀態時按 `Esc` 是否還原原草稿 |
| `edgeMode` | `'line' \| 'caret'` | `'line'` | 觸發歷史召回的游標邊界判定模式 |
| `maxHistory` | `number` | `200` | 瀏覽器本機保留的歷史條目上限 |
| `historyScope` | `'session' \| 'workspace' \| 'global'` | `'workspace'` | 歷史持久化與召回的作用域範圍 |
| `enableSearch` | `boolean` | `true` | 是否啟用 `Ctrl+R` 反向搜尋浮層 |
| `maxSnippets` | `number` | `100` | 本機片段庫最多儲存的條目數量 |

## 安全邊界、權限與已知限制

- **聲明權限**：僅使用 `browser:local-storage`；無網路外送、無主機檔案系統寫入、無子程序呼叫。
- **純 UI 寫入**：所有歷史召回、搜尋選取與範本展開皆僅呼叫 `setDraft` 填入草稿框，不會繞過使用者確認自動送出訊息。
- **環境限制**：僅適用於 DSH Web GUI（不適用於 `dsh tui`）；依賴瀏覽器 `localStorage`，清理站點資料前請先以內建 JSON 匯出備份。

## 兼容性

DSH `>=0.4.0-rc.1 <0.5.0-0`（相容 `0.4.1-alpha.1` PTC 預設模式） · Node `^24.22.3 || >=26.13.1` · 客戶端 `web` · 協定 `harness-profile` · 授權條款 `Apache-2.0`

## 擴展與進階

- **範本變數組合**：在片段中使用 `{{workspace}}`、`{{session}}` 與 `{{draft}}`，即可將目前草稿包裝進固定審查或排障提示詞範本。
- **跨裝置遷移**：匯出 `schemaVersion: 1` 的 JSON 備份檔，可在另一台瀏覽器的 DSH Web UI 中一鍵還原歷史、片段與範本庫。

## FAQ

**Q：多行輸入時按 `↑` 會誤觸歷史召回嗎？**  
預設 `edgeMode: 'line'` 僅於游標位於第一行（或末行）時觸發召回，在多行文字中間上下移動游標不受影響。

**Q：召回歷史後會把剛才打到一半的內容覆蓋掉嗎？**  
不會。首次按 `↑` 時會自動暫存目前草稿與游標位置；按 `↓` 回到最底部或按 `Esc` 即可無損還原。

## 生態與互操作

`dsh-composer-history` 是 PerryLink DSH 外掛家族成員，可與 `dsh-output-styles`、`dsh-translate` 等 Web 互動外掛無縫協作。完整家族目錄見 [docs/family.md](docs/family.md)。

## 開發與許可證

```sh
pnpm install
pnpm run check
```

基於 [Apache-2.0](LICENSE) 授權條款開源。
