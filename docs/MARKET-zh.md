# dsh-composer-history

面向 DeepSeek Harness Web GUI 作曲器的纯前端输入历史插件——按 `↑` 像终端一样找回历史提示词，同时无损保留正在输入的草稿与光标位置。

## 核心亮点

- **边缘优先方向键召回**：默认 `edgeMode: 'line'`，仅当光标位于首行或末行边界时拦截 `ArrowUp` / `ArrowDown`，多行编辑上下移动光标不受干扰。
- **无损草稿暂存与 `Esc` 恢复**：进入历史浏览前自动保存 `{ draft, caret }`，按 `↓` 回到底部或按 `Esc` 立即恢复原草稿与光标偏移。
- **`Ctrl+R` 增量反向搜索**：快速过滤当前会话与浏览器 `localStorage` 持久化历史，跨刷新不丢失。
- **片段库、动态模板与版本化备份**：通过 `/save` 与 `/load` 复用常用提示词，支持 `{{workspace}}`、`{{session}}`、`{{draft}}` 变量展开、复用统计、压缩摘要感知与 `schemaVersion: 1` JSON 导入导出。

## 快速安装与上手

```sh
dsh plugin --profile web add dsh-composer-history
```

1. 刷新或重启 DSH Web GUI，插件自动挂载至作曲器输入框。
2. 在输入框首行按 `↑` 召回上一条历史，按 `Esc` 恢复未发送草稿，或按 `Ctrl+R` 打开反向搜索浮层。
3. 使用 `/save` 保存常用提示词片段，使用 `/load` 检索并展开到草稿框。

## 权限与安全边界

- 仅声明 `browser:local-storage` 权限；无网络外发、无主机文件系统写入、无子进程调用。
- 所有召回、搜索选中与模板展开均仅通过 `setDraft` 写入输入框草稿，绝不代用户自动发送消息。
- 仅适用于 DSH Web GUI（不适用于 `dsh tui`）；清理浏览器站点数据前请先用内置 JSON 导出功能备份。

## 兼容性

- DSH `>=0.4.0-rc.1 <0.5.0-0`（已兼容 `0.4.1-alpha.1` 默认 PTC 模式）
- Node.js `^24.22.3 || >=26.13.1`
- 协议 `harness-profile` · 客户端 `web` · 许可证 `Apache-2.0`
