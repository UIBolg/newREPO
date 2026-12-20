/* Vibz prototype — hash-routed, no build step. */
(function () {
  const { stations, authors, articles, trending } = window.VIBZ;
  const byId = Object.fromEntries(stations.map((s) => [s.id, s]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const NOW = Date.now();
  const HOUR = 3600e3;
  const store = {
    get(k, d) { try { const v = localStorage.getItem('vibz:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('vibz:' + k, JSON.stringify(v)); } catch { /* private mode */ } },
  };

  articles.forEach((a, i) => {
    a.i = i;
    a.ts = NOW - a.hoursAgo * HOUR;
    a.s = byId[a.station];
    a.baseLikes = 40 + ((i * 97) % 380);
    a.ratingAvg = (3.6 + ((i * 7) % 13) / 10).toFixed(1);
    a.ratingCount = 60 + ((i * 53) % 400);
  });
  const newest = [...articles].sort((a, b) => b.ts - a.ts);
  const find = (id) => articles.find((a) => a.id === id);

  /* First visit: pretend the reader was last here two days ago, so "since you last tuned in" has something to show. */
  if (store.get('lastSeen') == null) store.set('lastSeen', NOW - 48 * HOUR);
  const lastSeen = () => store.get('lastSeen', NOW);
  const isNew = (a) => a.ts > lastSeen();

  /* ───────── helpers ───────── */
  const freqPos = (f) => ((parseFloat(f) - 87.5) / (108 - 87.5)) * 100;
  const ago = (a) => {
    const h = a.hoursAgo;
    if (h < 1) return 'Just now';
    if (h < 24) return h + 'h ago';
    if (h < 48) return 'Yesterday';
    return new Date(a.ts).toLocaleDateString('en-GB', { weekday: 'long' });
  };
  const initials = (n) => n.split(' ').map((p) => p[0]).join('');
  const sv = (s) => `--c:${s.color};--on:${s.on}`;
  const icon = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 7h18M3 12h12M3 17h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z"/></svg>',
    heartFill: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>',
    signal: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="14" width="3" height="6" rx="1"/><rect x="8" y="11" width="3" height="9" rx="1"/><rect x="13" y="8" width="3" height="12" rx="1"/><rect x="18" y="4" width="3" height="16" rx="1"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  };

  /* Generated cover art: one pattern family per article, coloured by station. No image downloads. */
  function art(a, seed = a.i) {
    const s = a.s || a;
    const ink = s.on;
    const k = seed % 4;
    let g = '';
    if (k === 0) {
      for (let r = 0; r < 7; r++) {
        let d = `M0 ${120 + r * 60}`;
        for (let x = 0; x <= 800; x += 20) d += ` L${x} ${120 + r * 60 + Math.sin((x / 800) * Math.PI * (3 + r) + seed) * (16 + r * 6)}`;
        g += `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${3 + (r % 3)}" opacity="${0.25 + r * 0.1}"/>`;
      }
    } else if (k === 1) {
      const cx = 520 + (seed % 3) * 60, cy = 260;
      for (let r = 380; r > 20; r -= 38) g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${ink}" stroke-width="5" opacity="${0.2 + (380 - r) / 600}"/>`;
      g += `<circle cx="${cx}" cy="${cy}" r="28" fill="${ink}"/>`;
    } else if (k === 2) {
      for (let y = 20; y < 600; y += 36) for (let x = 20; x < 800; x += 36) {
        const d = Math.hypot(x - 560, y - 220) / 520;
        const r = Math.max(1.5, 14 * (1 - d));
        g += `<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="${ink}"/>`;
      }
    } else {
      for (let x = -600; x < 900; x += 70) g += `<path d="M${x} 600 L${x + 600} 0" stroke="${ink}" stroke-width="${18 + ((x / 70) % 3) * 8}" opacity=".85"/>`;
      g += `<rect x="440" y="120" width="260" height="260" rx="130" fill="${s.color}"/><rect x="500" y="180" width="140" height="140" rx="70" fill="${ink}"/>`;
    }
    return `<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="800" height="600" fill="${s.color}"/>${g}</svg>`;
  }
  const wave = (color) => {
    let d = 'M0 50';
    for (let x = 0; x <= 400; x += 8) d += ` L${x} ${50 + Math.sin(x / 14) * Math.sin(x / 70) * 40}`;
    return `<svg class="wave" viewBox="0 0 400 100" aria-hidden="true"><path d="${d}" fill="none" stroke="${color}" stroke-width="4"/></svg>`;
  };

  /* ───────── shared pieces ───────── */
  function tuner(active) {
    const a = byId[active];
    const x = a ? freqPos(a.freq) : 50;
    return `<nav class="tuner" aria-label="Stations" style="--x:${x}%">
      <div class="tuner__scale"></div>
      <div class="tuner__needle"></div>
      ${stations.map((s) => `<a class="tuner__station" href="#/station/${s.id}" style="left:${freqPos(s.freq)}%;${sv(s)}" data-freq="${freqPos(s.freq)}" ${s.id === active ? 'aria-current="page"' : ''}>
        <span class="mono">${s.freq}</span><b>${s.name}</b></a>`).join('')}
    </nav>`;
  }

  function byline(a) {
    const au = authors[a.author];
    return `<div class="byline"><span class="avatar" aria-hidden="true">${initials(au.name)}</span>
      <span><strong>${au.name}</strong></span>${au.guest ? '<span class="badge badge--guest">Guest</span>' : ''}<span>· ${a.read} min</span></div>`;
  }

  function card(a, opts = {}) {
    return `<a class="card" href="#/article/${a.id}" style="${sv(a.s)}">
      <div class="cover">${art(a)}${opts.freq !== false ? `<span class="cover__freq">${a.s.freq}</span>` : ''}</div>
      <div>
        <div class="card__meta"><span class="mono eyebrow"><span class="dot"></span>${a.s.name}</span><span class="mono">${ago(a)}</span>${isNew(a) ? '<span class="badge badge--new">New</span>' : ''}</div>
        <h3 class="card__title" style="margin-top:8px">${a.title}</h3>
      </div>
      <p class="card__dek">${a.dek}</p>
      ${byline(a)}
    </a>`;
  }

  function setStation(s) {
    const root = document.documentElement.style;
    root.setProperty('--station', s ? s.color : '#FF3D8B');
    root.setProperty('--on-station', s ? s.on : '#15132B');
  }

  function renderMasthead(active) {
    $('#masthead').innerHTML = `<div class="wrap masthead__bar">
        <a class="logo" href="#/" aria-label="Vibz home">vibz<i>.</i></a>
        <div class="tuner-desk" style="flex:1;display:flex;justify-content:center">${tuner(active)}</div>
        <div class="masthead__actions">
          <button class="icon-btn" data-action="search" aria-label="Search">${icon.search}</button>
          <button class="icon-btn" data-action="menu" aria-label="Open menu">${icon.menu}</button>
        </div>
      </div>
      <div class="masthead__tuner">${tuner(active)}</div>`;
  }

  function renderFooter() {
    $('#footer').innerHTML = `<div class="wrap">
      <div class="footer__grid">
        <div><h4>About</h4><p style="margin:0;max-width:40ch">Vibz is six stations on one dial: the stories worth your time on lifestyle, health, news, music, movies and gadgets.</p></div>
        <div><h4>Stations</h4><ul>${stations.map((s) => `<li><a href="#/station/${s.id}"><span class="mono">${s.freq}</span> ${s.name}</a></li>`).join('')}</ul></div>
        <div><h4>Vibz</h4><ul><li><a href="#/" data-action="scroll-drop">The Friday Drop</a></li><li><a href="#/write">Write for Vibz</a></li><li><a href="#/" data-action="scroll-insta">Instagram</a></li></ul></div>
      </div>
      <p class="footer__big" aria-hidden="true">vibz<i>.</i></p>
      <small>A UX portfolio concept. All articles, people and numbers are placeholder content.</small>
    </div>`;
  }

  /* ───────── pages ───────── */
  function sinceStrip() {
    const fresh = newest.filter(isNew);
    if (!fresh.length) {
      return `<div class="since since--clear" role="region" aria-label="New since your last visit"><span class="since__pulse"></span>
        <span><strong>You're all caught up.</strong> New stories will show up here, so you don't have to go hunting for them.</span></div>`;
    }
    const when = new Date(lastSeen()).toLocaleDateString('en-GB', { weekday: 'long' });
    return `<div class="since" role="region" aria-label="New since your last visit">
      <span class="since__pulse" aria-hidden="true"></span>
      <span><span class="since__count">${fresh.length} new</span> since ${when}</span>
      <div class="since__chips">${fresh.map((a) => `<a href="#/article/${a.id}" style="${sv(a.s)}"><span class="dot"></span>${a.title}</a>`).join('')}</div>
      <button class="since__done" data-action="caught-up">Mark all as read</button>
    </div>`;
  }

  function home() {
    setStation(null);
    const feat = newest.filter((a) => a.featured);
    const [lead, ...side] = feat;
    const rest = newest.filter((a) => !feat.slice(0, 3).includes(a));
    return `<div class="wrap page-enter">
      ${sinceStrip()}
      <section class="hero" aria-label="Featured stories">
        <div class="hero__lead">${card(lead)}</div>
        <div class="hero__side">${side.slice(0, 2).map((a) => card(a)).join('')}</div>
      </section>

      <section class="section" aria-labelledby="stations-h">
        <div class="section__head"><h2 class="display section__title" id="stations-h">Pick a station</h2>
          <p style="margin:0;color:var(--muted);max-width:36ch">Six topics, one dial. Each station has its own colour, so you always know where you are.</p></div>
        <div class="stations">${stations.map((s) => {
          const latest = newest.find((a) => a.station === s.id);
          const n = newest.filter((a) => a.station === s.id && isNew(a)).length;
          return `<a class="station-tile" href="#/station/${s.id}" style="${sv(s)}">
            ${wave(s.on)}
            <span class="station-tile__freq">${s.freq}</span>
            <span><span class="station-tile__name">${s.name}${n ? `<span class="badge badge--new">${n} new</span>` : ''}</span>
            <span class="station-tile__latest">Latest: ${latest.title}</span></span>
          </a>`; }).join('')}</div>
      </section>

      <section class="section" aria-labelledby="latest-h">
        <div class="section__head"><h2 class="display section__title" id="latest-h">On air now</h2></div>
        <div class="grid">${rest.slice(0, 6).map((a) => card(a)).join('')}</div>
      </section>

      <section class="section" id="drop" aria-labelledby="drop-h">${dropForm()}</section>

      <section class="section" id="insta" aria-labelledby="insta-h">
        <div class="section__head"><h2 class="display section__title" id="insta-h">@vibz on Instagram</h2>
          <a class="btn btn--ghost" href="https://instagram.com" target="_blank" rel="noopener">Follow @vibz</a></div>
        <div class="insta">${newest.slice(0, 6).map((a, i) => `<a href="#/article/${a.id}" style="${sv(a.s)}" aria-label="Instagram post: ${a.title}">${art(a, i + 1)}<span>♥ ${(a.baseLikes * 7).toLocaleString()}</span></a>`).join('')}</div>
      </section>
    </div>`;
  }

  function dropForm() {
    return `<div class="drop">
      <div><h2 class="display" id="drop-h">The Friday Drop</h2>
        <p>One email every Friday at 8am with the week's six best stories from the stations you pick. No daily emails, and you can leave in one click.</p></div>
      <form class="form" data-form="drop" novalidate>
        <fieldset class="chips"><legend>Your stations</legend>
          ${stations.map((s) => `<label class="chip" style="${sv(s)}"><input type="checkbox" name="st" value="${s.id}" ${['music', 'gadgets'].includes(s.id) ? 'checked' : ''}><span><span class="dot"></span>${s.name}</span></label>`).join('')}
        </fieldset>
        <label class="sr" for="drop-email">Email address</label>
        <div class="field"><input id="drop-email" type="email" name="email" placeholder="you@example.com" autocomplete="email"><button class="btn btn--station" type="submit">Get the Drop</button></div>
        <p class="form__msg" aria-live="polite"></p>
      </form>
    </div>`;
  }

  function station(id, sort = 'latest') {
    const s = byId[id];
    if (!s) return notFound();
    setStation(s);
    let list = newest.filter((a) => a.station === id);
    if (sort === 'liked') list = [...list].sort((a, b) => likeCount(b) - likeCount(a));
    if (sort === 'quick') list = list.filter((a) => a.read <= 5);
    const others = stations.filter((o) => o.id !== id);
    return `<div class="page-enter">
      <section class="cat-hero">${wave(s.on)}
        <div class="wrap">
          <p class="mono" style="margin:0 0 8px">Now tuned to</p>
          <p class="cat-hero__freq" aria-hidden="true">${s.freq}<small>FM</small></p>
          <div class="cat-hero__row">
            <div><h1 class="display">${s.name}</h1><p>${s.tagline}</p></div>
            <p class="mono" style="margin:0">${list.length} ${list.length === 1 ? 'story' : 'stories'}</p>
          </div>
        </div>
      </section>
      <div class="wrap">
        <div class="tabs" role="tablist" aria-label="Sort stories">
          ${[['latest', 'Latest'], ['liked', 'Most liked'], ['quick', 'Quick reads (5 min or less)']].map(([k, l]) => `<a class="tab" role="tab" aria-selected="${k === sort}" href="#/station/${id}/${k}">${l}</a>`).join('')}
        </div>
        ${list.length ? `<div class="grid">${list.map((a) => card(a)).join('')}</div>` : `<div class="empty">No quick reads on ${s.name} yet. <a href="#/station/${id}" style="font-weight:700;text-decoration:underline">Show all ${s.name} stories</a></div>`}
        <section class="section" style="margin-top:56px" aria-labelledby="switch-h">
          <div class="section__head"><h2 class="display section__title" id="switch-h">Change station</h2></div>
          <div class="stations">${others.map((o) => `<a class="station-tile" href="#/station/${o.id}" style="${sv(o)}">${wave(o.on)}<span class="station-tile__freq">${o.freq}</span><span class="station-tile__name">${o.name}</span></a>`).join('')}</div>
        </section>
      </div>
    </div>`;
  }

  const likes = () => store.get('likes', {});
  const liked = (a) => !!likes()[a.id];
  const likeCount = (a) => a.baseLikes + (liked(a) ? 1 : 0);
  const ratingFor = (a) => store.get('ratings', {})[a.id] || 0;
  const rateWords = ['', 'Not for me', 'Meh', 'Solid', 'Really good', 'Sent it to friends'];

  function article(id) {
    const a = find(id);
    if (!a) return notFound();
    setStation(a.s);
    const au = authors[a.author];
    const related = newest.filter((x) => x.station === a.station && x.id !== a.id).concat(newest.filter((x) => x.station !== a.station && x.id !== a.id)).slice(0, 3);
    const r = ratingFor(a);
    const body = a.body.map((p) => (p.startsWith('>') ? `<blockquote class="pull">${p.slice(1)}</blockquote>` : `<p>${p}</p>`)).join('');
    return `<article class="page--article page-enter" style="${sv(a.s)}" data-article="${a.id}">
      <div class="wrap">
        <header class="art-head">
          <a class="mono eyebrow" href="#/station/${a.s.id}"><span class="dot"></span>${a.s.freq} · ${a.s.name}</a>
          <h1 class="display">${a.title}</h1>
          <p class="dek">${a.dek}</p>
          <div class="byline"><span class="avatar" aria-hidden="true">${initials(au.name)}</span><span>By <strong>${au.name}</strong></span>${au.guest ? '<span class="badge badge--guest">Guest author</span>' : ''}<span>· ${ago(a)} · ${a.read} min read</span></div>
        </header>
        <div class="cover art-cover">${art(a)}</div>
        <div class="art-layout">
          <div class="rail" aria-label="Story actions">
            ${likeBtn(a, 'rail__btn')}<span class="rail__count" data-like-count>${likeCount(a)}</span>
            <div style="position:relative"><button class="rail__btn" data-action="share" aria-expanded="false" aria-label="Share">${icon.share}</button></div>
            <button class="rail__btn" data-action="goto-rate" aria-label="Rate this story">${icon.signal}</button>
          </div>
          <div>
            <aside class="tldr" aria-labelledby="tldr-h"><h2 class="mono" id="tldr-h">The short version</h2><ul>${a.tldr.map((t) => `<li>${t}</li>`).join('')}</ul></aside>
            <div class="prose">${body}</div>
            <section class="rate" id="rate" aria-labelledby="rate-h">
              <h2 class="display" id="rate-h">How was the signal?</h2>
              <div class="rate__meter" role="radiogroup" aria-label="Rate this story from 1 to 5">
                ${[1, 2, 3, 4, 5].map((n) => `<button class="rate__bar ${n <= r ? 'is-on' : ''}" role="radio" aria-checked="${n === r}" aria-label="${n} out of 5: ${rateWords[n]}" data-rate="${n}"></button>`).join('')}
              </div>
              <p class="rate__label" data-rate-label>${r ? `You rated it ${r}/5: ${rateWords[r]}.` : `Readers rate it ${a.ratingAvg}/5 from ${a.ratingCount} ratings. Tap a bar to add yours.`}</p>
            </section>
            <div class="author-card">
              <span class="avatar" aria-hidden="true">${initials(au.name)}</span>
              <div><h3>${au.name}${au.guest ? '<span class="badge badge--guest">Guest author</span>' : ''}</h3>
                <p class="mono" style="margin-top:4px">${au.role}</p>
                <p>${au.bio}</p>
                ${au.guest ? '<p style="margin-top:10px"><a href="#/write">Got a story? Write for Vibz</a></p>' : ''}</div>
            </div>
          </div>
          <aside class="art-aside">
            <div class="box"><h3>Up next on ${a.s.freq}</h3><p>${related[0].title}</p><p style="margin-top:12px"><a class="link-arrow" href="#/article/${related[0].id}">Read next ${icon.arrow}</a></p></div>
            <div class="box" style="background:var(--station);color:var(--on-station);border:0"><h3>Never check back for new stories</h3><p style="color:inherit;opacity:.85">Get the best of ${a.s.name} in the Friday Drop.</p><p style="margin-top:12px"><a class="link-arrow" href="#/" data-action="scroll-drop">Get the Drop ${icon.arrow}</a></p></div>
          </aside>
        </div>
        <section class="section" aria-labelledby="more-h">
          <div class="section__head"><h2 class="display section__title" id="more-h">Keep listening</h2><a class="link-arrow" href="#/station/${a.s.id}">All ${a.s.name} ${icon.arrow}</a></div>
          <div class="grid">${related.map((x) => card(x)).join('')}</div>
        </section>
      </div>
      <div class="mobile-bar" aria-label="Story actions">
        ${likeBtn(a, '', true)}
        <button data-action="share" aria-expanded="false">${icon.share}Share</button>
        <button data-action="goto-rate">${icon.signal}Rate</button>
      </div>
    </article>`;
  }

  function likeBtn(a, cls, label) {
    const on = liked(a);
    return `<button class="${cls}" data-action="like" aria-pressed="${on}" aria-label="${on ? 'Unlike' : 'Like'} this story">${on ? icon.heartFill : icon.heart}${label ? `<span data-like-count>${likeCount(a)}</span>` : ''}</button>`;
  }

  function write() {
    setStation(byId.news);
    return `<div class="wrap page-enter"><div class="write">
      <div><p class="mono eyebrow"><span class="dot"></span>Guest authors</p>
        <h1 class="display" style="margin-top:12px">Write for Vibz</h1>
        <p style="font-size:19px;max-width:44ch">We publish people who know their subject from the inside: DJs, physios, mechanics, chefs. If you have something useful to say to 25 to 35 year olds, pitch it.</p>
        <ol><li>Send a pitch of three sentences or fewer.</li><li>We reply within a week, either way.</li><li>An editor works with you on the draft. You keep your byline and a short bio.</li></ol></div>
      <form data-form="pitch" novalidate>
        <label>Your name<input name="name" autocomplete="name" required></label>
        <label>Email<input name="email" type="email" autocomplete="email" required></label>
        <label>Station<select name="station">${stations.map((s) => `<option value="${s.id}">${s.freq} · ${s.name}</option>`).join('')}</select></label>
        <label>Your pitch<textarea name="pitch" required placeholder="What's the story, and why are you the person to write it?"></textarea></label>
        <button class="btn btn--station" type="submit">Send pitch</button>
        <p class="form__msg" aria-live="polite" style="color:var(--muted)"></p>
      </form>
    </div></div>`;
  }

  function notFound() {
    setStation(null);
    return `<div class="wrap page-enter" style="padding:80px 0"><p class="mono">Static on this frequency</p><h1 class="display" style="font-size:clamp(40px,7vw,96px);margin:12px 0">This page isn't broadcasting.</h1><p>The link may be old or mistyped.</p><a class="btn" href="#/">Back to the homepage</a></div>`;
  }

  /* ───────── overlays ───────── */
  let lastFocus = null;
  function openOverlay(el, html, focusSel) {
    lastFocus = document.activeElement;
    el.innerHTML = html;
    el.hidden = false;
    document.body.style.overflow = 'hidden';
    (el.querySelector(focusSel) || el).focus();
  }
  function closeOverlays() {
    ['#menu', '#search'].forEach((s) => { $(s).hidden = true; });
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  function openMenu() {
    openOverlay($('#menu'), `<div class="wrap">
      <div class="overlay__bar"><a class="logo" href="#/">vibz<i>.</i></a><button class="icon-btn" data-action="close" aria-label="Close menu">${icon.close}</button></div>
      <ul class="menu-list">${stations.map((s) => `<li><a href="#/station/${s.id}" style="${sv(s)}"><span class="mono">${s.freq}</span><span class="display">${s.name}</span></a></li>`).join('')}</ul>
      <div class="menu-extra"><a href="#/" data-action="scroll-drop">The Friday Drop</a><a href="#/write">Write for Vibz</a><a href="#/" data-action="scroll-insta">Instagram</a><a href="#/" data-action="search-from-menu">Search</a></div>
    </div>`, '.menu-list a');
  }
  function openSearch() {
    openOverlay($('#search'), `<div class="wrap">
      <div class="overlay__bar"><a class="logo" href="#/">vibz<i>.</i></a><button class="icon-btn" data-action="close" aria-label="Close search">${icon.close}</button></div>
      <div class="search-box">${icon.search}<label class="sr" for="q">Search Vibz</label><input id="q" type="search" placeholder="Search stories" autocomplete="off"></div>
      <div class="search-hint"><span>Trending:</span>${trending.map((t) => `<button data-q="${t}">${t}</button>`).join('')}</div>
      <ul class="results" id="results"></ul>
    </div>`, '#q');
    runSearch('');
  }
  function runSearch(q) {
    const list = $('#results');
    if (!list) return;
    const term = q.trim().toLowerCase();
    const hits = term ? articles.filter((a) => [a.title, a.dek, a.s.name, authors[a.author].name].join(' ').toLowerCase().includes(term)) : newest.slice(0, 4);
    const hl = (t) => term ? t.replace(new RegExp('(' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>') : t;
    list.innerHTML = (term ? '' : '<li class="mono" style="color:#C9C6DD;padding:8px 0">Latest stories</li>') + (hits.length
      ? hits.map((a) => `<li><a href="#/article/${a.id}" style="${sv(a.s)}"><div class="cover">${art(a)}</div><div><span class="mono">${a.s.freq} ${a.s.name} · ${a.read} min · ${authors[a.author].name}</span><h3>${hl(a.title)}</h3></div></a></li>`).join('')
      : `<li style="padding:20px 0">No stories match “${q.trim()}”. Try a station name like Music or Gadgets.</li>`);
  }

  /* ───────── toast ───────── */
  let tt;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove('show'), 2400);
  }

  /* ───────── router ───────── */
  function route() {
    if (location.hash && !location.hash.startsWith('#/')) return; // in-page anchors such as #main
    const [, page, id, sub] = (location.hash || '#/').split('/');
    let html, active = null;
    if (page === 'station') { html = station(id, sub || 'latest'); active = id; }
    else if (page === 'article') { html = article(id); active = find(id)?.station; }
    else if (page === 'write') html = write();
    else if (!page) html = home();
    else html = notFound();
    closeOverlaysSilently();
    renderMasthead(active);
    $('#main').innerHTML = html;
    const pending = sessionStorage.getItem('vibz:scroll');
    sessionStorage.removeItem('vibz:scroll');
    if (pending && $(pending)) $(pending).scrollIntoView();
    else window.scrollTo(0, 0);
    $('#main').focus({ preventScroll: true });
    document.title = page === 'article' && find(id) ? find(id).title + ' — Vibz' : page === 'station' && byId[id] ? byId[id].name + ' ' + byId[id].freq + ' — Vibz' : 'Vibz — tune in to what\'s next';
    onScroll();
  }
  function closeOverlaysSilently() {
    ['#menu', '#search'].forEach((s) => { $(s).hidden = true; });
    document.body.style.overflow = '';
  }

  /* ───────── events ───────── */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-action],[data-rate],[data-q]');
    if (!t) {
      const pop = $('.share-pop');
      if (pop && !e.target.closest('.share-pop')) pop.remove();
      return;
    }
    if (t.dataset.rate) return rate(+t.dataset.rate);
    if (t.dataset.q) { $('#q').value = t.dataset.q; runSearch(t.dataset.q); return; }
    const act = t.dataset.action;
    if (act === 'menu') openMenu();
    else if (act === 'search') openSearch();
    else if (act === 'search-from-menu') { e.preventDefault(); closeOverlaysSilently(); openSearch(); }
    else if (act === 'close') closeOverlays();
    else if (act === 'caught-up') { store.set('lastSeen', Date.now()); route(); toast('All caught up'); }
    else if (act === 'like') toggleLike();
    else if (act === 'share') share(t);
    else if (act === 'goto-rate') $('#rate').scrollIntoView({ behavior: 'smooth' });
    else if (act === 'copy') { navigator.clipboard?.writeText(location.href); $('.share-pop')?.remove(); toast('Link copied'); }
    else if (act === 'native-share') { navigator.share({ title: document.title, url: location.href }).catch(() => {}); }
    else if (act === 'scroll-drop' || act === 'scroll-insta') {
      e.preventDefault();
      const sel = act === 'scroll-drop' ? '#drop' : '#insta';
      if ((location.hash || '#/') === '#/' && $(sel)) { closeOverlaysSilently(); $(sel).scrollIntoView({ behavior: 'smooth' }); }
      else { sessionStorage.setItem('vibz:scroll', sel); location.hash = '#/'; }
    }
  });

  function current() { const el = $('[data-article]'); return el && find(el.dataset.article); }
  function toggleLike() {
    const a = current(); if (!a) return;
    const l = likes(); l[a.id] ? delete l[a.id] : (l[a.id] = 1); store.set('likes', l);
    const on = liked(a);
    document.querySelectorAll('[data-action="like"]').forEach((b) => {
      b.setAttribute('aria-pressed', on);
      b.setAttribute('aria-label', (on ? 'Unlike' : 'Like') + ' this story');
      b.querySelector('svg').outerHTML = on ? icon.heartFill : icon.heart;
    });
    document.querySelectorAll('[data-like-count]').forEach((c) => { c.textContent = likeCount(a); });
    toast(on ? 'Added to your likes' : 'Removed from your likes');
  }
  function rate(n) {
    const a = current(); if (!a) return;
    const r = store.get('ratings', {}); r[a.id] = n; store.set('ratings', r);
    document.querySelectorAll('.rate__bar').forEach((b) => {
      const v = +b.dataset.rate;
      b.classList.toggle('is-on', v <= n);
      b.setAttribute('aria-checked', v === n);
    });
    $('[data-rate-label]').textContent = `You rated it ${n}/5: ${rateWords[n]}. Thanks, this tunes what we commission next.`;
  }
  function share(btn) {
    const a = current(); if (!a) return;
    $('.share-pop')?.remove();
    const url = encodeURIComponent(location.href), text = encodeURIComponent(a.title);
    const pop = document.createElement('div');
    pop.className = 'share-pop';
    pop.innerHTML = `<button data-action="copy">Copy link</button>
      <a href="https://wa.me/?text=${text}%20${url}" target="_blank" rel="noopener">WhatsApp</a>
      <a href="https://twitter.com/intent/tweet?text=${text}&url=${url}" target="_blank" rel="noopener">X</a>
      <a href="https://www.facebook.com/sharer/sharer.php?u=${url}" target="_blank" rel="noopener">Facebook</a>
      ${navigator.share ? '<button data-action="native-share">More options</button>' : ''}`;
    if (btn.closest('.mobile-bar')) Object.assign(pop.style, { position: 'fixed', left: '12px', right: '12px', bottom: '80px', top: 'auto' });
    (btn.closest('.mobile-bar') ? document.body : btn.parentElement).appendChild(pop);
    pop.querySelector('button, a').focus();
  }

  document.addEventListener('submit', (e) => {
    const f = e.target; e.preventDefault();
    const msg = f.querySelector('.form__msg');
    const email = f.querySelector('[type=email]').value.trim();
    msg.classList.remove('err');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = 'Enter an email address like name@example.com.'; msg.classList.add('err'); f.querySelector('[type=email]').focus(); return; }
    if (f.dataset.form === 'drop') {
      const picks = [...f.querySelectorAll('[name=st]:checked')].map((c) => byId[c.value].name);
      if (!picks.length) { msg.textContent = 'Pick at least one station.'; msg.classList.add('err'); return; }
      msg.textContent = `You're in. Your first Drop with ${picks.join(', ')} lands Friday at 8am.`;
    } else {
      if (!f.pitch.value.trim() || !f.name.value.trim()) { msg.textContent = 'Add your name and a pitch.'; msg.classList.add('err'); return; }
      msg.textContent = 'Pitch sent. We will reply within a week.';
      f.reset();
    }
  });

  document.addEventListener('input', (e) => { if (e.target.id === 'q') runSearch(e.target.value); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { if ($('.share-pop')) $('.share-pop').remove(); else if (!$('#menu').hidden || !$('#search').hidden) closeOverlays(); }
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
    if (e.key === 'Tab') {
      const ov = ['#menu', '#search'].map((s) => $(s)).find((o) => !o.hidden);
      if (!ov) return;
      const f = ov.querySelectorAll('a, button, input');
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* Tuner needle follows the pointer, then springs back to the current station. */
  document.addEventListener('pointerover', (e) => {
    const st = e.target.closest('.tuner__station');
    if (st) st.closest('.tuner').style.setProperty('--x', st.dataset.freq + '%');
  });
  document.addEventListener('pointerout', (e) => {
    const tn = e.target.closest('.tuner');
    if (!tn || tn.contains(e.relatedTarget)) return;
    const cur = tn.querySelector('[aria-current]');
    tn.style.setProperty('--x', (cur ? cur.dataset.freq : 50) + '%');
  });
  document.addEventListener('focusin', (e) => {
    const st = e.target.closest && e.target.closest('.tuner__station');
    if (st) st.closest('.tuner').style.setProperty('--x', st.dataset.freq + '%');
  });

  function onScroll() {
    const bar = $('.progress span');
    const art = $('[data-article] .prose');
    if (!art) { bar.style.width = 0; return; }
    const r = art.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (window.innerHeight * 0.4 - r.top) / r.height));
    bar.style.width = (p * 100).toFixed(1) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('hashchange', route);

  renderFooter();
  route();
})();
