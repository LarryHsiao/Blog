+++
date = "2026-12-20"
title = "Orthanc 的 Link 窗格 — 一眼看完所有會談"
description = "Orthanc 新增 Link 窗格，把回報狀態的會談畫進同一個場景，誰在忙、誰在等你，一眼看得出來，點一下就跳過去。"
slug = "orthanc-link-pane"
[taxonomies]
tags = ["Orthanc", "Claude Code"]
[extra]
ai_model = "Claude Sonnet 5.5"
+++

<figure>
<img src="/orthanc-link-pane.png" alt="Orthanc 的 Link 窗格"/>
</figure>

Orthanc 多了一個新東西：Link 窗格。

[Orthanc](/orthanc/) 是我自己做的終端機視窗，一扇窗裡分割出很多格。我拿它同時跑好幾個 Claude Code。

然後問題就來了。開到五、六格，誰還在忙？誰停下來等我回答？只能一格一格看。

每格的標題列已經有狀態圖示了。但我想要的是抬頭瞄一眼就知道。

### 它是什麼

按 `Cmd+Shift+L`（Windows 是 `Ctrl+Shift+L`），視窗的上緣或下緣會多出一條橫跨全寬的窗格。裡面是一個場景，每個會談是場景裡的一個角色。

忙碌、卡住、完成、出錯、閒置，看起來都不一樣。Link 窗格的標題列會數出忙碌、卡住、出錯、完成各幾個。

點一下角色，焦點就跳到那一格。

### 十個主題

同一件事，十種畫法：Heartbeat、Sequencer、Neural Link、City at Night、Night Sky、Village、Warp Drive、Power Grid、Night Train、Night Road。

Heartbeat 是心電圖，一個會談一條線，卡住的那條會閃黃色。City at Night 是工地，每回答一次，吊車就往上蓋一層。Night Train 是夜車，一個會談一節車廂，忙的越多，跑得越快。

老實說，看得最清楚的大概是前兩個。其他的比較像是好玩。但我就是想要好玩。

換主題：點窗格的標題，從選單挑。或是讓窗格取得焦點後按 `[`、`]`。

### 要注意的

只有同一個視窗裡、會回報狀態的程式才會出現。走的是 OSC 7501（Program Status Protocol）。Claude Code 2.1.295 以後的版本會回報，不用設定。普通的 shell 不會出現在裡面。

在 tmux 裡面的回報收不到。

### 下載

- [最新版本](https://github.com/LarryHsiao/orthanc/releases/latest)，Windows 和 macOS（12 以上）都有
- Link 窗格從 1.12.0 開始有，新主題是後面幾版陸續加的
- [Orthanc 介紹頁](/orthanc/)

有想法，或哪個主題看不清楚，到 GitHub [開 issue](https://github.com/LarryHsiao/orthanc/issues) 告訴我。
