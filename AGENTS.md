# 伊甸插件库

- 新增、维护或发布伊甸插件时，先读 [伊甸 DSH 插件封装 Skill](.agents/skills/eden-dsh-plugin/SKILL.md)。
- [官方 dsh-doc](third_party/dsh-doc/SKILL.md) 固定到伊甸主仓库 `third_party/deepseek-harness` 的同一提交。升级 DSH 时，用 `git archive` 从新的锁定提交导出 [上游记录](third_party/dsh-doc/UPSTREAM.json) 中的 Skill 目录和 MIT 许可证，一同更新快照、提交号和目录树哈希。
- 自维护插件以最新版伊甸使用的 DSH 为兼容目标。随当前 DSH 接口升级，向遇到兼容问题的用户推荐升级伊甸和插件至最新版。
- 插件清单与索引声明相同的 `engines.dsh`。自维护插件在索引中只列最新版，发布提交留在 Git 历史中。
- 发布自维护插件时，先提交插件包，再用 `node scripts/sync-gitea-index.mjs --pin <目录名> <完整提交 SHA>` 从该提交校验并同步目录信息。仅修改索引时运行 `node scripts/sync-gitea-index.mjs` 生成镜像索引。发布后核对两个索引的版本和固定提交。
