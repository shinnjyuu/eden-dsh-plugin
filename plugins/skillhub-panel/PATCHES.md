# SkillHub 伊甸适配

基于 SkillHub 官方 `skillhub-plugin@0.2.18` 的预构建 JavaScript，版本、提交与包校验值见 [UPSTREAM.json](UPSTREAM.json)。保留原作者和 MIT 许可证。 [上游项目](https://github.com/Tencent/skillhub/tree/v0.2.18/dsh-plugin)

- 使用伊甸的独立包名、版本及中英文展示信息，按固定 DSH 版本验收 React 19 和侧栏入口。
- 保留广场、详情、本机技能安装与卸载，以及 Work 内的搜索和列表。安装和卸载从技能卡片触发，宿主请求使用 DSH 的鉴权。
- 安装前检查技能包的 `SKILL.md` 是否含 YAML 头，并拒绝 Windows 无法安全写入的归档路径。
- 由伊甸插件库分发适配包。DSH 插件的搜索、安装和更新由伊甸插件页处理。
