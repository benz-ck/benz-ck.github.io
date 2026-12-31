/* ─────────────────────────────────────────────────────────
   12-31 사용자 지시 「홈페이지를 2027 happy new year 테마로」 — 크리스마스 꾸밈(xmas.js)을 대신한다
   - UNTIL(이 날 포함)까지만 켠다. 지나면 아무것도 안 그린다
   - 모든 페이지: 상단 바 밑 「양이 벤츠를 타고 불을 밝히는 줄」(2027 = 정미년 붉은 양의 해) + 금빛 종이 꽃가루
     + 현수막을 매단 빨간 SL 이 가끔 날아가며 금색 리본 벤츠를 떨어뜨린다(images/xmas/*.webp 를 같이 쓴다 — 지우지 말 것)
   - 첫 화면: 새해 인사(자정 전엔 2027년까지 남은 시간) + 글자 뒤 불꽃놀이 + 첫 해 돋는 빛
   - 움직임 줄이기(prefers-reduced-motion)를 켠 사람은 그림만 · 탭을 안 보면 멈춘다
   - 상단 바(z 60) · 메뉴(80) · 알림(90) 밑
   ───────────────────────────────────────────────────────── */
(function(){
  var UNTIL = new Date(2027, 1, 8), NEWYEAR = new Date(2027, 0, 1);   /* 설날 2027-02-07 밤까지 — 12-31 사용자 「설날까지 연장」 */
  if (new Date() >= UNTIL) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var home = document.body.getAttribute("data-page") === "home";
  var SERIF = 'Georgia,"Times New Roman",serif';
  function rnd(a, b){ return a + Math.random() * (b - a); }

  var st = document.createElement("style");
  st.textContent =
    ".ny-band{position:absolute;left:0;right:0;z-index:50;height:var(--rh);display:flex;justify-content:space-around;align-items:flex-end;padding:0 4px 4px;overflow:hidden;pointer-events:none;border-bottom:1px solid rgba(242,199,102,.28);background:linear-gradient(90deg,rgba(200,40,40,.16),rgba(242,199,102,.13) 50%,rgba(200,40,40,.16))}" +
    ".ny-r{position:relative;flex:0 0 auto;width:var(--cw);animation:nyBob 2.2s ease-in-out infinite}" +
    ".ny-r img{display:block;width:100%;height:auto;position:relative;z-index:1}" +
    ".ny-r svg{position:absolute;width:calc(var(--cw) * .46);height:auto;overflow:visible;transform:translate(-50%,-100%)}" +
    ".ny-lamp{transform-box:fill-box;transform-origin:center;animation:nyLamp var(--du) ease-in-out infinite;animation-delay:var(--d)}" +
    ".ny-t{flex:0 0 auto;align-self:center;font:italic 700 22px/1 " + SERIF + ";white-space:nowrap}" +
    ".ny-t span{display:inline-block;color:var(--c);animation:nyGlint var(--du) ease-in-out infinite;animation-delay:var(--d)}" +
    ".ny-t .w1{--c:#F6D77A}.ny-t .w2{--c:#FF8A7A}" +
    "@media(max-width:700px){.ny-t{font-size:16px}}" +
    ".cx-crumb{top:calc(var(--navh) + 18px + var(--rh,0px))}" +
    ".cx-hero{min-height:calc(clamp(520px,80vh,860px) + var(--rh,0px))}" +
    "@keyframes nyBob{50%{transform:translateY(-2px)}}" +
    "@keyframes nyLamp{0%,100%{opacity:.25;transform:scale(.85)}50%{opacity:1;transform:scale(1.15)}}" +
    "@keyframes nyGlint{0%,100%{text-shadow:0 0 5px rgba(246,215,122,.35)}50%{color:#FFF6DC;text-shadow:0 0 10px rgba(255,220,130,.95),0 0 20px rgba(255,190,90,.8)}}" +
    /* 첫 화면 인사 */
    ".ny-hi{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:0 0 14px}" +
    ".ny-hi b{font:italic 700 clamp(21px,5.6vw,30px)/1.2 " + SERIF + ";background:linear-gradient(95deg,#FFF1C4,#F2C766 45%,#FF9A7A);-webkit-background-clip:text;background-clip:text;color:transparent;padding-right:4px}" +
    ".ny-hi span{font-size:13.5px;font-weight:700;color:#FFE7B0;padding:5px 12px;border-radius:999px;border:1px solid rgba(242,199,102,.45);background:rgba(200,40,40,.28);font-variant-numeric:tabular-nums}" +
    /* 첫 화면 뒤 배경: 첫 해 빛 + 불꽃 */
    ".ny-sky{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden}" +
    ".ny-sky i{position:absolute;left:50%;top:min(860px,92vh);width:1500px;height:900px;margin:-450px 0 0 -750px;background:radial-gradient(closest-side,rgba(255,178,84,.34),rgba(224,84,52,.2) 45%,rgba(224,84,52,0));animation:nySun 9s ease-in-out infinite}" +
    ".ny-sky canvas{position:absolute;left:0;top:0}" +
    "@keyframes nySun{50%{opacity:.65}}" +
    ".ny-conf{position:fixed;inset:0;z-index:58;width:100%;height:100%;pointer-events:none}" +
    /* 현수막 단 SL · 선물 벤츠 */
    ".ny-fly{position:fixed;left:0;top:0;z-index:58;width:440px;display:none;pointer-events:none;will-change:transform;filter:drop-shadow(0 8px 12px rgba(0,0,0,.4))}" +
    ".ny-fly svg{display:block;width:100%;height:auto;overflow:visible}.ny-fly.rev svg{transform:scaleX(-1)}" +
    ".ny-flag{animation:nyFlag 1.3s ease-in-out infinite alternate;transform-origin:186px 56px}" +
    "@keyframes nyFlag{from{transform:skewY(-2.5deg)}to{transform:skewY(2.5deg)}}" +
    ".ny-gift{position:fixed;left:0;top:0;z-index:58;width:180px;pointer-events:none;will-change:transform,opacity;opacity:0;filter:drop-shadow(0 12px 14px rgba(0,0,0,.5))}" +
    ".ny-gift img{display:block;width:100%;height:auto}" +
    ".ny-gift svg{position:absolute;left:52%;top:8%;width:44%;height:auto;transform:translate(-50%,-62%);overflow:visible}" +
    "@media(max-width:700px){.ny-fly{width:290px}.ny-gift{width:125px}}" +
    "@media(prefers-reduced-motion:reduce){.ny-r,.ny-lamp,.ny-t span,.ny-sky i{animation:none}}";
  document.head.appendChild(st);

  /* 금색 고깔을 쓴 양 — 고깔 끝 방울이 색색으로 빛난다 */
  function sheep(id, col){
    return '<defs><radialGradient id="' + id + '"><stop offset="0" stop-color="' + col + '" stop-opacity=".95"/><stop offset=".45" stop-color="' + col + '" stop-opacity=".4"/><stop offset="1" stop-color="' + col + '" stop-opacity="0"/></radialGradient></defs>' +
      '<path d="M11 42h18l3 12H8z" fill="#FFF8EA"/>' +
      /* 곱슬 털 */
      '<g fill="#FFF8EA" stroke="#E3D3B8" stroke-width=".8"><circle cx="9" cy="25" r="6"/><circle cx="31" cy="25" r="6"/><circle cx="13" cy="18" r="6.2"/><circle cx="27" cy="18" r="6.2"/><circle cx="20" cy="15.5" r="6.5"/></g><ellipse cx="20" cy="23" rx="11" ry="8" fill="#FFF8EA"/>' +
      /* 귀 · 갈색 얼굴 · 말린 뿔 */
      '<path d="M10 31Q1 28-2 34q6 5 12 1zM30 31q9-3 12 3-6 5-12 1z" fill="#6B4632"/>' +
      '<path d="M11 26Q11 22 20 22t9 4q1 9-3 16-6 6-12 0-4-7-3-16z" fill="#7D543C"/><ellipse cx="20" cy="41" rx="6" ry="4.5" fill="#A77A5B"/>' +
      '<path d="M10 25Q2 19-1 25t5 8q4 0 3-4M30 25q8-6 11 0t-5 8q-4 0-3-4" stroke="#E0A83C" stroke-width="3.4" stroke-linecap="round" fill="none"/>' +
      '<circle cx="15.5" cy="31" r="2.9" fill="#fff"/><circle cx="24.5" cy="31" r="2.9" fill="#fff"/><circle cx="16" cy="31.3" r="1.6" fill="#1B1210"/><circle cx="24" cy="31.3" r="1.6" fill="#1B1210"/>' +
      '<path d="M18 39.5h4L20 41.5zM17 43q3 2 6 0" stroke="#3B241A" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" fill="#3B241A" fill-opacity=".5"/>' +
      '<circle cx="19" cy="22" r="4.6" fill="#FFF8EA"/><circle cx="24" cy="21.5" r="3.6" fill="#FFF8EA"/><circle cx="14.5" cy="22" r="3.6" fill="#FFF8EA"/>' +
      /* 금색 고깔 */
      '<path d="M14 13L20 0l6 13q-6 2.5-12 0z" fill="#F6C95C"/><path d="M17 6.5l5-2 1.8 3.8-8.3 3z" fill="#D8322F"/>' +
      '<circle class="ny-lamp" cx="20" cy="0" r="12" fill="url(#' + id + ')"/><circle cx="20" cy="0" r="3.4" fill="' + col + '"/>';
  }

  /* ── 양이 탄 벤츠 줄 ── 차마다 지붕 가운데 [가로 %, 세로 %] */
  var RIDES = [["g-class", 64, 3], ["s-class", 62, 4], ["gle", 63, 3], ["e-class", 61, 4], ["amg-gt", 64, 6], ["sl", 63, 18]];
  var LAMP = ["#FFC83D", "#3BE07A", "#36D6FF", "#FF5CC8", "#FF8A2B", "#FFFFFF", "#B45CFF"];
  var band = document.createElement("div"), mainEl = document.querySelector("main"), padded = null;
  band.className = "ny-band";
  band.setAttribute("aria-hidden", "true");
  /* 띠가 아무것도 가리지 않게 첫 칸의 위 여백을 띠 높이만큼 늘린다 */
  function pad(rh){
    if (!mainEl) return;
    var el = mainEl.firstElementChild, cs = el && getComputedStyle(el);
    if (!el || /^inline/.test(cs.display) || /absolute|fixed/.test(cs.position)) el = mainEl;
    if (padded && padded !== el) padded.style.paddingTop = "";
    el.style.paddingTop = "";
    el.style.paddingTop = ((parseFloat(getComputedStyle(el).paddingTop) || 0) + rh) + "px";
    padded = el;
  }
  function word(w, cls){
    return '<b class="' + cls + '">' + w.split("").map(function(ch){
      return ch === " " ? "&nbsp;" : '<span style="--du:' + rnd(1.6, 3.4).toFixed(2) + 's;--d:-' + rnd(0, 3).toFixed(2) + 's">' + ch + '</span>';
    }).join("") + '</b>';
  }
  function hang(){
    var nav = document.getElementById("nav"), W = window.innerWidth, phone = W <= 700;
    var cw = phone ? 44 : 54, rh = phone ? 56 : 66;
    document.documentElement.style.setProperty("--rh", rh + "px");
    pad(rh);
    band.style.setProperty("--cw", cw + "px");
    band.style.top = (nav ? nav.offsetHeight : 0) + "px";
    var cSlot = cw * (phone ? 1.4 : 1.6), tSlot = phone ? 185 : 265, every = phone ? 1 : 3, seq = "", used = 0, run = 0;
    while (true) {
      var t = run >= every, need = t ? tSlot : cSlot;
      if (used + need > W - 8) break;
      seq += t ? "T" : "C"; used += need; run = t ? 0 : run + 1;
    }
    seq = seq.replace(/T$/, "");
    if (band.getAttribute("data-seq") === seq) return;
    band.setAttribute("data-seq", seq);
    var c = 0;
    band.innerHTML = seq.split("").map(function(it){
      if (it === "T") return '<div class="ny-t">' + word("Happy New Year ", "w1") + word("2027", "w2") + '</div>';
      var r = RIDES[c % RIDES.length], col = LAMP[c % LAMP.length];
      return '<div class="ny-r" style="animation-delay:-' + rnd(0, 2.2).toFixed(2) + 's"><img src="images/xmas/mini-' + r[0] + '.webp?v=261216a" alt="" decoding="async">' +
        '<div style="position:absolute;left:' + r[1] + '%;top:' + r[2] + '%;--du:' + rnd(1.2, 3.2).toFixed(2) + 's;--d:-' + rnd(0, 3).toFixed(2) + 's"><svg viewBox="0 0 40 54">' + sheep("nyL" + c++, col) + '</svg></div></div>';
    }).join("");
  }
  hang();
  document.body.appendChild(band);
  window.addEventListener("resize", hang);
  window.addEventListener("load", hang);
  var navEl = document.getElementById("nav");
  if (navEl && window.ResizeObserver) new ResizeObserver(function(){ requestAnimationFrame(hang); }).observe(navEl);
  setTimeout(hang, 150);

  /* ── 첫 화면 ── */
  var burst = null;
  if (home) {
    var hm = document.querySelector(".hero__main"), hero = document.querySelector(".hero");
    if (hm) {
      var hi = document.createElement("div"), was = null;
      hi.className = "ny-hi";
      hi.innerHTML = "<b>Happy New Year 2027</b><span></span>";
      hm.insertBefore(hi, hm.firstChild);
      var say = function(){
        var left = Math.ceil((NEWYEAR - new Date()) / 60000), h = Math.floor(left / 60), on = left <= 0;
        hi.lastChild.textContent = on ? "새해 복 많이 받으세요" : "2027년까지 " + (h ? h + "시간 " : "") + (left % 60) + "분";
        if (on && was === false && burst) for (var k = 0; k < 8; k++) setTimeout(burst, k * 350);   /* 자정에 보고 있으면 불꽃 */
        was = on;
        if (!on) setTimeout(say, 5000);
      };
      say();
    }
    if (hero) {
      var sky = document.createElement("div"), shade = hero.querySelector(".hero__shade");
      sky.className = "ny-sky";
      sky.setAttribute("aria-hidden", "true");
      sky.innerHTML = "<i></i>";
      hero.insertBefore(sky, shade ? shade.nextSibling : hero.firstChild);
      if (!reduce) burst = fireworks(sky);
    }
  }
  if (reduce) return;

  /* ── 불꽃놀이(첫 화면 글자 뒤) ── */
  function fireworks(box){
    var cv = document.createElement("canvas"), g = cv.getContext("2d"), W, H, D, P = [], last = 0, next = 600, alive = false, seen = true;
    if (!g) return null;
    box.appendChild(cv);
    var COL = ["#FFD36B", "#FF7A5C", "#FFF0C2", "#7CC8FF", "#FF9AD0", "#A8F0C6"];
    function size(){
      D = Math.min(window.devicePixelRatio || 1, 2); W = box.clientWidth; H = Math.min(box.clientHeight, 900);
      cv.width = W * D; cv.height = H * D; cv.style.width = W + "px"; cv.style.height = H + "px"; g.setTransform(D, 0, 0, D, 0, 0);
    }
    function boom(){
      var phone = W < 700, x = (phone ? rnd(.1, .95) : Math.random() < .75 ? rnd(.5, .66) : rnd(.93, .99)) * W, y = rnd(.17, .5) * H, n = phone ? 42 : 74, sp = phone ? 2.9 : 5, c = COL[Math.floor(rnd(0, COL.length))], c2 = Math.random() < .5 ? "#FFF0C2" : c;
      if (P.length > 420) return;
      for (var k = 0; k < n; k++) {
        var a = k / n * 6.2832 * 2 + rnd(-.05, .05), v = sp * (k < n / 2 ? 1 : .58) * rnd(.86, 1.08);
        P.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, d: rnd(.008, .014), c: k < n / 2 ? c : c2 });
      }
    }
    function tick(t){
      if (document.hidden || !seen) { alive = false; return; }
      var k = last ? Math.min((t - last) / 16.7, 3) : 1;
      last = t; next -= k * 16.7;
      if (next <= 0) { boom(); next = rnd(650, 1500); }
      g.clearRect(0, 0, W, H);
      g.lineWidth = 2.4; g.lineCap = "round";
      P = P.filter(function(p){
        var f = Math.pow(.975, k);
        p.vx *= f; p.vy = p.vy * f + .022 * k; p.x += p.vx * k; p.y += p.vy * k; p.l -= p.d * k;
        if (p.l <= 0) return false;
        g.globalAlpha = Math.min(1, p.l * 1.6) * (W < 700 ? .6 : 1); g.strokeStyle = p.c;
        g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * 7, p.y - p.vy * 7); g.stroke();
        return true;
      });
      requestAnimationFrame(tick);
    }
    function wake(){ if (!alive && !document.hidden && seen) { alive = true; last = 0; requestAnimationFrame(tick); } }
    size();
    window.addEventListener("resize", size);
    window.addEventListener("load", size);
    document.addEventListener("visibilitychange", wake);
    if (window.IntersectionObserver) new IntersectionObserver(function(e){ seen = e[0].isIntersecting; wake(); }).observe(cv);
    wake();
    return boom;
  }

  /* ── 현수막 단 SL + 선물 벤츠 ── */
  var fly = document.createElement("div");
  fly.className = "ny-fly";
  fly.setAttribute("aria-hidden", "true");
  fly.innerHTML = '<svg viewBox="0 0 440 112">' +
    '<path d="M186 40L262 60M186 74L262 66" stroke="#F6D77A" stroke-width="1.5"/>' +
    '<g class="ny-flag"><path d="M14 30H186V84H14L28 57z" fill="#C62828" stroke="#F6C95C" stroke-width="3" stroke-linejoin="round"/>' +
    '<g class="ny-ft" text-anchor="middle" font-family="Georgia,serif" font-weight="700" fill="#FFE9B0"><text x="108" y="52" font-size="15" textLength="138" lengthAdjust="spacingAndGlyphs">HAPPY NEW YEAR</text><text x="108" y="77" font-size="24" letter-spacing="3">2027</text></g></g>' +
    '<g transform="translate(238 22) scale(.3125)"><g transform="translate(150 -58) scale(2.5)">' + sheep("nyLf", "#FFC83D") + '</g><image href="images/xmas/sleigh-sl.webp?v=261216a" width="640" height="278"/></g></svg>';
  document.body.appendChild(fly);
  var CARS = ["g-class", "s-class", "e-class", "gle", "amg-gt", "sl"].map(function(n){ return "images/xmas/" + n + ".webp?v=261216b"; });
  var BOW = '<svg viewBox="0 0 100 70"><path d="M46 40L33 68l8-5 4 7 5-28zM54 40l13 28-8-5-4 7-5-28z" fill="#D99A2B"/>' +
    '<path d="M50 38C30 8 2 12 9 34c4 13 25 11 41 4zM50 38C70 8 98 12 91 34c-4 13-25 11-41 4z" fill="#F6C95C"/>' +
    '<path d="M50 38C35 22 18 21 19 31c3 9 18 9 31 7zM50 38c15-16 32-17 31-7-3 9-18 9-31 7z" fill="#B87A1C" opacity=".5"/><ellipse cx="50" cy="38" rx="9.5" ry="8.5" fill="#FFE09A"/></svg>';
  var carAt = Math.floor(rnd(0, CARS.length)), passes = 0;
  function drop(x0, y0, vx){
    var e = document.createElement("div"), W = window.innerWidth, gw = W <= 700 ? 125 : 180, T = 2900, fall = window.innerHeight * rnd(.42, .54), t0 = 0, spin = rnd(7, 12) * (Math.random() < .5 ? -1 : 1), big = rnd(.85, 1.1);
    e.className = "ny-gift";
    e.setAttribute("aria-hidden", "true");
    e.innerHTML = '<img src="' + CARS[carAt++ % CARS.length] + '" alt="" decoding="async">' + BOW;
    document.body.appendChild(e);
    requestAnimationFrame(function step(t){
      t0 = t0 || t;
      var q = (t - t0) / T;
      if (q >= 1) { e.remove(); return; }
      e.style.opacity = q < .08 ? q / .08 : q > .72 ? (1 - q) / .28 : 1;
      e.style.transform = "translate(" + (x0 + vx * T * (q - q * q / 2) - gw / 2).toFixed(1) + "px," + (y0 + fall * q * q).toFixed(1) + "px) rotate(" + (Math.sin(q * 7) * spin).toFixed(2) + "deg) scale(" + ((.4 + .6 * Math.min(1, q / .45)) * big).toFixed(3) + ")";
      requestAnimationFrame(step);
    });
  }
  function later(){ setTimeout(go, passes ? rnd(22000, 36000) : 3000); }
  function go(){
    if (document.hidden) { later(); return; }
    var W = window.innerWidth, phone = W <= 700, fw = phone ? 290 : 440, rev = ++passes % 2 === 0, D = phone ? 9000 : 13500, n = phone ? 5 : 8, i = 0, t0 = 0;
    fly.classList.toggle("rev", rev);
    fly.querySelector(".ny-ft").setAttribute("transform", rev ? "translate(216 0) scale(-1 1)" : "");   /* 되돌아갈 때 글자가 뒤집히지 않게 */
    var nb = navEl ? navEl.getBoundingClientRect().bottom : 0, y0 = Math.max(nb, band.getBoundingClientRect().bottom, 0) + 18 + rnd(0, Math.min(70, window.innerHeight * .08));
    fly.style.display = "block";
    requestAnimationFrame(function step(t){
      t0 = t0 || t;
      var p = (t - t0) / D;
      if (p >= 1) { fly.style.display = "none"; later(); return; }
      var x = rev ? W - p * (W + fw) : -fw + p * (W + fw), y = y0 + Math.sin(p * 12.57) * 12;
      fly.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + (Math.cos(p * 12.57) * 2.5 * (rev ? -1 : 1)).toFixed(2) + "deg)";
      if (i < n && p >= .14 + (i + .5) / n * .74) { i++; drop(x + fw * (rev ? .32 : .68), y + 40, (rev ? -1 : 1) * (W + fw) / D * .45); }
      requestAnimationFrame(step);
    });
  }
  later();

  /* ── 금빛 종이 꽃가루 ── */
  var cv = document.createElement("canvas"), g = cv.getContext("2d");
  if (!g) return;
  cv.className = "ny-conf";
  cv.setAttribute("aria-hidden", "true");
  document.body.appendChild(cv);
  var W, H, bits = [], last = 0, COL = ["#F6D77A", "#FFE9B0", "#E8B84A", "#F6D77A", "#FF7A66", "#FFFFFF"];
  function bit(any){ return { x: rnd(0, W), y: any ? rnd(0, H) : -10, w: rnd(3, 6), h: rnd(5, 9), v: rnd(.45, 1.1), a: rnd(0, 6.28), s: rnd(.01, .035), f: rnd(0, 6.28), c: COL[Math.floor(rnd(0, COL.length))] }; }
  function size(){
    var D = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight; cv.width = W * D; cv.height = H * D; g.setTransform(D, 0, 0, D, 0, 0);
    var n = W < 700 ? 20 : 44;
    while (bits.length < n) bits.push(bit(true));
    bits.length = n;
  }
  function tick(t){
    if (document.hidden) return;
    var k = last ? Math.min((t - last) / 16.7, 3) : 1;
    last = t;
    g.clearRect(0, 0, W, H);
    bits.forEach(function(b, i){
      b.y += b.v * k; b.a += b.s * k; b.f += .05 * k; b.x += Math.sin(b.a) * .5 * k;
      if (b.y > H + 12) { bits[i] = bit(false); return; }
      g.save(); g.translate(b.x, b.y); g.rotate(b.a); g.scale(1, Math.cos(b.f)); g.globalAlpha = .7; g.fillStyle = b.c; g.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); g.restore();
    });
    requestAnimationFrame(tick);
  }
  size();
  window.addEventListener("resize", size);
  document.addEventListener("visibilitychange", function(){ if (!document.hidden) { last = 0; requestAnimationFrame(tick); } });
  requestAnimationFrame(tick);
})();
