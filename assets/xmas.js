/* ─────────────────────────────────────────────────────────
   12-16 사용자 지시 「12월 31일까지 홈페이지에 크리스마스 분위기」
   - FROM ~ UNTIL(이 날 포함) 동안만 켠다. 지나면 아무것도 안 그린다 → 1월에 이 파일과 <script> 줄만 지우면 끝
   - 모든 페이지: 눈 내림(화면 맨 앞 · 클릭 안 막음) + 상단 바 밑 앰비언트 라이트 줄(흐르는 빛 + 반짝이는 작은 LED)
     12-16 사용자 「조명이 너무 올드해」 → 옛 꼬마전구(C9) 줄을 벤츠 실내 앰비언트 라이트 느낌으로 바꿈
   - 첫 화면(index.html): 맨 윗줄 위 「Merry Christmas & Happy New Year」 + 첫 화면 사진 위 따뜻한 불빛
   - 모든 페이지: 루돌프(빨간 코) 썰매를 탄 산타가 20~35초마다 화면을 가로질러 날아간다(금빛 반짝이 꼬리 · 방향 번갈아) — 12-16 사용자 「싼타나 루돌프가 돌아다니는 모습」
     썰매 = 빨간 벤츠 SL 로드스터(산타가 운전석) — 12-16 사용자 「싼타 썰매를 벤츠 차량으로」
     지나가면서 빨간 리본을 단 벤츠 차(images/xmas/*.webp — 공식 색상 사진을 macOS Vision 으로 배경만 지운 것)를 선물로 떨어뜨린다(한 번 날 때 컴퓨터 9대 · 휴대폰 6대) — 12-16 사용자 「벤츠 차량들이 선물로 떨어지는 걸로」「많이 · 더 크게」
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
    /* 앰비언트 라이트 줄 — 상단 바 밑줄을 따라 샴페인 골드 · 흰빛 · 아이스 블루 · 라벤더가 천천히 흐르고, 작은 LED 가 군데군데 반짝인다 */
    ".xm-amb{position:fixed;left:0;right:0;top:calc(var(--navh) - 1px);z-index:59;height:2px;pointer-events:none;" +
      "background:linear-gradient(90deg,#E9C877,#FFF4D6,#9ED6FF,#C2B3FF,#E9C877,#FFF4D6,#9ED6FF,#C2B3FF,#E9C877);background-size:200% 100%;animation:xmFlow 12s linear infinite}" +
    ".xm-amb::after{content:\"\";position:absolute;left:0;right:0;top:-6px;height:14px;background:inherit;background-size:inherit;animation:inherit;filter:blur(8px);opacity:.7}" +
    "@keyframes xmFlow{to{background-position:100% 0}}" +
    ".xm-amb i{position:absolute;top:1px;width:3px;height:3px;margin:-1.5px 0 0 -1.5px;border-radius:50%;background:#FFF9EA;box-shadow:0 0 6px 2px rgba(255,240,200,.9),0 0 14px 4px rgba(200,220,255,.35);opacity:.15;animation:xmLed 3.4s ease-in-out infinite}" +
    "@keyframes xmLed{0%,100%{opacity:.15;transform:scale(.8)}45%{opacity:1;transform:scale(1.35)}}" +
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
    /* 산타 썰매 */
    ".xm-sleigh{position:fixed;left:0;top:0;z-index:58;width:380px;display:none;pointer-events:none;will-change:transform;filter:drop-shadow(0 8px 12px rgba(0,0,0,.4))}" +
    "@media(max-width:700px){.xm-sleigh{width:250px}}" +
    ".xm-sleigh svg{display:block;width:100%;height:auto;overflow:visible}" +
    ".xm-sleigh.rev svg{transform:scaleX(-1)}" +
    ".xm-legf,.xm-legb{transform-box:fill-box;transform-origin:50% 0;animation:xmLegF .42s ease-in-out infinite alternate}" +
    ".xm-legb{animation-name:xmLegB}" +
    "@keyframes xmLegF{from{transform:rotate(-16deg)}to{transform:rotate(14deg)}}" +
    "@keyframes xmLegB{from{transform:rotate(14deg)}to{transform:rotate(-16deg)}}" +
    ".xm-nose{animation:xmNose 1.1s ease-in-out infinite}" +
    "@keyframes xmNose{0%,100%{opacity:1}50%{opacity:.35}}" +
    ".xm-spark{position:fixed;left:0;top:0;z-index:58;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:#FFF1C2;box-shadow:0 0 10px 3px rgba(255,210,100,.9);pointer-events:none;animation:xmSpark 1.8s ease-out forwards}" +
    "@keyframes xmSpark{0%{opacity:1}60%{opacity:.75}100%{opacity:0;transform:translate(var(--x),var(--y)) translate(var(--dx),30px) scale(.25)}}" +
    /* 선물 벤츠 — 지붕에 큰 빨간 리본 */
    ".xm-gift{position:fixed;left:0;top:0;z-index:58;width:190px;pointer-events:none;will-change:transform,opacity;opacity:0;filter:drop-shadow(0 12px 14px rgba(0,0,0,.5))}" +
    "@media(max-width:700px){.xm-gift{width:130px}}" +
    ".xm-gift img{display:block;width:100%;height:auto}" +
    ".xm-gift svg{position:absolute;left:52%;top:8%;width:44%;height:auto;transform:translate(-50%,-62%);overflow:visible}" +
    "@media(prefers-reduced-motion:reduce){.xm-amb,.xm-amb::after,.xm-amb i,.xm-bokeh i{animation:none}.xm-amb i{opacity:.8}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  /* ── 앰비언트 라이트 줄 ──────────────────────── */
  var lights = document.createElement("div");
  lights.className = "xm-amb";
  lights.setAttribute("aria-hidden", "true");
  function hang(){
    var nav = document.getElementById("nav"), nb = nav ? nav.getBoundingClientRect().bottom : 0;
    if (nb > 0) lights.style.top = (nb - 1) + "px";
    var n = Math.max(6, Math.min(22, Math.round(window.innerWidth / 70)));
    if (lights.children.length === n) return;
    var h = "";
    for (var k = 0; k < n; k++) h += '<i style="left:' + ((k + .2 + Math.random() * .6) / n * 100).toFixed(2) + '%;animation-delay:-' + (Math.random() * 3.4).toFixed(2) + 's"></i>';
    lights.innerHTML = h;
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
      [[4, 8, 220, "#E9C877", .22, 0], [88, 4, 260, "#9ED6FF", .16, 2], [62, 70, 300, "#E9C877", .14, 4], [94, 58, 200, "#C2B3FF", .16, 1],
       [30, 86, 240, "#9ED6FF", .12, 3], [46, 2, 160, "#FFF4D6", .14, 5], [74, 30, 140, "#FFFFFF", .10, 2.5], [12, 62, 180, "#C2B3FF", .12, 6]]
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

  /* ── 산타 썰매 ─────────────────────────────────
     그림 = 직접 그린 SVG(viewBox 300×110) · 왼쪽 = 썰매(산타 · 선물 자루) · 오른쪽 = 순록 둘(맨 앞이 빨간 코 루돌프) */
  function deer(tx, ty, rud){
    var leg = 'stroke="#5E3B1E" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"';
    return '<g transform="translate(' + tx + ' ' + ty + ') scale(1.3)">' +
      '<g class="xm-legb"><path d="M-14 4 L-24 10 L-29 8 M-11 5 L-18 14 L-22 15" ' + leg + '/></g>' +
      '<path d="M-21 -4 Q-28 -9 -27 -2 Z" fill="#EAD8B8"/>' +
      '<ellipse cx="0" cy="0" rx="22" ry="9" fill="#9A6234"/>' +
      '<ellipse cx="1" cy="4.5" rx="13" ry="3.6" fill="#D9AE7E"/>' +
      '<g class="xm-legf"><path d="M13 3 L23 9 L28 7 M15 5 L22 14 L26 15" ' + leg + '/></g>' +
      '<path d="M12 -5 Q18 -14 24 -19 L31 -14 Q24 -8 20 2 Z" fill="#9A6234"/>' +
      '<ellipse cx="31" cy="-18" rx="8.5" ry="5.2" fill="#9A6234" transform="rotate(12 31 -18)"/>' +
      '<ellipse cx="38" cy="-15.5" rx="3.6" ry="3" fill="#B27646"/>' +
      '<path d="M25 -21 L18 -24 L23 -18 Z" fill="#7A4A25"/>' +
      '<path d="M27 -22 Q25 -30 20 -34 M24 -29 L19 -29 M30 -22 Q31 -30 35 -35 M32 -29 L37 -30" stroke="#EAD8B8" stroke-width="1.7" stroke-linecap="round" fill="none"/>' +
      '<circle cx="31" cy="-20" r="1.1" fill="#1B1B1B"/>' +
      '<path d="M14 -6 Q18 -1 21 1" stroke="#C8102E" stroke-width="3" fill="none"/><circle cx="19" cy="1.5" r="1.8" fill="#F6C453"/>' +
      '<path d="M-3 -9 L1 9" stroke="#F6C453" stroke-width="2.2"/>' +
      (rud ? '<circle class="xm-nose" cx="41" cy="-15.5" r="7" fill="url(#xmNoseG)"/><circle cx="41" cy="-15.5" r="2.8" fill="#FF2E2E"/>'
           : '<circle cx="41" cy="-15.5" r="1.8" fill="#3A2416"/>') +
      '</g>';
  }
  /* 12-16 사용자 「싼타 썰매를 벤츠 차량으로」 — 썰매 = 빨간 SL 로드스터(images/xmas/sleigh-sl.webp · sl/color-993u 를 배경 지우고
     좌우 뒤집어 앞이 오른쪽 · 뒤집힌 번호판 글자는 검게 가림). 산타는 운전석, 선물 자루는 뒤 데크. 아래 산타 · 자루 좌표는 그 사진(640×278) 픽셀 기준 */
  var SLEIGH_IMG = "images/xmas/sleigh-sl.webp?v=261216a";
  var SLEIGH =
    '<svg viewBox="0 0 390 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<defs><radialGradient id="xmNoseG"><stop offset="0" stop-color="#FF4040" stop-opacity=".95"/><stop offset="1" stop-color="#FF4040" stop-opacity="0"/></radialGradient></defs>' +
    '<path d="M90 29 Q172 38 243 71 M270 74 Q300 70 328 60" stroke="#F6C453" stroke-width="1.3" fill="none" opacity=".9"/>' +
    '<g transform="translate(0 22) scale(.3125)">' +
      '<image href="' + SLEIGH_IMG + '" width="640" height="278"/>' +
      /* 뒤 데크 선물 자루 + 삐져나온 선물 상자(1.2배) */
      '<g transform="translate(105 58) scale(1.2) translate(-105 -58)">' +
      '<rect x="75" y="-30" width="32" height="26" rx="4" fill="#2E8B57"/><rect x="88" y="-30" width="6" height="26" fill="#F6C453"/>' +
      '<rect x="112" y="-38" width="27" height="24" rx="4" fill="#3B82F6"/><rect x="123" y="-38" width="5" height="24" fill="#fff"/>' +
      '<ellipse cx="105" cy="22" rx="44" ry="38" fill="#8A5A34"/><path d="M86 -12 Q105 -22 124 -12" stroke="#5E3B20" stroke-width="6" fill="none"/>' +
      '<path d="M80 10 Q92 0 104 4" stroke="#A8744A" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>' +
      '</g>' +
      /* 운전석 산타(허리 아래는 차 안 · 1.35배) */
      '<g transform="translate(200 60) scale(1.35) translate(-200 -60)">' +
      '<path d="M166 60 Q166 12 200 12 Q234 12 234 60 Z" fill="#D7263D"/>' +
      '<path d="M190 18 L190 60 M210 18 L210 60" stroke="#fff" stroke-width="5" opacity=".9"/>' +
      '<circle cx="206" cy="-4" r="17" fill="#F7CDAE"/>' +
      '<path d="M188 -2 Q190 30 207 31 Q225 30 225 -2 Q216 8 207 6 Q198 8 188 -2 Z" fill="#fff"/>' +
      '<path d="M188 -11 L226 -11 Q222 -40 200 -40 Q180 -40 166 -22 Z" fill="#D7263D"/><circle cx="166" cy="-22" r="7.5" fill="#fff"/>' +
      '<rect x="185" y="-16" width="44" height="11" rx="5.5" fill="#fff"/>' +
      '<circle cx="214" cy="-7" r="2.4" fill="#333"/><circle cx="222" cy="-2" r="3.8" fill="#F2A285"/>' +
      '<path d="M212 30 Q240 40 262 32" stroke="#D7263D" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="265" cy="32" r="8.5" fill="#1F7A4D"/>' +
      '</g>' +
    '</g>' +
    deer(245, 72, false) + deer(330, 60, true) +
    '</svg>';
  var sl = document.createElement("div");
  sl.className = "xm-sleigh";
  sl.innerHTML = SLEIGH;
  document.body.appendChild(sl);
  var flying = false, passes = 0;

  /* 선물 벤츠 — 썰매 자루 쪽에서 떨어지며 커지고(가까이 오는 느낌) 좌우로 흔들리다 사라진다 */
  var CARS = ["g-class", "s-class", "e-class", "gle", "amg-gt", "sl"].map(function(n){ return "images/xmas/" + n + ".webp?v=261216b"; });
  var BOW = '<svg viewBox="0 0 100 70" aria-hidden="true">' +
    '<path d="M46 40 L33 68 L41 63 L45 70 L50 42 Z M54 40 L67 68 L59 63 L55 70 L50 42 Z" fill="#B3122E"/>' +
    '<path d="M50 38 C30 8 2 12 9 34 C13 47 34 45 50 38 Z M50 38 C70 8 98 12 91 34 C87 47 66 45 50 38 Z" fill="#D7263D"/>' +
    '<path d="M50 38 C35 22 18 21 19 31 C22 40 37 40 50 38 Z M50 38 C65 22 82 21 81 31 C78 40 63 40 50 38 Z" fill="#9E1027" opacity=".55"/>' +
    '<path d="M16 22 C22 15 32 16 40 26 M84 22 C78 15 68 16 60 26" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="50" cy="38" rx="9.5" ry="8.5" fill="#E2334B"/><ellipse cx="47" cy="35" rx="3.2" ry="2.2" fill="#fff" opacity=".45"/></svg>';
  var carAt = Math.floor(Math.random() * CARS.length), carsReady = false;
  function preload(){ if (carsReady) return; carsReady = true; CARS.concat(SLEIGH_IMG).forEach(function(u){ var im = new Image(); im.src = u; }); }
  window.addEventListener("load", preload);
  function drop(x0, y0, vx){
    var g = document.createElement("div");
    g.className = "xm-gift";
    g.innerHTML = '<img src="' + CARS[carAt++ % CARS.length] + '" alt="" decoding="async">' + BOW;
    document.body.appendChild(g);
    var W = window.innerWidth, H = window.innerHeight, gw = W <= 700 ? 130 : 190, big = 0.85 + Math.random() * 0.25;
    var T = W <= 700 ? 2600 : 3000, fall = H * (0.42 + Math.random() * 0.12), t0 = 0;
    var spin = (Math.random() < .5 ? -1 : 1) * (7 + Math.random() * 5), ph = Math.random() * 6.28;
    function step(t){
      if (!t0) t0 = t;
      var q = (t - t0) / T;
      if (q >= 1) { g.remove(); return; }
      var x = x0 + vx * T * (q - q * q / 2) - gw / 2;              /* 썰매 쪽으로 밀리다 점점 느려짐 */
      var y = y0 + fall * q * q;                                  /* 점점 빨리 떨어짐 */
      var sc = (0.4 + 0.6 * Math.min(1, q / 0.45)) * big;
      var op = q < 0.08 ? q / 0.08 : q > 0.72 ? (1 - q) / 0.28 : 1;
      g.style.opacity = op.toFixed(3);
      g.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + (Math.sin(q * 7 + ph) * spin).toFixed(2) + "deg) scale(" + sc.toFixed(3) + ")";
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function navBottom(){ var n = document.getElementById("nav"); return n ? Math.max(0, n.getBoundingClientRect().bottom) : 0; }
  function spark(x, y){
    var s = document.createElement("i");
    s.className = "xm-spark";
    s.style.cssText = "--x:" + x + "px;--y:" + y + "px;--dx:" + ((Math.random() - .5) * 30).toFixed(1) + "px;transform:translate(" + x + "px," + y + "px)";
    document.body.appendChild(s);
    setTimeout(function(){ s.remove(); }, 1850);
  }
  function later(){ setTimeout(fly, passes ? 20000 + Math.random() * 15000 : 2500); }
  function fly(){
    if (document.hidden || flying) { later(); return; }
    flying = true; passes++;
    var W = window.innerWidth, H = window.innerHeight, sw = W <= 700 ? 250 : 380, sh = sw * 112 / 390;
    var rev = passes % 2 === 0;                     /* 한 번은 왼쪽 → 오른쪽, 다음엔 오른쪽 → 왼쪽 */
    sl.classList.toggle("rev", rev);
    /* 상단 바 바로 밑 띠로만 난다 — 첫 화면 큰 할인 금액을 가리지 않게 */
    var top = navBottom() + 30, room = Math.min(90, H * 0.12);
    var y0 = top + Math.random() * room, D = W <= 700 ? 8500 : 13000, t0 = 0, lastSp = 0;
    /* 이번 비행에 선물을 떨어뜨릴 때(진행률) — 12-16 사용자 「많이」: 컴퓨터 9대 · 휴대폰 6대를 비행 내내 고르게(조금씩 들쭉날쭉) */
    var nDrop = W <= 700 ? 6 : 9, drops = [], di = 0;
    for (var k = 0; k < nDrop; k++) drops.push(.14 + (k + .5) / nDrop * .74 + (Math.random() - .5) * .05);
    preload();
    sl.style.display = "block";
    function step(t){
      if (!t0) t0 = t;
      var p = (t - t0) / D;
      if (p >= 1) { sl.style.display = "none"; flying = false; later(); return; }
      var x = rev ? W - p * (W + sw) : -sw + p * (W + sw);
      var y = y0 + Math.sin(p * Math.PI * 4) * 14 - p * 36;
      var rot = Math.cos(p * Math.PI * 4) * 4 * (rev ? -1 : 1);   /* 내려갈 때 머리가 아래로 */
      sl.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + rot.toFixed(2) + "deg)";
      if (di < drops.length && p >= drops[di]) {
        di++;
        drop(rev ? x + sw - sw * 0.085 : x + sw * 0.085, y + sh * 0.25, (rev ? -1 : 1) * (W + sw) / D * 0.45);
      }
      if (t - lastSp > 70) {
        lastSp = t;
        spark(rev ? x + sw - sw * 0.01 : x + sw * 0.01, y + sh * 0.66);
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  later();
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
