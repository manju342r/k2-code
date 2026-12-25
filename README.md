# K2 Code

<img src="assets/icon.svg" alt="K2 Code" width="96" height="96" />

K2 Code is a fast, minimal desktop app for working with AI coding agents. Bring your own subscription, run agents side by side in threads, review their diffs, and keep control of what they change.

## Download

| Platform                   | Download                                                                                                         |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| macOS (Apple Silicon, M1+) | [K2-Code-0.1.4-arm64.dmg](https://github.com/manju342r/k2-code/releases/download/v0.1.4/K2-Code-0.1.4-arm64.dmg) |
| Windows 10/11 (x64)        | [K2-Code-0.1.4-x64.exe](https://github.com/manju342r/k2-code/releases/download/v0.1.4/K2-Code-0.1.4-x64.exe)     |
| Linux (x64), AppImage      | [K2-Code-x86_64.AppImage](https://github.com/manju342r/k2-code/releases/download/v0.1.4/K2-Code-x86_64.AppImage) |
| Linux (x64), Debian/Ubuntu | [K2-Code-0.1.4-amd64.deb](https://github.com/manju342r/k2-code/releases/download/v0.1.4/K2-Code-0.1.4-amd64.deb) |

**Upgrading from 0.1.3 or earlier?** Install 0.1.4 manually once. Starting with 0.1.4, use **Settings → About → Check for Updates** to download future releases and restart to install them. K2 Code also checks at startup and hourly. On Linux, run the AppImage directly from a writable folder or install the Debian package. Extracted AppImages still need manual updates.

To report a problem, open **Settings → About → Report a bug**. The public GitHub form includes your app version. Remove private information before submitting.

### Installing on macOS

1. Open the `.dmg` and drag **K2 Code** into **Applications**.
2. This beta build is not yet signed by Apple, so macOS blocks the first launch. Right-click **K2 Code** in Applications, choose **Open**, then click **Open** again.

After the first launch, it opens normally.

### Installing on Windows

Run `K2-Code-0.1.4-x64.exe`. It installs for your user account without needing admin rights and adds K2 Code to the Start menu. This beta isn't code-signed yet, so Windows SmartScreen may warn you: click **More info**, then **Run anyway**.

### Installing on Linux

- **AppImage:** `chmod +x K2-Code-x86_64.AppImage`, then run it.
- **Debian/Ubuntu:** `sudo apt install ./K2-Code-0.1.4-amd64.deb`, then open K2 Code from your app menu.

## Features

- **Bring your own agent.** Works with the coding-agent CLIs you already use: Codex, Claude Code, Cursor, Grok, OpenCode, Antigravity, Kiro, Pi, and more.
- **Threads.** Run several agents at once, each in its own conversation, project, and optional Git worktree.
- **Review changes.** See diffs for every turn, roll back to checkpoints, and commit from the app.
- **Built-in tools.** Terminal, browser preview, file viewer, and voice input next to the chat.
- **Remote access.** Connect to your K2 Code machine from another computer or your phone.
- **Fast by design.** A lightweight local server and a responsive interface, even with long threads.

## Requirements

- macOS on Apple Silicon (M1 or newer), Windows 10/11 (x64), or Linux (x64).
- At least one coding-agent CLI installed and signed in, such as Codex or Claude Code.

## Build from source

K2 Code is a pnpm monorepo built with Vite+ and requires Node.js 26.

```sh
vp install            # install dependencies
vp run dev            # start the app in development mode
vp run dist:desktop:dmg:arm64   # build a macOS DMG
```

## License

MIT. See [LICENSE](LICENSE).
