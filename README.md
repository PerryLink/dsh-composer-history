# dsh-composer-history

> 像终端一样按 ↑ 找回历史——你打到一半的草稿一个字都不会丢。

**简体中文** · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![npm](https://img.shields.io/npm/v/dsh-composer-history?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-composer-history) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-composer-history/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-composer-history/actions/workflows/ci.yml) [![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm downloads](https://img.shields.io/npm/dm/dsh-composer-history?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-composer-history) [![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-composer-history?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-composer-history?ref=badge)

```sh
dsh plugin --profile web add dsh-composer-history
```

> 社区插件，与 DeepSeek 官方无关。唯一上游仓库：[PerryLink/dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)（[Gitee 镜像](https://gitee.com/perrylink/dsh-composer-history)）。

![DSH Web UI 真实截图：真实会话里打开的 Ctrl+R 反向搜索浮层，列出 6 条历史记录](docs/assets/dsh-composer-history-hero-real.png)

*DSH Web UI 真实截图：真实会话中打开的 `Ctrl+R` 反向搜索浮层（1440×900，DSH `dsh-v0.3.0-rc.1`，2026-12-13）。*

<!-- automd:npm-downloads -->
> npm 累计下载量：**19,901**（2026-08-14 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-08-14:2026-12-21/dsh-composer-history)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->


### 装完后第一句试试

> 在 DSH Web 输入框首行按 `↑` 召回上一条历史、按 `Ctrl+R` 打开反向搜索浮层，或输入 `/save` 保存常用提示词片段。

## 简介

`dsh-composer-history` 是面向 DeepSeek Harness Web GUI 作曲器的纯前端输入历史插件。它在不改动会话发送机制的前提下，提供边缘优先的 `ArrowUp` / `ArrowDown` 历史召回、未发送草稿暂存与 `Esc` 恢复、浏览器 `localStorage` 持久化、`Ctrl+R` 反向搜索、片段/模板库、复用统计、压缩摘要感知与版本化 JSON 备份。

## 快速上手

1. 安装插件到 Web profile：

```sh
dsh plugin --profile web add dsh-composer-history
```

2. 刷新或重启 DSH Web GUI，插件自动挂载到作曲器输入框。
3. 在输入框首行按 `↑` 召回上一条历史、按 `↓` 或 `Esc` 回到正在编辑的草稿，或按 `Ctrl+R` 打开反向搜索浮层。

> **适用范围提示**：仅作用于 **DSH Web GUI**（不适用于 `dsh tui` 终端界面）；历史与片段默认保存在当前浏览器源的 `localStorage` 中，清理浏览器站点数据前请先用内置 JSON 导出功能备份。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **边缘优先召回与无损草稿暂存**：仅当光标位于首行/末行边界时拦截方向键，进入历史浏览前自动保存 `{ draft, caret }`，返回底部或按下 `Esc` 立即还原。
- **`Ctrl+R` 反向搜索与持久化存储**：支持增量过滤会话历史与浏览器 `localStorage` 持久化条目（`dsh.composer-history.v1`、`.snippets.v1`、`.templates.v1`、`.insights.v1`），跨刷新不丢失。
- **片段库与动态模板**：通过 `/save` 与 `/load` 管理常用提示词片段，支持 `{{workspace}}`、`{{session}}`、`{{draft}}` 变量展开与复用洞察。
- **压缩感知与版本化备份**：识别会话压缩后的 `[compacted] …` 摘要并给出 `/compact` 提示；支持带 `schemaVersion: 1` 的 JSON 导入导出备份。

## 工作原理

![dsh-composer-history 工作流：按键拦截、草稿暂存、localStorage 历史/片段/模板存储与 setDraft 纯界面写入](docs/assets/dsh-composer-history-flow-v5-light.svg)

插件仅运行在浏览器 Web 客户端内：监听作曲器按键与命令前缀，检索内存会话消息与 `localStorage` 分区索引，所有选中或展开结果都只通过 `setDraft` 写入输入框草稿，绝不代用户自动发送消息。

## 命令、工具与界面

| 入口 | 触发方式 | 作用说明 |
|---|---|---|
| `ArrowUp` / `ArrowDown` | 作曲器边界按键 | 边缘优先浏览输入历史，自动暂存与恢复未发送草稿 |
| `Esc` | 历史浏览状态按键 | 立即退出历史浏览并还原先前草稿与光标位置 |
| `Ctrl+R` | 作曲器快捷键 | 打开增量反向搜索浮层并筛选历史与片段 |
| `/save` | 作曲器斜杠命令 | 将当前草稿或指定内容保存为可复用片段 |
| `/load` | 作曲器斜杠命令 | 检索并展开已保存的片段或动态模板到草稿 |

## 配置

以下列出最常用的 7 个核心配置键；全部 25 个配置键、类型与默认值见 [docs/configuration.md](docs/configuration.md)。

| 配置键 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `recallWithDraft` | `boolean` | `true` | 输入框已有未发送草稿时是否允许按边界方向键召回历史 |
| `restoreOnEscape` | `boolean` | `true` | 处于历史浏览状态时按 `Esc` 是否恢复原草稿 |
| `edgeMode` | `'line' \| 'caret'` | `'line'` | 触发历史召回的光标边界判定模式 |
| `maxHistory` | `number` | `200` | 浏览器本地保留的历史条目上限 |
| `historyScope` | `'session' \| 'workspace' \| 'global'` | `'workspace'` | 历史持久化与召回的作用域范围 |
| `enableSearch` | `boolean` | `true` | 是否启用 `Ctrl+R` 反向搜索浮层 |
| `maxSnippets` | `number` | `100` | 本地片段库最多保存的条目数量 |

## 安全边界、权限与已知限制

- **声明权限**：仅使用 `browser:local-storage`；无网络外发、无主机文件系统写入、无子进程调用。
- **纯 UI 写入**：所有历史召回、搜索选中与模板展开均仅调用 `setDraft` 填充草稿框，不会绕过用户确认自动提交消息。
- **环境限制**：依赖浏览器 `localStorage`，在无痕模式或清理浏览器站点数据后本地持久历史会被清空；可通过内置 JSON 备份定期导出。

## 兼容性

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（兼容 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · 客户端 `web` · 协议 `harness-profile` · 许可证 `Apache-2.0`
<!-- /automd:compat -->

## 扩展与进阶

- **模板变量组合**：在片段中使用 `{{workspace}}`、`{{session}}` 与 `{{draft}}`，即可将当前草稿包裹进固定评审或排障提示词模板中。
- **跨设备迁移**：导出 `schemaVersion: 1` 的 JSON 备份文件，可在另一台浏览器的 DSH Web UI 中一键恢复历史、片段与模板库。

## FAQ

**Q：多行输入时按 `↑` 会误触历史召回吗？**
默认 `edgeMode: 'line'` 只在光标位于第一行（或末行）时触发召回，在多行文本中间上下移动光标不受影响。

**Q：召回历史后会把刚才写了一半的内容覆盖掉吗？**
不会。首次按 `↑` 时会自动暂存当前草稿与光标偏移量；按 `↓` 回到最底部或按 `Esc` 即可无损还原。

## 生态与互操作

`dsh-composer-history` 是 PerryLink DSH 插件家族成员，可与 `dsh-output-styles`、`dsh-translate` 等 Web 交互插件无缝配合。完整 99 个插件目录见 [docs/family.md](docs/family.md)。

## 开发与许可证

```sh
pnpm install
pnpm run check
```

基于 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
<!-- /automd:footer -->
