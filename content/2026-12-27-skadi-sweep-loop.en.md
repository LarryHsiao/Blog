+++
date = "2026-12-27"
title = "How skadi Sweeps Tickets on a Schedule"
description = "How skadi goes through the tickets on an issue tracker on its own, how it waits longer when nothing happens, and why the wait used to stay at 5 minutes."
slug = "skadi-sweep-loop"
[taxonomies]
tags = ["Claude Code", "Agent", "Workflow"]
[extra]
ai_model = "Claude"
+++

In [Put the Plan on the Ticket](/en/put-the-plan-on-the-ticket/) I mentioned that [skadi](https://github.com/larryhsiao/skadi) (my Claude Code setup) has a few sweepers that go through all the tickets from time to time and move the work forward. I only gave them one sentence back then, so this post fills in how they run, plus a problem I fixed last month.

The whole thing looks roughly like this:

<div class="skadi-loop" data-lang="en"></div>
<script src="/skadi-loop.js" defer></script>

### How it runs

There are two parts, the sweep and the loop.

A sweep runs once and ends. Take `/anduin` as an example: it goes through the tickets of one project, writes plans for the ones that need a plan, and opens PRs for the ones already approved. A ticket without a plan is only picked up after someone comments `[FRIEND]` on it, so the first run doesn't post a plan on every ticket.

The loop is `/amon-sul`, which wraps around a sweep. After each sweep it looks at the result and decides how long to wait before the next one. If something happened it comes back in 5 minutes, otherwise the wait gets longer each time, up to 1 hour (that's the longest the tool can wait in one go).

Approval is still done by a person. Comment `[APPROVE]` on the ticket and the next sweep picks it up (on YouTrack it writes a code skeleton first, which needs a second approval). After that, though, `/anduin` opens the PR without asking you again. It opens at most 3 per run by default, and you can change that with `--max`.

Besides `/anduin`, the loop can also run these sweeps:

- `/glorfindel`: only writes plans
- `/aule`: only handles tickets that are already approved
- `/rhovanion`: runs `/anduin` for every project on a list, and skips projects with no updated tickets
- `/moria`: goes through a list of repos, makes the changes asked for in PR comments, and commits them

### The wait that stayed at 5 minutes

The original check was that any result other than "quiet" counted as something happening. That included errors and aborted work, and even tickets that were already approved and just sitting there. One stuck ticket was enough to make every run count as something happening, so the wait was always 5 minutes even though nothing on the board had changed.

Now it only counts when something was actually written, such as posting a plan, opening a PR, or changing a ticket's state. A stuck ticket won't fix itself no matter how many times the sweep runs, so the wait gets longer as usual, and every report names the ticket until someone deals with it.

### Before you use it

- Run `/anduin` with `--confirm` by hand once and answer all the missing settings. When it runs unattended it won't stop to ask. A ticket with a missing setting only gets a line in the report and then stays where it is.
- `/aule` and `/moria` need `--auto` inside the loop, and so does `/glorfindel` on Jira. Without it they stop and wait for your answer, the next run never gets scheduled, and there is no error message.
- When you close the session, the loop stops with it.
- You can limit the hours with `--active 09-18`. It won't sweep outside those hours (so no PRs in the middle of the night), but it still wakes up every hour to check the time.
- After two failed runs in a row it stops and sends you a push notification.
- Only one sweep runs on a project at a time, but that lock only works on the same computer.

If you just want to check on a project that rarely moves, cron is enough and you don't need this.
