# CLI reference (`k2-code`)

The `k2-code` command runs and manages K2 Code servers, background services, remote access, threads, workflows, and diagnostics. Run `k2-code --help` or `k2-code <command> --help` for full flags.

See [Install K2 Code](./install.md#command-line) for installation (`curl -fsSL https://t3.codes/install.sh | sh`, `irm https://t3.codes/install.ps1 | iex`, or `npx k2-code@latest`).

## Running and connecting

| Command                            | Description                                                                                                                      |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `k2-code [path]` / `k2-code start` | Start a foreground server and open the web app (optionally in a project directory).                                              |
| `k2-code serve`                    | Start the server without opening a browser (`--lan`, `--tailscale-serve`, `--host`, `--port`, `--base-dir`).                     |
| `k2-code app [path]`               | Open a directory as a project/thread in the running desktop app.                                                                 |
| `k2-code up`                       | Interactive setup for remote access (T3 Connect and/or LAN) plus background service (`--connect`, `--lan`, `--no-lan`, `--yes`). |
| `k2-code connect`                  | Manage T3 Connect (`k2-code connect`, `--for <email>`, `request`, `status`, `login`, `logout`, `link`, `unlink`).                |
| `k2-code status`                   | Show how other devices can reach this host (`--json`).                                                                           |
| `k2-code pair`                     | Generate a one-time pairing URL / QR code (`--tailscale`, `--scope <scope>`).                                                    |

## Background service and updates

| Command                    | Description                                                                                                                                         |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `k2-code service`          | Manage the background service (`install`, `status`, `restart`, `uninstall`, `protect [--undo]`). See [Background service](./background-service.md). |
| `k2-code update [version]` | Update `k2-code` and the service (`--channel nightly`, `--allow-downgrade`, `--yes`).                                                               |
| `k2-code install`          | Install this version as the `k2-code` command. To install the background service, run `k2-code service install`.                                    |
| `k2-code uninstall`        | Remove the launcher, background service, and downloaded versions (keeps `~/.t3/userdata` and `service.env`).                                        |

## Threads, projects, and workflows

| Command            | Description                                                                                                                                                                                                                |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `k2-code thread`   | Script threads on the host (`start`, `send`, `show`, `configure`, `list`; supports `--wait`, `--json`, `--worktree`, `--provider`, `--model`, `--option`). See [Host scripts](./outside-agents.md#host-scripts-t3-thread). |
| `k2-code project`  | Manage projects on the host (e.g. `k2-code project add <path> --track <folder>`).                                                                                                                                          |
| `k2-code workflow` | Start and steer durable workflows (`start`, `list`, `show`, `resume`, `cancel`, `questions`, `signal`, `withdraw`, `hooks`, `store`). See [Workflows](./workflows.md).                                                     |

## Environments, auth, themes, and policy

| Command               | Description                                                                                                                                                                                |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `k2-code environment` | Name this environment on every device (`k2-code environment name "Big Box"`, `--reset`), or link peer environments (`link <addr> --pairing-code <code> --access <mode>`, `--from <file>`). |
| `k2-code auth`        | Manage pairing codes, sessions, and T3 Connect device approvals (`pairing create`, `session list/revoke/issue`, `connect-device list/approve/revoke`).                                     |
| `k2-code theme`       | Manage server-published themes (`set <id>`, `clear`, `show`). See [Appearance](./appearance.md#environment-themes).                                                                        |
| `k2-code policy`      | Validate, inspect, and generate MDM/GPO templates for [managed policies](./managed-policy.md) (`check`, `show`, `settings`, `templates`).                                                  |

## Diagnostics and maintenance

| Command                 | Description                                                                                                |
| ----------------------- | ---------------------------------------------------------------------------------------------------------- |
| `k2-code doctor`        | Inspect database size and reclaim disk space (`--dry-run`, `--fix`); names a settings file it cannot read. |
| `k2-code browser setup` | One-time Linux host setup (AppArmor sandbox profile, libraries, fonts) for the headless preview browser.   |
| `k2-code browser open`  | Open a URL in the thread's built-in browser or the default browser; Linux terminals use it as `BROWSER`.   |
| `k2-code trace summary` | Summarize local server trace latency and errors (`--since 30m`, `--limit 50`).                             |
| `k2-code triage`        | Launch Claude Code, Codex, or Antigravity in your terminal with the T3 triage playbook.                    |
| `k2-code feedback`      | Send or inspect agent feedback reports (`list [--json]`, `--kind`, `--subject`, `--expected`, `--actual`). |
