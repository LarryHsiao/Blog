+++
date = "2026-12-27"
title = "The Loop That Couldn't Sleep — Running an Agent While Nobody Watches"
description = "How skadi's sweeps run across many tickets on their own, and why the hard part was deciding what counts as something happening."
slug = "the-loop-that-could-not-sleep"
[taxonomies]
tags = ["Claude Code", "Agent", "Workflow"]
[extra]
ai_model = "Claude"
+++

One ticket aborts. Nothing's wrong with the loop, the plan just has an open question nobody has answered. Five minutes later the loop comes back, tries again, aborts again. Five minutes later, again.

It was supposed to slow down when nothing was happening. But an abort counted as something happening.

Back in June, in [Put the Plan on the Ticket](/en/put-the-plan-on-the-ticket/), I gave these loops one sentence. Sweepers "periodically pass over every ticket and push the work onward from the markers". This is the rest of that sentence. The setup is [skadi](https://github.com/larryhsiao/skadi), my Claude Code config.

### What goes around

The names are Tolkien again. The parts are plain:

| Command | What one run does |
|---|---|
| `/glorfindel` | goes through one project's tickets, drafts or revises plans |
| `/aule` | takes the approved ones and opens PRs, 3 per run by default |
| `/anduin` | the first, then the second, in that order |
| `/rhovanion` | `/anduin` over every project on a list |
| `/moria` | goes through a list of repos and answers PR comments with commits |

Each of these runs once and stops. None of them is a loop.

The loop is a separate thing, `/amon-sul`. It takes one of the five, runs it, reads the result, and decides how long to wait before the next one. That's its whole job. It never writes to a ticket and never opens a PR.

### Where the human is

Still in there. Just not at the keyboard.

A ticket with no plan gets ignored until someone comments `[FRIEND]` on it. Otherwise the first run on a new project would drop a plan on every open ticket. Then the plan waits for `[APPROVE]`. On YouTrack there's a second wait after that, on a skeleton of the code.

So the loop never approves anything. It only notices that somebody did. You can approve from anywhere you can open the ticket, and the next run picks it up.

What it doesn't ask about is the PR. Once a ticket is approved, `/anduin` opens one with no further prompt. That's the default, and nothing in the command tells you so. The brakes: the cap of 3 per run, which `--max` can lower. Working hours. Or not starting the loop.

### Waiting longer when it's quiet

The wait depends on how many quiet runs came in a row:

| Quiet runs in a row | Next run in |
|---|---|
| 0 | 5 min |
| 1 | 10 min |
| 2 | 20 min |
| 3 | 30 min |
| 4 or more | 1 hour |

Something moves, back to 5 minutes. An hour is the ceiling because that's the longest single wait the tool allows.

And the counter isn't stored in a file. The loop writes the prompt for its own next run, and sticks the number on the end:

```
/amon-sul anduin youtrack PROJ --filter "#Unresolved" ::streak=3 ::errors=0
```

The next run reads it, strips it off, passes the rest along.

### What counts as something happening

This is the part that was wrong.

The old rule was roughly "anything that isn't quiet". An error counted. An abort counted. So did a dry run, which writes nothing at all. So did a ticket that was simply sitting there, already approved or already forged. Any one of those, and the counter went back to zero. Every run. The loop stayed at 5 minutes, on a board where nothing moved.

The fix landed on November 30. The rule now is one line: **a run counts as movement only if it wrote something.** A plan posted. A PR opened. A ticket closed because its PR merged. A state that really changed.

A stuck ticket doesn't count, because coming back faster doesn't help it. It needs a person. So the loop slows down, and names the ticket in every report until someone deals with it.

Errors got their own answer too. Before, there were only two results, moved or quiet, and some errors came out as quiet. Now error is a third result, with its own counter. Two failed runs in a row and the loop stops and sends a push notification.

### A question is a crash

When you're sitting there, an agent stopping to ask is good manners. In a loop, it's fatal.

The loop schedules its next run as the last thing it does. If something asks a question before that point, the turn ends there. No next run gets scheduled. And no error either. It just isn't running anymore.

So with `--auto`, nothing is allowed to ask. If a setting is missing, that ticket gets a line in the report saying which one, and the run carries on. The questions get answered beforehand: run the same sweep once by hand, with prompts on, and only then start the loop.

[The Only Gate That Waits](/en/the-only-gate-that-waits/) was about picking the one place to stop for a human. Here it's the opposite. The stopping has to happen before you leave.

### Not paying for quiet projects

Planning costs a lot. Finding out that nothing changed shouldn't.

`/rhovanion` remembers when it last ran each project. Before doing anything, it asks the tracker one question: how many tickets changed since then? Zero, skip. One query instead of a whole pipeline.

If a run ends with an error or an abort, the remembered time doesn't move, so the unfinished work still shows up next time.

There's a small silliness in it. A run that posts a plan has changed a ticket. So the next check sees movement, which was itself, and runs once more, usually for nothing. Then it settles.

### Two sessions, one ticket

Nothing used to stop two sessions from planning the same ticket. Now a sweep takes a lock, one per project for tickets, one per repo for PR comments. If another session has it, the sweep backs off and counts as quiet. Not an error, somebody's already on it. But planning a single ticket by hand still takes no lock.

### What it still can't do

- It lives in one session. Close the session and the loop is gone.
- It can't sleep through the night. You can give it working hours, so it won't open a PR at 3 a.m., but it still wakes every hour to look at the clock. For checking a dead board now and then, cron is better.
- The locks only work on one machine.
- `/rhovanion` only watches the tracker. Merge a PR and the ticket doesn't change, so it won't notice until something else in that project moves.
- One broken project on the list makes the whole run an error. Two in a row and the loop stops, even if the other projects were fine.

The waiting table was never the problem. Five, ten, twenty, thirty, sixty. What needed fixing was the word "moved".
