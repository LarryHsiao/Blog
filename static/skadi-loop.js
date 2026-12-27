// Animated sketch of skadi's /amon-sul loop. Every frame is a pure function of t.
// Mounts on every <div class="skadi-loop" data-lang="zh">; load this file with defer.
(() => {
  'use strict';
  const TEXT = {
    zh: {
      label: '動畫：迴圈跑八輪，有動靜時隔 5 分鐘，沒動靜時間隔逐漸拉長到 1 小時',
      stations: ['掃描一次', '看結果', '決定等多久', '排下一輪'],
      round: n => `第 ${n} 輪`, wait: '下一輪', units: ['5 分鐘', '10 分鐘', '20 分鐘', '30 分鐘', '1 小時'],
      ticket: { a: '票 A', b: '票 B' },
      state: { none: '還沒有計畫', plan: '計畫寫好，等核准', approved: '已核准', pr: 'PR 已開', stuck: '卡住，需要人處理' },
      timeline: '時間軸', oldRule: '改之前：一直是 5 分鐘', play: '播放', pause: '暫停', restart: '重播',
      captions: [
        '第一輪掃到票 A，寫好計畫貼上去。有動靜，5 分鐘後再來。',
        '票 A 在等人核准，這輪沒事做，改成 10 分鐘後。',
        '還是沒動靜，拉長到 20 分鐘。這段時間有人到票上核准了。',
        '掃到核准，開 PR。有動靜，回到 5 分鐘。',
        '再看票 B：已經核准，但計畫裡還有問題沒回答，PR 開不成。沒寫入東西，不算有動靜。',
        '票 B 還是一樣，間隔照常拉長，報告裡會列出它。',
        '還是卡著，30 分鐘。',
        '1 小時，之後就維持這個間隔，直到有動靜為止。',
      ],
    },
    en: {
      label: 'Animation: the loop runs eight times, waiting 5 minutes after a run that did something and longer, up to 1 hour, while nothing happens',
      stations: ['Sweep once', 'Read result', 'Decide the wait', 'Book next run'],
      round: n => `Run ${n}`, wait: 'Next run in', units: ['5 min', '10 min', '20 min', '30 min', '1 hour'],
      ticket: { a: 'Ticket A', b: 'Ticket B' },
      state: { none: 'No plan yet', plan: 'Planned, needs approval', approved: 'Approved', pr: 'PR opened', stuck: 'Stuck, needs a person' },
      timeline: 'Timeline', oldRule: 'Before: always 5 min', play: 'Play', pause: 'Pause', restart: 'Replay',
      captions: [
        'The first run finds ticket A and posts a plan. Something happened, so it comes back in 5 minutes.',
        'Ticket A is waiting for approval and there is nothing to do, so the next run is in 10 minutes.',
        'Still nothing, so 20 minutes. Meanwhile someone approves the plan on the ticket.',
        'It finds the approval and opens a PR. Something happened, so back to 5 minutes.',
        'Now ticket B: approved, but its plan still has an unanswered question, so no PR. Nothing was written, so it does not count.',
        'Ticket B is the same. The wait gets longer as usual, and the report lists the ticket.',
        'Still stuck, 30 minutes.',
        '1 hour, and it stays there until something happens.',
      ],
    },
    jp: {
      label: 'アニメーション：ループが八回走り、動きがあれば 5 分後、なければ間隔を最長 1 時間まで延ばす',
      stations: ['スイープ', '結果を見る', '待ち時間を決める', '次を予約'],
      round: n => `${n} 回目`, wait: '次の回まで', units: ['5 分', '10 分', '20 分', '30 分', '1 時間'],
      ticket: { a: 'チケット A', b: 'チケット B' },
      state: { none: '計画なし', plan: '計画あり、承認待ち', approved: '承認済み', pr: 'PR を開いた', stuck: '詰まり、人の対応待ち' },
      timeline: 'タイムライン', oldRule: '修正前：ずっと 5 分', play: '再生', pause: '一時停止', restart: 'もう一度',
      captions: [
        '一回目でチケット A を見つけ、計画を投稿する。動きがあったので、次は 5 分後。',
        'チケット A は承認待ちで、やることがない。次は 10 分後。',
        'まだ動きがないので 20 分に延ばす。そのあいだに、誰かがチケットで承認した。',
        '承認を見つけて PR を開く。動きがあったので 5 分に戻る。',
        '今度はチケット B を見る。承認済みだが、計画に未回答の質問が残っていて PR を開けない。何も書き込んでいないので、動きなしと数える。',
        'チケット B は変わらず。間隔は普段どおり延ばし、このチケットを報告に載せる。',
        'まだ詰まったまま。30 分。',
        '1 時間。動きがあるまで、この間隔のまま続く。',
      ],
    },
  };
  // One row per round: ladder rung after it, and each ticket's state once the scan lands.
  const ROUNDS = [
    { rung: 0, a: 'plan' }, { rung: 1, a: 'plan' }, { rung: 2, a: 'plan', approves: true },
    { rung: 0, a: 'pr' }, { rung: 1, a: 'pr', b: 'stuck' }, { rung: 2, a: 'pr', b: 'stuck' },
    { rung: 3, a: 'pr', b: 'stuck' }, { rung: 4, a: 'pr', b: 'stuck' },
  ];
  const ROUND_SECONDS = 4.5;
  const TOTAL = ROUNDS.length * ROUND_SECONDS;
  // Fractions of a round at which things happen.
  const SCAN_LANDS = 0.12, WAIT_DECIDED = 0.45, LAP_ENDS = 0.7, APPROVED_AT = 0.8;
  const RING = { x: 170, y: 288, r: 108 };
  const BAR = { x: 372, y: 192, step: 38, widths: [36, 62, 94, 130, 176] };
  const CSS = `
    :host { display: block; margin: 1.5rem 0; }
    svg { display: block; width: 100%; height: auto; background: var(--background, #eee8d5);
          border: 1px solid var(--border, #d6cfba); border-radius: 8px; }
    text { font-family: inherit; font-size: 20px; fill: var(--text-main, #4a6068); }
    .strong { font-weight: 700; fill: var(--text-bright, #073642); }
    .big { font-size: 24px; } .mid { text-anchor: middle; }
    .card { fill: var(--background-body, #fdf6e3); stroke: var(--border-bright, #93a1a1); }
    .ring { fill: none; stroke: var(--border-bright, #93a1a1); stroke-width: 3; }
    .node { fill: var(--background-body, #fdf6e3); stroke: var(--links, #755c00); stroke-width: 2.5; }
    .node.on, .dot { fill: var(--links, #755c00); }
    .bar { fill: var(--border-bright, #93a1a1); opacity: .45; }
    .bar.on { fill: var(--links, #755c00); opacity: 1; }
    text.good { fill: #556f00; } text.bad { fill: #a8110f; }
    .card.good { stroke: #556f00; stroke-width: 2.5; }
    .card.bad { stroke: #a8110f; stroke-width: 2.5; }
    .caption { min-height: 3.2em; margin: .6rem 0; line-height: 1.6; }
    .controls { display: flex; gap: .6rem; align-items: center; }
    button { font: inherit; font-size: .9rem; padding: .35rem .9rem; cursor: pointer; border-radius: 6px;
             white-space: nowrap; color: var(--text-bright, #073642); background: var(--background, #eee8d5);
             border: 1px solid var(--border-bright, #93a1a1); }
    button:focus-visible { outline: 2px solid var(--focus, #268bd2); outline-offset: 2px; }
    input { flex: 1; min-width: 0; accent-color: var(--links, #755c00); }`;

  const clamp = x => Math.min(1, Math.max(0, x));
  const ease = x => (x < 0.5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2);
  const onRing = turn => {
    const a = (turn - 0.25) * 2 * Math.PI;
    return [RING.x + RING.r * Math.cos(a), RING.y + RING.r * Math.sin(a)];
  };

  function cardMarkup(s, id, x) {
    return `<g id="${id}"><rect class="card" x="${x}" y="20" width="290" height="82" rx="8"/>
      <text class="strong" x="${x + 16}" y="52">${s.ticket[id]}</text>
      <text class="state" x="${x + 16}" y="84"></text></g>`;
  }
  function ringMarkup(s) {
    // Top and bottom labels sit outside the ring, the side ones just inside it.
    const spots = [[170, 158, 'middle'], [254, 252, 'end'], [170, 432, 'middle'], [86, 338, 'start']];
    return `<circle class="ring" cx="${RING.x}" cy="${RING.y}" r="${RING.r}"/>` + spots.map(([x, y, anchor], i) => {
      const [cx, cy] = onRing(i / spots.length);
      return `<circle class="node" cx="${cx}" cy="${cy}" r="9"/>
        <text x="${x}" y="${y}" text-anchor="${anchor}">${s.stations[i]}</text>`;
    }).join('');
  }
  function ladderMarkup(s) {
    return BAR.widths.map((w, i) => {
      const y = BAR.y + i * BAR.step;
      return `<rect class="bar" x="${BAR.x}" y="${y}" width="${w}" height="22" rx="4"/>
        <text class="unit" x="${BAR.x + w + 10}" y="${y + 18}">${s.units[i]}</text>`;
    }).join('');
  }
  function markup(s) {
    return `<style>${CSS}</style>
      <svg viewBox="0 0 640 450" role="img" aria-label="${s.label}">
        ${cardMarkup(s, 'a', 20)}${cardMarkup(s, 'b', 330)}${ringMarkup(s)}
        <text id="round" class="strong big mid" x="${RING.x}" y="${RING.y + 9}"></text>
        <text class="strong" x="${BAR.x}" y="172">${s.wait}</text>${ladderMarkup(s)}
        <text id="old" class="bad" x="${BAR.x}" y="418">${s.oldRule}</text>
        <circle class="dot" r="13"/></svg>
      <p class="caption"></p>
      <div class="controls"><button type="button"></button>
        <input type="range" min="0" max="${TOTAL}" step="0.05" value="0" aria-label="${s.timeline}"></div>`;
  }

  function ticketState(id, i, p) {
    const now = ROUNDS[i], before = ROUNDS[i - 1] || { a: 'none' };
    if (id === 'a' && now.approves && p >= APPROVED_AT) return 'approved';
    if (p >= SCAN_LANDS) return now[id];
    return id === 'a' && before.approves ? 'approved' : before[id];
  }

  function painter(root, s) {
    const $ = q => root.querySelector(q), $$ = q => [...root.querySelectorAll(q)];
    const nodes = $$('.node'), bars = $$('.bar'), units = $$('.unit');
    const tone = { approved: 'good', pr: 'good', stuck: 'bad' };
    const paintTicket = (id, i, p) => {
      const state = ticketState(id, i, p);
      $(`#${id}`).style.opacity = state ? 1 : 0;
      $(`#${id} .state`).textContent = state ? s.state[state] : '';
      $(`#${id} .state`).setAttribute('class', `state ${tone[state] || ''}`);
      $(`#${id} .card`).setAttribute('class', `card ${tone[state] || ''}`);
    };
    return t => {
      const i = Math.min(ROUNDS.length - 1, Math.floor(t / ROUND_SECONDS));
      const p = t / ROUND_SECONDS - i;
      const before = ROUNDS[i - 1] || { rung: -1 };
      const turn = ease(clamp(p / LAP_ENDS));
      const [x, y] = onRing(turn);
      $('.dot').setAttribute('cx', x);
      $('.dot').setAttribute('cy', y);
      nodes.forEach((n, k) => n.classList.toggle('on', Math.floor(turn * nodes.length + 0.05) % nodes.length === k));
      const shown = p >= WAIT_DECIDED ? ROUNDS[i] : before;
      bars.forEach((b, k) => b.classList.toggle('on', k === shown.rung));
      units.forEach((u, k) => u.classList.toggle('strong', k === shown.rung));
      paintTicket('a', i, p);
      paintTicket('b', i, p);
      $('#round').textContent = s.round(i + 1);
      $('#old').style.opacity = shown.b ? 1 : 0;
      $('.caption').textContent = s.captions[i];
    };
  }

  function mount(host) {
    const s = TEXT[host.dataset.lang] || TEXT.zh;
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = markup(s);
    const paint = painter(root, s);
    const slider = root.querySelector('input'), button = root.querySelector('button');
    let t = 0, last = null, pending = 0;
    let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;

    const render = () => {
      paint(t);
      slider.value = t;
      slider.setAttribute('aria-valuetext', root.querySelector('.caption').textContent);
      button.textContent = playing ? s.pause : t >= TOTAL ? s.restart : s.play;
    };
    const frame = now => {
      if (!playing) return;
      if (last !== null) t = Math.min(TOTAL, t + (now - last) / 1000);
      last = now;
      if (t >= TOTAL) playing = false;
      render();
      pending = requestAnimationFrame(frame);
    };
    const start = () => { cancelAnimationFrame(pending); last = null; pending = requestAnimationFrame(frame); };
    button.addEventListener('click', () => {
      playing = !playing;
      if (playing && t >= TOTAL) t = 0;
      render();
      if (playing) start();
    });
    slider.addEventListener('input', () => { playing = false; t = Number(slider.value); render(); });
    render();
    // Start only once the reader can see it.
    const seen = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      seen.disconnect();
      if (playing) start();
    }, { threshold: 0.4 });
    seen.observe(host);
  }
  document.querySelectorAll('.skadi-loop').forEach(mount);
})();
