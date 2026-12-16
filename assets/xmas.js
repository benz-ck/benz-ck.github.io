/* ─────────────────────────────────────────────────────────
   12-16 사용자 지시 「12월 31일까지 홈페이지에 크리스마스 분위기」
   - FROM ~ UNTIL(이 날 포함) 동안만 켠다. 지나면 아무것도 안 그린다 → 1월에 이 파일과 <script> 줄만 지우면 끝
   - 모든 페이지: 눈 내림(화면 맨 앞 · 클릭 안 막음) + 상단 바 밑 꼬마전구 줄
   - 첫 화면(index.html): 맨 윗줄 위 「Merry Christmas & Happy New Year」 + 첫 화면 사진 위 따뜻한 불빛
   - 움직임 줄이기(prefers-reduced-motion) 켠 사람은 눈 · 깜빡임 없이 그림만 · 탭을 안 보고 있으면 눈을 멈춘다
   - 상단 바(z 60) · 메뉴(80) · 알림(90) 밑, 떠 있는 상담 카드(55) 위
   ───────────────────────────────────────────────────────── */
(function(){
  var FROM = "2026-12-01", UNTIL = "2026-12-31";
  var now = new Date();
  var today = now.getFullYear() + "-" + ("0" + (now.getMonth() + 1)).slice(-2) + "-" + ("0" + now.getDate()).slice(-2);
  if (today < FROM || today > UNTIL) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var home = document.body.getAttribute("data-page") === "home";

  var css =
    /* 꼬마전구 줄 — 상단 바 밑줄을 전선 삼아 매달린다 */
    ".xm-lights{position:fixed;left:0;right:0;top:calc(var(--navh) - 4px);z-index:59;height:22px;pointer-events:none;display:flex;justify-content:space-around;" +
      "background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 22' preserveAspectRatio='none'%3E%3Cpath d='M0 3Q50 15 100 3' fill='none' stroke='%238A93A8' stroke-opacity='.7' stroke-width='1.3' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E\") 0 0/var(--xm-gap) 22px repeat-x}" +
    ".xm-lights i{position:relative;top:9px;width:8px;height:12px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:var(--c);box-shadow:0 0 10px 2px var(--c);animation:xmTw 2.6s ease-in-out infinite}" +
    ".xm-lights i::before{content:\"\";position:absolute;top:-4px;left:1.5px;width:5px;height:5px;border-radius:2px;background:#3A4256}" +
    ".xm-lights i:nth-child(5n+1){--c:#F6C453}.xm-lights i:nth-child(5n+2){--c:#3FD27A;animation-delay:.5s}.xm-lights i:nth-child(5n+3){--c:#FF5A6A;animation-delay:1s}" +
    ".xm-lights i:nth-child(5n+4){--c:#7FC6FF;animation-delay:1.5s}.xm-lights i:nth-child(5n){--c:#FFFFFF;animation-delay:2s}" +
    "@keyframes xmTw{0%,100%{opacity:1}50%{opacity:.35;box-shadow:0 0 4px 0 var(--c)}}" +
    /* 눈 */
    ".xm-snow{position:fixed;inset:0;z-index:58;width:100%;height:100%;pointer-events:none}" +
    /* 첫 화면 인사 */
    ".xm-hi{display:flex;align-items:center;gap:12px;margin:0 0 12px;font-family:Georgia,\"Times New Roman\",serif;font-style:italic;font-weight:700;font-size:clamp(16px,4.2vw,21px);line-height:1.3;color:#F6D77A;letter-spacing:.01em}" +
    ".xm-hi b{font-weight:inherit;min-width:0}" +
    ".xm-hi b span{font-style:normal;margin-right:8px}" +
    "@media(max-width:600px){.xm-hi::after{display:none}}" +
    ".xm-hi em{font-style:italic;color:#FF8A8F}" +
    ".xm-hi::after{content:\"\";flex:0 1 120px;height:1px;background:linear-gradient(90deg,rgba(246,215,122,.6),rgba(246,215,122,0))}" +
    /* 첫 화면 따뜻한 불빛(사진 위 · 글자 밑) */
    ".xm-bokeh{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden}" +
    ".xm-bokeh i{position:absolute;border-radius:50%;background:radial-gradient(circle,var(--c) 0%,rgba(0,0,0,0) 68%);opacity:var(--o);animation:xmGlow 7s ease-in-out infinite}" +
    "@keyframes xmGlow{0%,100%{transform:scale(1);opacity:var(--o)}50%{transform:scale(1.18);opacity:calc(var(--o) * .55)}}" +
    "@media(max-width:1039px){.xm-bokeh i:nth-child(n+6){display:none}}" +
    "@media(prefers-reduced-motion:reduce){.xm-lights i,.xm-bokeh i{animation:none}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  /* ── 꼬마전구 줄 ─────────────────────────────── */
  var lights = document.createElement("div");
  lights.className = "xm-lights";
  lights.setAttribute("aria-hidden", "true");
  function hang(){
    var nav = document.getElementById("nav"), nb = nav ? nav.getBoundingClientRect().bottom : 0;
    if (nb > 0) lights.style.top = (nb - 4) + "px";
    var w = window.innerWidth, n = Math.max(8, Math.min(28, Math.round(w / 64)));
    if (lights.children.length === n) return;
    lights.innerHTML = new Array(n + 1).join("<i></i>");
    lights.style.setProperty("--xm-gap", (w / n) + "px");
  }
  hang();
  document.body.appendChild(lights);
  window.addEventListener("resize", hang);
  window.addEventListener("load", hang);

  /* ── 첫 화면: 인사 + 따뜻한 불빛 ─────────────── */
  if (home) {
    var main = document.querySelector(".hero__main");
    if (main) {
      var hi = document.createElement("p");
      hi.className = "xm-hi";
      hi.innerHTML = '<b><span aria-hidden="true">🎄</span>Merry Christmas <em>&amp;</em> Happy New Year</b>';
      main.insertBefore(hi, main.firstChild);
    }
    var hero = document.querySelector(".hero");
    if (hero) {
      var bk = document.createElement("div");
      bk.className = "xm-bokeh";
      bk.setAttribute("aria-hidden", "true");
      /* [왼쪽 %, 위 %, 지름 px, 색, 진하기, 늦춤 s] — 글자가 많은 왼쪽 가운데는 비운다 */
      [[4, 8, 220, "#F6C453", .22, 0], [88, 4, 260, "#FF5A6A", .16, 2], [62, 70, 300, "#F6C453", .14, 4], [94, 58, 200, "#3FD27A", .14, 1],
       [30, 86, 240, "#FF5A6A", .12, 3], [46, 2, 160, "#7FC6FF", .14, 5], [74, 30, 140, "#FFFFFF", .10, 2.5], [12, 62, 180, "#3FD27A", .10, 6]]
        .forEach(function(b){
          var i = document.createElement("i");
          i.style.cssText = "left:" + b[0] + "%;top:" + b[1] + "%;width:" + b[2] + "px;height:" + b[2] + "px;margin:-" + (b[2] / 2) + "px 0 0 -" + (b[2] / 2) + "px;--c:" + b[3] + ";--o:" + b[4] + ";animation-delay:-" + b[5] + "s";
          bk.appendChild(i);
        });
      var shade = hero.querySelector(".hero__shade");
      hero.insertBefore(bk, shade ? shade.nextSibling : hero.firstChild);
    }
  }

  /* ── 눈 ──────────────────────────────────────── */
  if (reduce) return;
  var cv = document.createElement("canvas");
  cv.className = "xm-snow";
  cv.setAttribute("aria-hidden", "true");
  document.body.appendChild(cv);
  var ctx = cv.getContext("2d");
  if (!ctx) return;
  var W, H, DPR, flakes = [], run = true, last = 0;
  function size(){
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var want = Math.round(Math.min(W < 700 ? 40 : 90, W * H / 15000));
    while (flakes.length < want) flakes.push(flake(true));
    flakes.length = want;
  }
  function flake(any){
    var r = 0.8 + Math.random() * 2.4;
    return { x: Math.random() * W, y: any ? Math.random() * H : -6, r: r,
             vy: 0.35 + r * 0.32 + Math.random() * 0.3, sw: 0.6 + Math.random() * 1.4,
             ph: Math.random() * 6.28, sp: 0.008 + Math.random() * 0.012, a: 0.35 + Math.random() * 0.5 };
  }
  function tick(t){
    if (!run) return;
    var k = last ? Math.min((t - last) / 16.7, 3) : 1;   /* 화면 주사율이 달라도 같은 속도 */
    last = t;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.ph += f.sp * k;
      f.y += f.vy * k;
      f.x += Math.sin(f.ph) * f.sw * 0.35 * k;
      if (f.y > H + 6 || f.x < -10 || f.x > W + 10) { flakes[i] = flake(false); continue; }
      ctx.globalAlpha = f.a;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, 6.2832);
      ctx.fillStyle = "#fff";
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  size();
  window.addEventListener("resize", size);
  document.addEventListener("visibilitychange", function(){
    run = !document.hidden;
    if (run) { last = 0; requestAnimationFrame(tick); }
  });
  requestAnimationFrame(tick);
})();
