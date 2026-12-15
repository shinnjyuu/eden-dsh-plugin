# 伊甸插件库

- 新增、维护或发布伊甸插件时，先读 [伊甸 DSH 插件封装 Skill](.agents/skills/eden-dsh-plugin/SKILL.md)。
- [官方 dsh-doc](third_party/dsh-doc/SKILL.md) 固定到伊甸主仓库 `third_party/deepseek-harness` 的同一提交。升级 DSH 时，用 `git archive` 从新的锁定提交导出 [上游记录](third_party/dsh-doc/UPSTREAM.json) 中的 Skill 目录和 MIT 许可证，一同更新快照、提交号和目录树哈希。
- 自维护插件以最新版伊甸使用的 DSH 为兼容目标。随当前 DSH 接口升级，向遇到兼容问题的用户推荐升级伊甸和插件至最新版。
- 插件清单与索引声明相同的 `engines.dsh`。常规业务插件仅声明最低兼容下界（如 `>=0.2.3-alpha.3`），不锁死次版本上界；仅在依赖底层易变/实验性内部 API 时才加精确上界。自维护插件在索引中只列最新版，发布提交留在 Git 历史中。
- 伊甸托管的私有插件包名须使用 `@local/*`。下架只从生产 `index.json` 移除发现条目，Verdaccio 中的历史版本始终保留。
- 发布自维护插件时，先提交插件包，再按该提交的完整 SHA 更新 [索引](index.json) 中对应条目的版本、发布时间、来源提交与兼容范围。发布后在伊甸的「发现」中核对版本和安装来源。
