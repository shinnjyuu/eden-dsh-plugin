# 开发周报图标

`icon.png` 是 128×128 PNG。浅白色圆角底上的橙红三色 Tanuki 来自 [GitLab Artwork 的 2015 年标志](https://gitlab.com/gitlab-com/gitlab-artwork/-/blob/880662ad/logo/logo.svg)，用于标识周报所支持的 GitLab 连接。Tanuki 是 GitLab Inc. 的商标，适用 [GitLab 商标指南](https://handbook.gitlab.com/handbook/marketing/brand-experience/trademark-guidelines/)。

图标随插件包提供，并在构建时以 Base64 内联到 `client.bundle.js` 用于侧栏。替换图标时保持 PNG 小于 8 KiB，并重新构建客户端包。
