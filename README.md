# 伊甸插件库

伊甸生产版的默认索引由生产站点提供。禅道和 Jenkins 从同一个生产域名下载 npm 包。 [伊甸生产索引](https://eden.qhpark.org.cn/plugins/index.json)

## 发布伊甸维护的插件

- 首次分发用 `plugins-bootstrap-v1` 标签，将当前禅道和 Jenkins 版本一并打包。
- 此后提交需要发版的插件和生成物，再为这款插件打 `plugins-zentao-panel-v<版本>` 或 `plugins-jenkins-panel-v<版本>` 标签。GitHub Actions 校验并上传对应的发布包。
- GitHub 发布产物就绪后，在伊甸主仓库推送对应的 `deploy-plugins-*` 标签。例如 `plugins-jenkins-panel-v1.1.1` 使用 `deploy-plugins-jenkins-panel-v1.1.1`。生产库保留可用的其他包版本。

## Git 索引

伊甸桌面端的「插件 → 发现 → 伊甸插件库」可读取 GitHub 原始索引或 Gitea 镜像索引。镜像索引中的自维护插件从 Gitea 下载。 [GitHub 索引](index.json) [Gitea 索引](index.gitea.json)
索引记录可安装的插件版本和来源。禅道面板是本仓库采用 Git 子目录分发的示例。 [禅道面板](plugins/zentao-panel/README.md)

## 收录 Git 插件

1. 准备插件发布提交。本仓库维护的插件放在 `plugins/<目录>/`，外部插件引用作者的仓库。确认该提交中的 `package.json` 有包名、版本和 `dsh.bundle.patch`，以及配置引用的入口文件。先将插件代码推到用户可访问的仓库。
2. 记录准备收录的提交。在插件代码仓库运行 `git show -s --format="%H %ct" <发布提交>`，可取得完整提交 SHA 和以秒计的 Unix 时间。已有正式发布时间时，使用正式发布的时间。
3. 在索引的 `plugins` 数组添加一条记录。同一包名对应一条记录，多个发行版写入该条目的 `versions`。

| 索引字段 | 填写方式 |
| --- | --- |
| `name` | 与目标提交中 `package.json` 的 `name` 一致。 |
| `title`、`description` | 填写展示名称和简介。使用多语言对象时，包含 `en`，并可提供 `zh`。 |
| `repository` | `url` 填仓库地址。插件在子目录时，`directory` 填相对仓库根目录的路径。 |
| `icon` | 可选。使用 HTTPS 地址，例如固定到插件提交的图标地址。 |
| `versions[].version`、`publishTimestamp` | 版本与目标提交中 `package.json` 的 `version` 一致，时间戳使用 Unix 秒。 |
| `versions[].source` | `type` 填 `git`，`url` 填 HTTPS 仓库地址，`commit` 填 40 位小写提交 SHA。插件在子目录时，`path` 填目录路径，例如 `plugins/zentao-panel`。 |
| `versions[].engines.dsh` | 插件声明了 `engines.dsh` 时，填写同一个兼容范围，供「发现」展示兼容性。 |

更新原始索引后，运行 `node scripts/sync-gitea-index.mjs` 生成镜像索引，将两个索引一同提交。合并到 `main` 后，等 Gitea 同步，在伊甸的「发现」中刷新并核对插件名称、版本和安装来源。

## 收录 npm 插件

插件发布到 npm 后，在 `versions` 中填写已发布的包版本和时间。`source` 用 `{"type": "npm"}`。指定 npm 源时，在 `source` 内加 `registry`。

## 更新和下架

- **更新**。先发布插件的新版本，再更新该插件的 `versions`。自维护插件只在索引中列出最新版，Git 来源指向该版本的完整提交 SHA。
- **下架**。从 `versions` 移除对应版本。最后一个版本下架时，移除整个插件条目。用户仍可在「已安装」中管理自己的副本。

字段规范见 [DSH 插件索引格式](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.3-alpha.2/.agents/notes/implemented/feature/2026-10-02-plugin-market-index-format.zh.md)。
