# dsh-composer-history Screenshot Storyboard

本文件规划 `dsh-composer-history` 在 DSH Web GUI 中的真实界面截屏分镜与脱敏规范。既有实拍资产（`docs/assets/dsh-composer-history-hero-real.png`、`docs/assets/dsh-composer-history-flow-v5-light.svg`、`docs/assets/dsh-composer-history-demo.gif` 等）全部保留，后续如需在 DSH `0.4.x` 补拍新版本实拍图，统一落盘至 `C:\dshcap\dsh-composer-history\` 并经人工核验后再替换或新增。

## 拍摄环境与脱敏要求

- 分辨率：`1440×900`（标准 16:10 桌面视口），亮色与暗色主题各 1 套。
- 宿主机环境：DSH Web GUI `0.4.1-alpha.1+`（PTC 默认模式），独立演示工作区。
- 脱敏检查：隐藏个人路径、令牌、API Key、真实邮箱与非公开仓库名；历史条目全部使用通用研发示例提示词。

## 分镜清单

| 编号 | 输出文件名（`C:\dshcap\dsh-composer-history\`） | 画面焦点 | 操作步骤 |
| --- | --- | --- | --- |
| S1 | `01-ctrl-r-reverse-search.png` | `Ctrl+R` 增量反向搜索浮层 | 在有 6+ 条示例历史的会话中按 `Ctrl+R` 并输入关键词，展示实时高亮过滤列表 |
| S2 | `02-edge-recall-draft-stash.png` | 首行 `↑` 召回与草稿暂存提示 | 在输入框键入半截草稿后移至首行按 `↑`，展示历史召回状态与 `Esc` 还原提示 |
| S3 | `03-snippets-load-template.png` | `/save` 与 `/load` 动态模板展开 | 输入 `/load` 展示已保存片段列表及 `{{workspace}}` / `{{draft}}` 变量展开预览 |
| S4 | `04-settings-backup-export.png` | 配置项与 `schemaVersion: 1` JSON 备份 | 打开插件配置/管理面板，展示作用域（`workspace`/`global`）与导入导出入口 |
