+++
title = "Orthanc"
path = "en/orthanc"
template = "tool.html"
weight = 30
description = "Many embedded terminals in one window — split by hotkey, so a handful of Claude Code sessions can be watched side by side."

[extra]
icon = "/orthanc-icon.png"
+++

<div class="orthanc-page">

<figure class="orthanc-icon">
<img src="/orthanc-icon.png" width="128" alt="Orthanc app icon"/>
</figure>

**Many sessions, one window.**

Orthanc is a desktop app for Windows and macOS that holds several embedded terminals in one window. Split them by hotkey into side-by-side panes, each running its own shell, so a handful of [Claude Code](https://claude.com/claude-code) sessions can be watched and directed together.

To be exact about launch: **each pane starts a shell**, not `claude` itself. You type `claude` in the pane, as you would in any terminal. The shell is chosen per platform by default and can be changed in Settings.

Named for the tower of Orthanc in Gondor — the heart of Isengard, which watched over Middle-earth through a palantír.

<p class="orthanc-screenshot">
<video src="/orthanc-highlights.en.mp4" poster="/orthanc-highlights-poster.jpg" width="1920" height="1290" autoplay muted loop playsinline controls aria-label="Orthanc demo video with sample data: splitting panes, a finished pane turning yellow, click-to-copy, dragging to rearrange, then the Link pane and the Git pane"></video>
</p>

<p class="orthanc-screenshot">
<img src="/orthanc-link-pane.png" alt="The Orthanc window: the Link pane across the top in its Night Road theme, one vehicle for each of three sessions; three terminal panes below with their contents blurred, and the Git pane on the right"/>
</p>

<div class="store-badges">
<a href="https://github.com/LarryHsiao/orthanc/releases/latest">Download Latest</a>
<a href="https://github.com/LarryHsiao/orthanc">GitHub</a>
</div>

> Current build: `v1.19.0`. Shipping on Windows and macOS; Linux is not supported.

---

## ✨ Features

- 🪟 **Many sessions in one window** — tmux-style split panes arranged by hotkey; the layout is an immutable tree, so splitting, closing and moving focus each return a new one
- 🏷️ **Pane titles that follow the program** — a pane's bar shows what the running program last announced (Claude Code sets its title via OSC 0) beside its current activity; `bash` and `zsh` get a title-on-prompt hook so their panes name themselves too
- 📐 **Collapse and rename** — a pane folds down to its bar alone and restores, and can carry a manual name the running program cannot overwrite
- ⚙️ **A configurable startup executable** — detected per platform by default, overridable in Settings; the path is validated before it is saved
- 🎨 **Terminal appearance** — color scheme and font are picked in the same Settings dialog with a live preview, and apply to every open pane on Save
- 🔗 **Clickable hyperlinks** — OSC 8 links render underlined and open on `Cmd`/`Ctrl`+click, restricted to `http` and `https`
- 👁️ **A focus you can see** — the focused pane carries a dimmed accent border; a pane that finishes a burst of activity while unfocused turns dimmed yellow until it is looked at; a program that reports its own status is judged by that instead of guessed at
- 🪟 **A second window** — `Cmd+N` / `Ctrl+N` opens another OS window with its own workspace and pty sessions, sharing the same persisted settings
- ⚡ **A quake-style drop-down terminal** — a dedicated instance, started from the **Quake Window** menu item, that answers `` Cmd+` `` (macOS) or `` Ctrl+` `` (Windows) from anywhere, snapped to the top edge of whichever screen the cursor is on, full width and half height by default
- 📋 **Copy and Paste from a right-click menu** — reachable by gesture rather than a per-platform shell convention
- 🚦 **Agent status in the pane bar** — a program that speaks OSC 7501 (Claude Code 2.1.295 and later) shows working, blocked, done or failed at the left of its bar, and why it is blocked or failed at the right; nothing to configure
- 🌌 **Link pane** — draws the sessions in a window that report their status into one scene; click a figure to jump to its pane; ten themes. [Read more](/en/orthanc-link-pane/)
- 🌿 **Git pane** — shows which repository and worktree each agent is working in, with changed files and a commit graph; it only reads
- 🔍 **Link previews and Jira cards** — rest on an OSC 8 link for a summary card (a Jira ticket link shows a ticket card once Jira Cloud is set up); off by default, and fetching shows the linked site your IP address
- 📎 **Click-to-copy blocks** — a program that prints `⧉ copy:<name>` and provides the file gets a button on that line, which copies the block exactly as written
- 🧲 **Drag to rearrange** — drag a pane's bar to swap it or move it to another side; on macOS, also into another Orthanc window, with its program still running

---

## ⌨️ Key bindings

Each platform wears the scheme of the terminal already in use there — iTerm2 on macOS, Windows Terminal on Windows.

| | macOS | Windows |
|---|---|---|
| Split side by side | `Cmd+D` | `Alt+Shift+=` |
| Split stacked | `Cmd+Shift+D` | `Alt+Shift+-` |
| Move focus | `Cmd+Alt+Arrow` | `Alt+Arrow` |
| Close pane | `Cmd+W` | `Ctrl+Shift+W` |
| Collapse / expand | `Cmd+Shift+Enter` | `Alt+Shift+Z` |
| Open hyperlink | `Cmd`+click | `Ctrl`+click |
| New window | `Cmd+N` | `Ctrl+N` |
| Toggle quake window | `` Cmd+` `` | `` Ctrl+` `` |
| Link pane | `Cmd+Shift+L` | `Ctrl+Shift+L` |
| Git pane | `Cmd+Shift+G` | `Ctrl+Shift+G` |
| Copy | `Cmd+C` | `Ctrl+Shift+C` |
| Paste | `Cmd+V` | `Ctrl+V` / `Ctrl+Shift+V` |

Anything not listed reaches the terminal untouched. `Ctrl+D` is bound on neither platform: it is EOF, and would end a session rather than split one.

---

## 🔗 Links

- [Source on GitHub](https://github.com/LarryHsiao/orthanc)
- [Latest Release](https://github.com/LarryHsiao/orthanc/releases/latest)
- [Report an Issue](https://github.com/LarryHsiao/orthanc/issues)

</div>

<style>
.orthanc-page { text-align: center; max-width: 36rem; margin: 0 auto; }
.orthanc-page figure { margin: 0 0 1rem; }
.orthanc-page figure.orthanc-icon img { border-radius: 24px; }
.orthanc-page .orthanc-screenshot { margin: 1.5rem 0; }
.orthanc-page .orthanc-screenshot img, .orthanc-page .orthanc-screenshot video { width: auto; height: auto; max-width: 100%; border-radius: 8px; border: 1px solid var(--border); object-fit: initial; }
.orthanc-page h1 { margin-top: 0.5rem; }
.orthanc-page h2 { text-align: left; }
.orthanc-page ul { text-align: left; list-style: none; padding-left: 0; }
.orthanc-page ul li { margin: 0.5rem 0; }
.orthanc-page blockquote { text-align: left; }
.orthanc-page table { margin: 1.25rem auto; border-collapse: collapse; width: 100%; font-size: 0.95rem; }
.orthanc-page th, .orthanc-page td { padding: 0.45rem 0.6rem; border-bottom: 1px solid rgba(128,128,128,0.25); }
.orthanc-page thead th { border-bottom-width: 2px; }
.store-badges { display: flex; justify-content: center; align-items: center; gap: 0.75rem; flex-wrap: wrap; margin: 1.5rem 0; }
.store-badges a { display: inline-flex; align-items: center; height: 44px; padding: 0 1rem; border: 1px solid currentColor; border-radius: 8px; text-decoration: none; }
</style>
