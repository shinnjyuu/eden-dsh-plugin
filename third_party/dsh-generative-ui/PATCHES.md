# 相对上游的改动

上游快照见 [UPSTREAM.json](UPSTREAM.json)：`ed2db0a5`（dsh-generative-ui 0.2.0）。下面是伊甸版本 `0.2.1-eden.1` 在快照之上带的三处改动，目的只有一个：让浏览器端在 DSH 0.2.3（React 19）的壳里能加载。

## 症状

在 dsh 0.2.3-alpha.3 上安装 0.2.0 后，「插件」页报：

```
dsh-generative-ui
TypeError: Cannot read properties of undefined (reading 'ReactCurrentDispatcher')
```

客户端一半在 materialize 阶段就抛错，卡片一张都渲染不出来。

## 根因

`partial-react` 的渲染预检（`canRenderComponent()`）调用 `react-dom/server` 的 `renderToString`，用来提前发现「服务端渲染不了」的卡片（portal、缺 `getServerSnapshot`）。`react-dom/server` 不在 DSH 壳的模块表里（`scripts/platform.ts` 记录了这张表），所以只能打进包里；能打进去的是仓库自带的 devDependency react-dom-server **18**。

它在**模块作用域**读 `React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED`。React 19 把这个对象改名了，壳里的 React 上已经没有它，于是整包在加载时崩掉。而且即使不崩，18 的渲染器也走不了 React 19 的元素（元素类型符号变了），预检会把每张卡判成渲染失败。

## 改动

1. 新增 `src/client/react-dom-server.ts`：`react-dom/server` 的替身。运行时先判断壳里的 React 是不是 18（有没有那个 internals 对象）：是才 `require` 真渲染器，否则 `renderToString` 直接返回空串，让预检「无可校验」而不是判失败。
2. 新增 `src/client/react-dom-server-18.ts`：把真渲染器隔离成一个**只能被动态 require** 的模块。只有这个模块的初始化函数里出现 `require`，React 19 的壳永远不会执行到它。
3. `scripts/build.ts`：把 `react-dom/server` 重定向到上面的替身，并把一个内部 specifier `#react-dom-server-18` 指向渲染器的绝对路径（相对 require 会被 Bun 内联成惰性初始化；裸 specifier 会变成壳无法应答的运行时 `require`）。
4. `package.json`：`peerDependencies.react` 扩到 `^18.2.0 || ^19.0.0`，补上 `react-dom` 同范围；按伊甸约定补 `engines.dsh`、`author`，版本改为 `0.2.1-eden.1`。
5. `package.json`：删掉 `prepare`。Git 子目录安装不会带开发依赖，`prepare` 里的 `bun`/`tsc` 在用户机器上未必存在，装上就会失败；`lib/` 已经随仓库提交，安装不需要再构建。

构建产物 `lib/` 一并提交（Git 子目录安装不带构建步骤，与 `plugins/*` 的做法一致）。

`0.2.1-eden.2` 增加中英文插件展示信息。伊甸插件库的发布包包含锁定版本的 `@esm.sh/tsx` 及其许可证，宿主沿用原来的 WASM 加载路径。浏览器端的其他运行库已编入 `lib/client.js`，DSH 和 React 由宿主提供。

## 验证

- `bun run build` 通过；`bunx tsc --noEmit` 通过。
- 产物里 `init_react_dom_server_18()` 只在替身的分支内被调用（`lib/client.js` 中唯一调用点由 `typeof react18Internals() !== "object"` 守卫），React 19 的壳不会执行 18 渲染器的模块体。
- 装进 0.2.3-alpha.3 的 profile 后，插件页不再报错，卡片可以渲染。

## 回退

上游发布支持 React 19 的版本后，用新版本整包替换本目录，删除本文件与两个 `react-dom-server*.ts`，把 `scripts/build.ts` 的 resolve 插件改回指向 `react-dom/server.browser.js`（只要那时它不再需要被延迟加载）。

同一份改动可以先提给上游（`MindLab-Research/dsh-generative-ui`，对应 issue #21 "Update react monorepo to v19"）；上游合入后，本目录退回纯快照。
