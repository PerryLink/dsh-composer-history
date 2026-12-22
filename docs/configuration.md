# dsh-composer-history 完整配置参考

本页列出 `dsh-composer-history` 的全部 25 个配置键，主 `README.md` 仅展示最高频的 7 个键。

## 全部配置键（25 个）

| 键 | 默认值 | 含义 |
|---|---|---|
| `recallWithDraft` | `'save'` | 召回模式（`save` / `gate`）：`save` 在召回前暂存非空草稿；`gate` 仅空草稿才召回 |
| `restoreOnEscape` | `true` | `Esc` 结束浏览时还原暂存的草稿 |
| `edgeMode` | `'logical'` | 边缘判定模式（`logical` / `visual`）：按 `\n` 逻辑行或按测量出的视觉折行 |
| `enableCtrlAlias` | `true` | 让 `Ctrl+↑/↓` 与裸方向键行为一致 |
| `restoreCaret` | `true` | 回到底部或按 `Esc` 时同时还原暂存光标位置 |
| `upKey` | `'ArrowUp'` | 向上召回的 `KeyboardEvent.key`；`''` 表示禁用 |
| `downKey` | `'ArrowDown'` | 走向更新或还原的 `KeyboardEvent.key`；`''` 表示禁用 |
| `escapeKey` | `'Escape'` | 退出浏览的 `KeyboardEvent.key`；`''` 表示禁用 |
| `maxHistory` | `500` | 召回条目上限（保留最新）；`0` 表示不限 |
| `includeKinds` | `['user']` | 允许进入历史的会话节点 kind（可加入 `'steering'`） |
| `historyScope` | `'session'` | 历史范围（`session` / `workspace`）：`workspace` 将其他已列表会话的用户消息排在当前会话之前 |
| `persistHistory` | `true` | 将已发送消息追加到浏览器本地存储 |
| `maxPersisted` | `200` | 持久化条目上限；`0` 表示不限 |
| `persistSensitive` | `false` | 是否允许把看似包含凭据的条目写入明文 `localStorage`（默认跳过并清理旧条目） |
| `enableSearch` | `true` | 启用 `Ctrl+R` 反向搜索覆盖层 |
| `searchKeys` | `['Ctrl+R']` | 打开搜索的组合键规格；非法规格会使浏览器 fiber 显式失败 |
| `searchCaseSensitive` | `false` | 搜索匹配是否区分大小写 |
| `includeCompactionSummaries` | `true` | 将 `[compacted] …` 检查点摘要纳入召回与搜索 |
| `showCompactionNotice` | `true` | 压缩检查点落地时显示短暂通知 |
| `compactCommandText` | `'/compact'` | 通知中「Compact now」按钮填入作曲器的斜杠命令；`''` 隐藏按钮 |
| `enableSnippets` | `true` | 启用片段库（`/save`、`/load`、搜索面板选取） |
| `maxSnippets` | `200` | 最大存储片段数；`0` 表示不限 |
| `enableTemplates` | `true` | 启用带变量的提示词模板库 |
| `enableInsights` | `true` | 启用浏览器本地复用洞察提示 |
| `insightMinUses` | `2` | 复用提示显示前的最少使用会话次数 |
| `enableCompactionHighlight` | `true` | 在搜索面板中给 `[compacted] …` 摘要添加醒目徽标 |

## Profile 配置示例

```yaml
- insert:
    - id: composer-history
      name: dsh-composer-history
      config:
        recallWithDraft: gate
        maxHistory: 1000
        historyScope: workspace
        persistSensitive: false
```
