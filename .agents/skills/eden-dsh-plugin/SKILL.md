---
name: eden-dsh-plugin
description: 开发、维护和发布伊甸自维护的 DSH 插件。适用于面板与样式调整、接入 Work、本地验收和更新插件目录。
---

# 伊甸 DSH 插件

## 对照官方文档

先读 [锁定版 dsh-doc](../../../third_party/dsh-doc/SKILL.md)。[上游提交记录](../../../third_party/dsh-doc/UPSTREAM.json) 与伊甸主仓库的 DSH 子模块对应。有 `cordis_inspect` 时核对实际可用的插槽和主题变量，否则读该版本文档与对应源码。

- 界面与样式参考 [Client 插件接入](../../../third_party/dsh-doc/references/ui-plugin.md) 和 [独立插件 UI 实践](../../../third_party/dsh-doc/references/practices.md#ui)。
- 包清单、入口、元数据及图标参考 [Host 插件与资源](../../../third_party/dsh-doc/references/host-plugin.md)。本地试装和验收参考 [插件开发流程](../../../third_party/dsh-doc/references/plugin-development.md) 与 [界面验收](../../../third_party/dsh-doc/references/verification.md)。

## 接入面板和 Work

- 在 [Jenkins 面板](../../../plugins/jenkins-panel) 和 [禅道面板](../../../plugins/zentao-panel) 查找可复用的实现。用 `main` 与 `sidebar.panellist` 注册面板和侧栏，面板 ID 与工作卡片跳转使用同一个值。
- 在 Host 用 `auth: 'required'` 注册代理并检查当前连接的 `owner`。通过宿主保存及校验凭据，面板和 Work 只接收展示状态与必要数据。新凭据验证后才替换旧连接。会触发外部写入的 Work 工具复用 DSH 审批。
- 首次进入先检查连接。确定未配置或凭据失效后再引导登录，超时、权限不足和断网留在面板重试。与替换连接或离开面板有关的读取用取消信号处理。

## 面板样式

- 以锁定版本的 DSH 原生界面作为控件外观和交互参考。将独立插件新增的共用控件放入 [共用面板组件](../../../shared/panel-ui.js)，随各插件打包。使用宿主的 `--dsw-alias-*` 主题变量和局部 CSS 类。
- 控件负责自己的边框、内边距和焦点提示，页面负责宽度、对齐与间距。遇到双描边时核对控件、面板和伊甸外壳各自生效的选择器。在整页或整张弹窗内验收鼠标、Tab、浅色和深色。

## 构建与发版

- 伊甸生产库的禅道、Jenkins 包按 [发布步骤](../../../README.md#发布伊甸维护的插件) 独立发布。先通过 GitHub Actions 打包，再由伊甸主仓库部署对应标签。首次分发沿用当前已发布的版本。
- 从两种语言的 `locale/*.json` 提供 `meta.title` 和 `meta.description`，在包清单中登记作者，导出本地 `./icon` 并随包保留图标来源。当前的目录标题与简介使用相同字段，侧栏用简短产品名。
- 改面板源码、共用组件或图标后，运行 `node scripts/build-panel-clients.mjs`，再用 `--check` 校验各插件的浏览器入口。Git 子目录安装只带该插件自己的包，把生成的 `client.bundle.js`、本地资源和 Host 文件一并提交。使用 `npm pack --dry-run` 核对内容，再运行插件测试与隔离 Profile 验收。
- 更新索引时先提交源码与包产物，再把 [索引](../../../index.json) 对应条目的 `versions` 更新为：包名和版本来自该提交的 `package.json`，`publishTimestamp` 用该提交时间（Unix 秒），`source` 指向完整提交 SHA 与插件目录，`engines.dsh` 与包清单一致。合并到 `main` 后核对「发现」中的版本与安装来源。
