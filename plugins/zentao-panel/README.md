# ZenTao Panel for DeepSeek Harness

A sidebar panel plugin for the DeepSeek Harness web UI that browses [ZenTao](https://www.zentao.net/) (禅道) products, bugs, and stories over the REST v2 API.

![icon](icon.png)

## Features

- Browse bugs and development stories across accessible products or select a single product. Filter by assignee, creator, open status, title or record number.
- Inspect metadata, reproduction steps, history and inline REST images. A partial product read is marked in the results.
- Choose **去对话中讨论** to open the active Work conversation with an editable prompt for that record. Send it when ready.
- The on-demand **zentao-workflow** skill can inspect records and their images. Once you enable writes in connection settings, Work can request approval to reassign a bug with a handoff note. The tool reads the assignee, status and note back from ZenTao.
- Choose **提需求** to start a Work draft for the selected product. With all products selected, Work asks which product to use. `zentao_draft_story` resolves names and lists fields to clarify. Once writes are enabled, `zentao_create_story` requests one-time approval, creates the story and verifies its ID, product and title by reading it back.

## Requirements

- A running DeepSeek Harness installation (desktop)
- A ZenTao instance (tested against ZenTao 22.5) with REST v2 enabled and an account that can see the target products

## Install

### From source (link install)

1. Clone Eden on the machine running DeepSeek Harness:

   ```powershell
   git clone https://github.com/shinnjyuu/eden-dsh-plugin.git
   ```

2. In DeepSeek Harness, open **Plugins → Add plugin**, then select the `plugins/zentao-panel` directory inside that clone, not the repository root. Restart DeepSeek Harness if prompted.
3. Open **ZenTao** in the sidebar and choose **Connection settings** (连接设置) to enter your server URL, account, and password.

If the standalone checkout is already linked to your profile, do not install both copies. They use the same package name (`@local/zentao-panel`) and plugin ID (`zentao-panel`). Keep your existing installation until you are ready to change its source.

## Development

Run `npm test` in this directory for proxy, image, filtering and handoff tests. From the repository root run `node scripts/build-panel-clients.mjs` after changing the client or shared panel UI.

## Contributing

1. Fork the repository and create a feature branch from `main`.
2. Keep credentials and server addresses out of the code — the connection is user-configured by design.
3. Run the syntax checks above and test against a ZenTao instance before opening a pull request.
4. Keep commits small and descriptive (Conventional Commits style: `feat:`, `fix:`, `docs:` …).

## License and provenance

The ZenTao Panel maintained in Eden is licensed under [GNU GPL version 3 only (GPL-3.0-only)](LICENSE).

The initial source snapshot was imported from [ZenTao Panel 1.2.2](https://github.com/xxoxxsxx/zentao-panel/tree/f093c4dfa14054af97421de1b7c93077faed378e).
