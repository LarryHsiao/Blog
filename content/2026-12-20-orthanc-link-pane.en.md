+++
date = "2026-12-20"
title = "Orthanc's Link Pane — Every Session at a Glance"
description = "Orthanc's new Link pane draws every session that reports its status into one scene, so you can see who is busy and who is waiting, and click to jump there."
slug = "orthanc-link-pane"
[taxonomies]
tags = ["Orthanc", "Claude Code"]
[extra]
ai_model = "Claude Sonnet 5.5"
+++

<figure>
<img src="/orthanc-link-pane.png" alt="The Link pane in Orthanc"/>
</figure>

Orthanc has a new thing: the Link pane.

[Orthanc](/en/orthanc/) is a terminal window I made. One window, split into many panes. I use it to run several Claude Code sessions at once.

And then the problem shows up. Five or six panes in, who is still working? Who stopped and is waiting for me? You end up checking them one by one.

Each pane bar already has a status mark. But I wanted to look up once and know.

### What it is

Press `Cmd+Shift+L` (`Ctrl+Shift+L` on Windows) and a full-width pane docks along the top or bottom of the window. Inside is a scene. Each session is one figure in it.

Working, blocked, done, failed and idle all look different. The Link pane's own bar counts the working, blocked, failed and done ones.

Click a figure and focus jumps to that pane.

### Ten themes

Same information, ten ways to draw it: Heartbeat, Sequencer, Neural Link, City at Night, Night Sky, Village, Warp Drive, Power Grid, Night Train, Night Road.

Heartbeat is a heart monitor, one line per session, and a blocked one blinks yellow. City at Night is a building site, where each answer is one more floor set down by a crane. Night Train is a train running through the night, one carriage per session, faster the more of them are working.

Honestly, the first two are probably the easiest to read. The rest are more for fun. But I wanted the fun.

To switch, click the pane's title and pick from the menu. Or give the pane focus and press `[` or `]`.

### Good to know

Only programs in that window that report their status show up. The reports travel over OSC 7501, the Program Status Protocol. Claude Code 2.1.295 and later does this, with nothing to set up. A plain shell won't appear.

Reports from inside tmux don't get through.

### Get it

- [Latest release](https://github.com/LarryHsiao/orthanc/releases/latest), for Windows and macOS (12 or later)
- The Link pane arrived in 1.12.0, and newer themes came in the releases after
- [Orthanc page](/en/orthanc/)

If you have thoughts, or a theme is hard to read, [open an issue](https://github.com/LarryHsiao/orthanc/issues) on GitHub.
