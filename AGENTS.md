# 伊甸插件库

- 自维护插件以最新版伊甸使用的 DSH 为兼容目标。随当前 DSH 接口升级，向遇到兼容问题的用户推荐升级伊甸和插件至最新版。
- 插件清单与索引声明相同的 `engines.dsh`。自维护插件在索引中只列最新版，发布提交留在 Git 历史中。
- 修改 `index.json` 后运行 `node scripts/sync-gitea-index.mjs` 更新 Gitea 镜像索引。发布后核对两个索引的版本和固定提交。
