// ============================================
// CHRISTMAS SNOWFALL (sidebar only) - standalone, safe to delete
// Loaded from sidebar.js after the sidebar is injected.
// To disable: remove the loadSnow() call in sidebar.js, or set SNOW_ENABLED = false.
// ============================================
(function () {
  const SNOW_ENABLED = true;

  // Only active in December: Dec 01 00:00 up to (not including) Jan 01 00:00
  // (uses the visitor's device clock)
  const festive = new Date().getMonth() === 11;
  if (!SNOW_ENABLED || !festive) return;
  document.documentElement.classList.add('xmas-on');   // lets CSS show the Christmas picture
  const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Santa hat on the user's profile photo (sits beside the avatar so the
  // avatar's overflow:hidden does not clip it)
  function hatSvg(wd, mirror) {
    return '<svg viewBox="0 0 64 56" width="' + wd + '" height="' + Math.round(wd * 56 / 64) + '">' +
      '<g' + (mirror ? ' transform="translate(64 0) scale(-1 1)"' : '') + '>' +
      '<path d="M8 46 C10 20 28 4 50 8 C46 14 48 22 54 30 C58 36 58 42 58 46 Z" fill="#d62828"/>' +
      '<path d="M8 46 C10 30 18 18 28 12 C20 24 20 36 24 46 Z" fill="#b01e1e" opacity=".55"/>' +
      '<rect x="4" y="40" width="58" height="13" rx="6.5" fill="#fff" stroke="#e2e8f0"/>' +
      '<circle cx="52" cy="9" r="6.5" fill="#fff" stroke="#e2e8f0"/></g></svg>';
  }

  function addSantaHat() {
    const avatar = document.getElementById('sidebarAvatar');
    const box = avatar && avatar.parentElement;
    if (!avatar || !box || box.querySelector('.santa-hat')) return;
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';

    const size = avatar.offsetWidth || 44;
    const hatW = Math.round(size * 0.85);
    const hat = document.createElement('span');
    hat.className = 'santa-hat';
    hat.setAttribute('aria-hidden', 'true');
    hat.innerHTML = hatSvg(hatW, false);
    hat.style.cssText =
      'position:absolute;pointer-events:none;z-index:6;line-height:0;' +
      'filter:drop-shadow(0 2px 2px rgba(0,0,0,.35));transform:rotate(-14deg);' +
      'left:' + (avatar.offsetLeft - size * 0.12) + 'px;' +
      'top:' + (avatar.offsetTop - hatW * 0.62) + 'px;';
    box.appendChild(hat);
  }

  // Login page = full-screen snow. Inside the app = sidebar only.
  const isLogin = document.body.classList.contains('login-page');

  // Login card: small bulb string along the top + Santa cap on the lock icon
  function addLoginDecor() {
    const card = document.querySelector('.login-card');
    if (!card || card.querySelector('.xmas-lights')) return;
    const st = document.createElement('style');
    st.textContent =
      '.xmas-lights{position:absolute;left:0;right:0;top:4px;height:18px;pointer-events:none;z-index:3}' +
      '.xmas-lights svg{display:block;width:100%;height:100%}' +
      '.xmas-bulb{animation:xmasTwinkle 1.6s ease-in-out infinite}' +
      '@keyframes xmasTwinkle{0%,100%{opacity:1}50%{opacity:.35}}' +
      '@media (prefers-reduced-motion:reduce){.xmas-bulb{animation:none}}';
    document.head.appendChild(st);

    const wrap = document.createElement('div');
    wrap.className = 'xmas-lights';
    wrap.setAttribute('aria-hidden', 'true');
    const colors = ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#f97316'];
    const W = 420, step = 42;
    let wire = 'M0 1', bulbs = '';
    for (let i = 0, x = 0; x < W; x += step, i++) {
      const mid = x + step / 2;
      wire += ' Q' + mid + ' 7 ' + (x + step) + ' 1';
      bulbs += '<g class="xmas-bulb" style="animation-delay:' + ((i % 5) * 0.3).toFixed(1) + 's">' +
        '<rect x="' + (mid - 1.5) + '" y="4" width="3" height="3" fill="#475569"/>' +
        '<ellipse cx="' + mid + '" cy="10" rx="3" ry="4" fill="' + colors[i % 5] + '"/></g>';
    }
    wrap.innerHTML = '<svg viewBox="0 0 ' + W + ' 18" preserveAspectRatio="none">' +
      '<path d="' + wire + '" fill="none" stroke="#475569" stroke-width="1.2"/>' + bulbs + '</svg>';
    card.appendChild(wrap);
  }

  // Santa cap on the "Q" of "Quality Assurance" (login title)
  function addTitleHat() {
    const title = document.querySelector('.login-title');
    if (!title || title.querySelector('.xmas-q')) return;
    const node = title.firstChild;
    if (!node || node.nodeType !== 3) return;
    const txt = node.nodeValue, i = txt.search(/\S/);
    if (i < 0 || txt[i] !== 'Q') return;

    const q = document.createElement('b');
    q.className = 'xmas-q';
    q.style.cssText = 'position:relative;display:inline-block;font-weight:inherit;';
    q.appendChild(document.createTextNode('Q'));
    const hat = document.createElement('span');
    hat.setAttribute('aria-hidden', 'true');
    hat.innerHTML = hatSvg(100, true).replace(/width="100" height="\d+"/, 'width="100%" height="100%"');
    hat.style.cssText =
      'position:absolute;display:block;left:-0.16em;top:-0.44em;width:0.7em;height:0.6125em;' +
      'pointer-events:none;transform-origin:50% 85%;transform:rotate(-24deg);' +
      'filter:drop-shadow(0 2px 2px rgba(0,0,0,.3));';
    q.appendChild(hat);
    node.nodeValue = txt.slice(i + 1);
    title.insertBefore(document.createTextNode(txt.slice(0, i)), node);
    title.insertBefore(q, node);
  }

  // Login screen: light-blue snowflake shapes drifting down (visible on the white/light background)
  function addLoginFlakes() {
    if (reduceMotion || document.querySelector('.snow-canvas')) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'snow-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:50;';
    const st = document.createElement('style');
    st.textContent = '@media print{.snow-canvas{display:none!important}}';
    document.head.appendChild(st);
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, flakes = [], raf = 0;

    function make(randomY) {
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -30,
        size: 7 + Math.random() * 13,            // flake radius in px
        vy: 0.4 + Math.random() * 0.8,
        sway: Math.random() * Math.PI * 2,
        swayAmp: 0.25 + Math.random() * 0.5,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.02,
        a: 0.55 + Math.random() * 0.4
      };
    }
    function resize() {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(40, Math.max(14, (w * h) / 40000)));
      while (flakes.length < target) flakes.push(make(true));
      flakes.length = target;
    }
    // one snowflake: 6 arms, each with two little side branches
    function drawFlake(f) {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      ctx.globalAlpha = f.a;
      ctx.strokeStyle = '#7cc7e8';
      ctx.lineCap = 'round';
      ctx.lineWidth = Math.max(1.2, f.size * 0.16);
      const r = f.size;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate(i * Math.PI / 3);
        ctx.moveTo(0, 0); ctx.lineTo(0, -r);
        for (const k of [0.45, 0.72]) {
          const y = -r * k, b = r * 0.28;
          ctx.moveTo(0, y); ctx.lineTo(-b, y - b);
          ctx.moveTo(0, y); ctx.lineTo(b, y - b);
        }
        ctx.restore();
      }
      ctx.stroke();
      ctx.restore();
    }
    let t = 0;
    function frame() {
      t += 0.01;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy;
        f.x += Math.sin(t * 2 + f.sway) * f.swayAmp;
        f.rot += f.vr;
        if (f.y > h + 30) Object.assign(f, make(false));
        if (f.x > w + 30) f.x = -30; else if (f.x < -30) f.x = w + 30;
        drawFlake(f);
      }
      raf = requestAnimationFrame(frame);
    }
    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(frame);
    });
    raf = requestAnimationFrame(frame);
  }

  // Ornaments (baubles + star) hanging down on strings from the login header
  function addHangingOrnaments() {
    const bar = document.querySelector('.login-topbar');
    if (!bar || bar.querySelector('.xmas-hang')) return;
    bar.style.zIndex = '2';
    const st = document.createElement('style');
    st.textContent =
      '.xmas-hang{position:absolute;left:0;top:100%;width:100%;height:0;pointer-events:none;z-index:2}' +
      '.xmas-orn{position:absolute;top:-1px;transform-origin:50% 0;line-height:0;' +
      'animation:xmasSwing 3.4s ease-in-out infinite}' +
      '.xmas-orn svg{display:block;filter:drop-shadow(0 3px 3px rgba(15,23,42,.25))}' +
      '@keyframes xmasSwing{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}' +
      '@media (max-width:900px){.xmas-hang{display:none}}' +
      '@media (prefers-reduced-motion:reduce){.xmas-orn{animation:none}}' +
      '@media print{.xmas-hang{display:none!important}}';
    document.head.appendChild(st);

    const bauble = (len, c1, c2) =>
      '<svg width="34" height="' + (len + 38) + '" viewBox="0 0 34 ' + (len + 38) + '">' +
      '<line x1="17" y1="0" x2="17" y2="' + len + '" stroke="#64748b" stroke-width="1.2"/>' +
      '<rect x="12.5" y="' + len + '" width="9" height="6" rx="1.5" fill="#e0b13a"/>' +
      '<circle cx="17" cy="' + (len + 22) + '" r="15" fill="' + c1 + '"/>' +
      '<path d="M5 ' + (len + 24) + ' Q17 ' + (len + 36) + ' 29 ' + (len + 24) + '" stroke="' + c2 + '" stroke-width="3" fill="none" opacity=".7"/>' +
      '<ellipse cx="11.5" cy="' + (len + 15) + '" rx="4" ry="6" fill="#fff" opacity=".4" transform="rotate(25 11.5 ' + (len + 15) + ')"/></svg>';
    const star = (len) =>
      '<svg width="34" height="' + (len + 34) + '" viewBox="0 0 34 ' + (len + 34) + '">' +
      '<line x1="17" y1="0" x2="17" y2="' + (len + 3) + '" stroke="#64748b" stroke-width="1.2"/>' +
      '<g transform="translate(1 ' + (len - 1) + ')"><path d="M16 1.5l4 9.3 10 .9-7.6 6.7 2.3 9.8L16 22.6l-8.7 5.6 2.3-9.8L2 11.7l10-.9z" ' +
      'fill="#facc15" stroke="#f59e0b" stroke-width="1.2" stroke-linejoin="round"/></g></svg>';

    const items = [
      [18,  bauble(46, '#dc2626', '#fca5a5'), 0],
      [66,  star(86),                         0.7],
      [114, bauble(26, '#2563eb', '#93c5fd'), 1.3],
      [162, bauble(70, '#e0b13a', '#fde68a'), 0.4],
      [204, star(34),                         1.0]
    ];
    const wrap = document.createElement('div');
    wrap.className = 'xmas-hang';
    wrap.setAttribute('aria-hidden', 'true');
    items.forEach(function (it) {
      const o = document.createElement('div');
      o.className = 'xmas-orn';
      o.style.left = it[0] + 'px';
      o.style.animationDelay = it[2] + 's';
      o.innerHTML = it[1];
      wrap.appendChild(o);
    });
    bar.appendChild(wrap);
  }

  // Jingle Bells played as soft synthesized tones (Web Audio, no audio file).
  // Browsers only allow sound after a click/key press, so it starts on the first one.
  // Plays on the LOGIN page only; it stops by itself when the user logs in (page changes).
  function addJingleMusic() {
    if (document.querySelector('.xmas-music-btn')) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;

    const N = { C: 261.63, D: 293.66, E: 329.63, F: 349.23, G: 392.0 };
    // [note, beats]  (quarter note = 1 beat)
    const tune = [
      ['E',1],['E',1],['E',2], ['E',1],['E',1],['E',2], ['E',1],['G',1],['C',1.5],['D',.5], ['E',4],
      ['F',1],['F',1],['F',1.5],['F',.5], ['F',1],['E',1],['E',1],['E',.5],['E',.5],
      ['E',1],['D',1],['D',1],['E',1], ['D',2],['G',2],
      ['E',1],['E',1],['E',2], ['E',1],['E',1],['E',2], ['E',1],['G',1],['C',1.5],['D',.5], ['E',4],
      ['F',1],['F',1],['F',1.5],['F',.5], ['F',1],['E',1],['E',1],['E',.5],['E',.5],
      ['G',1],['G',1],['F',1],['D',1], ['C',4]
    ];
    const BEAT = 0.34, VOL = 0.09;
    let ctx = null, loopTimer = 0;
    let on = true;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'xmas-music-btn';
    const st = document.createElement('style');
    st.textContent =
      '.xmas-music-btn{position:fixed;right:18px;bottom:60px;width:42px;height:42px;border-radius:50%;' +
      'border:2px solid #fff;background:linear-gradient(135deg,#dc2626,#991b1b);color:#fff;cursor:pointer;' +
      'display:flex;align-items:center;justify-content:center;z-index:9990;padding:0;' +
      'box-shadow:0 6px 16px rgba(0,0,0,.3);transition:transform .15s}' +
      '.xmas-music-btn:hover{transform:scale(1.08)}' +
      '.xmas-music-btn.off{background:#64748b}' +
      '.xmas-music-btn.off::after{content:"";position:absolute;width:30px;height:2.5px;background:#fff;' +
      'transform:rotate(-45deg);border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,.25)}' +
      '@media print{.xmas-music-btn{display:none!important}}';
    document.head.appendChild(st);
    btn.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M12 2a1.5 1.5 0 0 1 1.5 1.5v.7C16.4 5 18 7.4 18 10.5V15l2 2.5v1H4v-1L6 15v-4.5C6 7.4 7.600 5 10.500 4.200v-.7A1.500 1.500 0 0 1 12 2z"/>' +
      '<path d="M9.800 20h4.400a2.200 2.200 0 0 1-4.400 0z"/></svg>';

    // bell-like "ting": inharmonic sine partials with a quick strike and a ringing decay,
    // plus a tiny high shimmer so it sounds like little sleigh bells
    function note(freq, t, dur) {
      const f = freq * 2;                                   // bells sit an octave higher
      const ring = Math.min(1.1, 0.45 + dur * 0.35);        // how long the ting rings
      [[1, 1], [2.76, 0.45], [5.4, 0.22], [8.93, 0.1]].forEach(function (p) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = f * p[0];
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(VOL * 1.6 * p[1], t + 0.004);   // sharp strike
        g.gain.exponentialRampToValueAtTime(0.0001, t + ring / (0.6 + p[0] * 0.25));
        o.connect(g); g.connect(ctx.destination);
        o.start(t); o.stop(t + ring + 0.1);
      });
      // shimmer: two quick detuned high pings (the "jingle")
      [0, 0.035].forEach(function (d, i) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = f * 4.1 + i * 37;
        g.gain.setValueAtTime(0.0001, t + d);
        g.gain.exponentialRampToValueAtTime(VOL * 0.35, t + d + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.18);
        o.connect(g); g.connect(ctx.destination);
        o.start(t + d); o.stop(t + d + 0.25);
      });
    }
    function playOnce() {
      if (!ctx) return;
      let t = ctx.currentTime + 0.15, total = 0;
      tune.forEach(function (n) {
        const d = n[1] * BEAT;
        note(N[n[0]], t + total, d);
        total += d;
      });
      loopTimer = setTimeout(playOnce, (total + 3) * 1000);   // repeat after a short pause
    }
    function start() {
      if (ctx || !on) return;
      ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume();
      playOnce();
    }
    function stop() {
      clearTimeout(loopTimer);
      if (ctx) { ctx.close(); ctx = null; }
    }
    function refresh() {
      btn.classList.toggle('off', !on);
      btn.title = on ? 'Jingle Bells: on (click to mute)' : 'Jingle Bells: off (click to play)';
      btn.setAttribute('aria-label', btn.title);
    }
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      on = !on;
      try { localStorage.setItem('xmasMusic', on ? 'on' : 'off'); } catch (err) {}
      if (on) start(); else stop();
      refresh();
    });
    // first click / key press anywhere starts the music (browser rule)
    function firstGesture() {
      document.removeEventListener('pointerdown', firstGesture, true);
      document.removeEventListener('keydown', firstGesture, true);
      if (on) start();
    }
    document.addEventListener('pointerdown', firstGesture, true);
    document.addEventListener('keydown', firstGesture, true);
    document.addEventListener('visibilitychange', function () {
      if (!ctx) return;
      if (document.hidden) ctx.suspend(); else ctx.resume();
    });
    refresh();
  }

  // Santa-sleigh picture next to the lock icon above the login form (December only).
  // Nothing is added if the picture file is missing.
  function addSleighIcon() {
    const icon = document.querySelector('.login-card-icon');
    if (!icon || icon.dataset.xmas) return;
    const img = new Image();
    img.onload = function () {
      icon.dataset.xmas = '1';
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;flex-direction:row-reverse;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;';
      icon.parentNode.insertBefore(row, icon);
      row.appendChild(icon);
      icon.style.marginBottom = '0';
      icon.style.flexShrink = '0';
      img.alt = '';
      img.style.cssText = 'display:block;height:92px;width:auto;max-width:calc(100% - 66px);object-fit:contain;pointer-events:none;user-select:none;';
      row.appendChild(img);
    };
    img.src = 'assets/images/santa-sleigh.png';
  }

  function start() {
    if (isLogin) addSleighIcon();
    if (isLogin) { addLoginDecor(); addTitleHat(); addHangingOrnaments(); addLoginFlakes(); addJingleMusic(); return; }   // login page: no snow (white background)
    addSantaHat();
    if (reduceMotion) return;   // hat is static; snow is animated
    if (document.querySelector('.snow-canvas')) return;

    const host = isLogin ? document.body : document.querySelector('.sidebar');
    if (!host) return;
    const st = document.createElement('style');
    st.textContent = '@media print{.snow-canvas{display:none!important}}';
    document.head.appendChild(st);
    const canvas = document.createElement('canvas');
    canvas.className = 'snow-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = isLogin
      ? 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:50;'
      : 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5;border-radius:inherit;';
    host.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let w = 0, h = 0, flakes = [], raf = 0, t = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function makeFlake(randomY) {
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -6,
        r: 0.8 + Math.random() * 2.2,          // radius
        vy: 0.35 + Math.random() * 0.9,        // fall speed
        sway: Math.random() * Math.PI * 2,     // sway phase
        swayAmp: 0.2 + Math.random() * 0.6,
        a: 0.45 + Math.random() * 0.5          // opacity
      };
    }

    function resize() {
      w = isLogin ? window.innerWidth : host.clientWidth;
      h = isLogin ? window.innerHeight : host.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = isLogin
        ? Math.round(Math.min(90, Math.max(35, (w * h) / 16000)))
        : Math.round(Math.min(70, Math.max(30, (w * h) / 6000)));
      while (flakes.length < target) flakes.push(makeFlake(true));
      flakes.length = target;
    }

    function frame() {
      t += 0.01;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy;
        f.x += Math.sin(t * 2 + f.sway) * f.swayAmp;
        if (f.y > h + 6) Object.assign(f, makeFlake(false));
        if (f.x > w + 6) f.x = -6; else if (f.x < -6) f.x = w + 6;
        ctx.beginPath();
        // pale blue with a soft outline: visible on white pages and on the navy sidebar
        ctx.fillStyle = 'rgba(214,234,255,' + f.a + ')';
        ctx.strokeStyle = 'rgba(100,140,200,' + (f.a * 0.45) + ')';
        ctx.lineWidth = 0.7;
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      raf = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(frame);
    });
    raf = requestAnimationFrame(frame);
  }

  window.startSidebarSnow = start;
  if (isLogin) start();   // login page just includes this file
})();
