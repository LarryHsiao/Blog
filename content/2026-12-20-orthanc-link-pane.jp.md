+++
date = "2026-12-20"
title = "Orthanc の Link ペイン — 全セッションをひと目で"
description = "Orthanc の新しい Link ペインは、状態を報告するセッションを一つの情景に描きます。誰が作業中で誰が待っているかが分かり、クリックでそこへ飛べます。"
slug = "orthanc-link-pane"
[taxonomies]
tags = ["Orthanc", "Claude Code"]
[extra]
ai_model = "Claude Sonnet 5.5"
+++

<figure>
<img src="/orthanc-link-pane.png" alt="Orthanc の Link ペイン"/>
</figure>

Orthanc に新しいものが増えました。Link ペインです。

[Orthanc](/jp/orthanc/) は自分で作ったターミナルです。一つのウィンドウを何枚ものペインに分割できます。Claude Code をいくつも同時に走らせるのに使っています。

で、困るんです。五つ、六つと開くと、どれがまだ作業中？どれが止まって返事を待ってる？一枚ずつ見て回るしかない。

各ペインのバーには、もう状態のマークがあります。でも欲しかったのは、ちらっと見れば分かるもの。

### どんなものか

`Cmd+Shift+L`（Windows は `Ctrl+Shift+L`）を押すと、ウィンドウの上か下に、横幅いっぱいのペインが出ます。中は一つの情景。セッション一つが、その中の一つのキャラクターになります。

作業中、ブロック中、完了、エラー、待機。それぞれ見た目が違います。Link ペインのバーには、作業中・ブロック中・エラー・完了の数が出ます。

キャラクターをクリックすると、そのペインにフォーカスが移ります。

### 十のテーマ

同じ情報を、十通りの描き方で。Heartbeat、Sequencer、Neural Link、City at Night、Night Sky、Village、Warp Drive、Power Grid、Night Train、Night Road。

Heartbeat は心電図で、一セッションが一本の線。ブロックされると黄色く点滅します。City at Night は工事現場で、回答のたびにクレーンが一階ずつ積みます。Night Train は夜行列車。一セッションが一両で、作業中のセッションが多いほど速く走ります。

正直、いちばん読みやすいのは最初の二つだと思います。ほかは遊びに近い。でも、その遊びが欲しかった。

テーマの切り替えは、ペインのタイトルをクリックしてメニューから選ぶ。または、ペインにフォーカスを当てて `[` か `]`。

### 知っておくこと

出てくるのは、同じウィンドウの中で状態を報告するプログラムだけです。仕組みは OSC 7501（Program Status Protocol）。Claude Code 2.1.295 以降は対応していて、設定はいりません。ただのシェルは出てきません。

tmux の中からの報告は届きません。

### ダウンロード

- [最新版](https://github.com/LarryHsiao/orthanc/releases/latest)。Windows と macOS（12 以降）に対応
- Link ペインは 1.12.0 から。新しいテーマはその後のリリースで追加されました
- [Orthanc のページ](/jp/orthanc/)

気づいたことや、読みにくいテーマがあれば、GitHub で [issue を立てて](https://github.com/LarryHsiao/orthanc/issues)教えてください。
