# 周报

在侧栏打开「周报」，从「仓库配置」添加一个或多个来源。

- 本机 Git 可扫描仓库目录及其子目录，默认深度为 2。无需联网，提交邮箱默认取自每个仓库的 `git config user.email`。
- GitLab 支持密码换取 OAuth 令牌及自动续期，也支持 `read_api` PAT。Gitea、GitHub、Gitee、GitCode 使用有读取权限的 PAT。GitHub Enterprise 支持实例地址或 API 根地址。
- 每个来源都可以指定多个提交邮箱和仓库清单。留空使用账号提交身份和可访问的仓库。可随时停用来源，也可以在相同地址和账号下留空凭据，编辑其他设置。
- 配置和令牌经 Windows DPAPI 加密。原 GitLab 连接在首次读取时迁移，密码只用于首次交换 OAuth 令牌。

## 使用

选择「本周」或「上周」浏览东八区的提交。采集按 SHA 去重，同一提交计入最先配置的匹配来源。左栏显示贡献来源和项目占比，右栏列出仓库、短 SHA、提交说明和时间。项目使用 `projects.json` 归组。部分来源读取失败时，仍显示已取得的提交及具体原因。采集结果缓存 60 秒，「刷新提交」立即重读。

点击「去对话生成周报」，在 Work 输入框补充背景后发送。面板浏览只读取提交。

## 对话工具

`gitlab-weekly-report` 使用 `gitlab_collect` 采集提交，使用仓库条目的 `sourceId` 和 `path`（本机也支持 `id`）作为 `sourceId` 和 `repo` 调用 `gitlab_commit_diff` 和 `gitlab_file_slice`。只有一个 GitLab 来源时也可沿用 `projectId`。生成报告时，`weekly_render` 按提交数以 5% 为单位分配占比。

在本目录运行 `npm test` 验证代理、平台适配、本机 Git、日期范围及报告排版。
