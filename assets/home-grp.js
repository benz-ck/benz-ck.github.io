/* ─────────────────────────────────────────────────────────
   12-08 첫 화면 사진 밑 「6개 그룹 계열사 +7%」 카드(#grpCard) + 「내 회사 확인하기」 검색 창(#grpDlg)
   - 카드(지금은 「MOU 임직원 +2%」)는 기한 없이 보인다 — 12-31 사용자 「1번은 유지해」. UNTIL 은 6개 그룹 +7% 검색 창에만 쓴다
   - D-day = 오늘부터 12월 31일까지 남은 날(31일 당일 = D-DAY)
   - 계열사 명단 assets/group-data.js(39KB)는 창을 처음 열 때만 불러온다. 못 불러오면 group.html 로 간다
   - 검색 규칙은 group.js 와 같다(㈜ · 띄어쓰기 무시 · SK = 에스케이, LG = 엘지). 앞 SHOW 곳만 보여 주고 나머지는 group.html?q=
   ───────────────────────────────────────────────────────── */
(function(){
  var UNTIL = "2026-12-31", DATA = "assets/group-data.js?v=261207a", SHOW = 6;
  var $ = function(id){ return document.getElementById(id); };
  var card = $("grpCard");
  if (!card) return;
  var now = new Date();
  var today = now.getFullYear() + "-" + ("0" + (now.getMonth() + 1)).slice(-2) + "-" + ("0" + now.getDate()).slice(-2);
  card.hidden = false;
  var hny = card.querySelector(".gpc__xmas");
  if (hny && today > "2027-01-31") hny.hidden = true;   /* 새해 글자는 newyear.js 꾸밈과 같이 끝난다 */
  if (today > UNTIL) return;

  var u = UNTIL.split("-"), end = new Date(+u[0], +u[1] - 1, +u[2]);
  var left = Math.round((end - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  document.querySelectorAll(".js-grp-dday").forEach(function(el){ el.textContent = left > 0 ? "D-" + left : "D-DAY"; });

  var dlg = $("grpDlg"), open = $("grpOpen");
  if (!dlg || !open || typeof dlg.showModal !== "function") return;   /* 창을 못 여는 브라우저 = 그냥 group.html 로 */
  var q = $("grpDlgQ"), qx = $("grpDlgQX"), out = $("grpDlgOut"), cnt = $("grpDlgCnt");
  var HINT = cnt.textContent;

  var L2K = { a:"에이", b:"비", c:"씨", d:"디", e:"이", f:"에프", g:"지", h:"에이치", i:"아이", j:"제이", k:"케이", l:"엘", m:"엠",
              n:"엔", o:"오", p:"피", q:"큐", r:"알", s:"에스", t:"티", u:"유", v:"브이", w:"더블유", x:"엑스", y:"와이", z:"지" };
  function norm(s){
    return String(s).toLowerCase()
      .replace(/주식회사|유한회사|유한책임회사|\(주\)|\(유\)|㈜/g, "")
      .replace(/[\s·ㆍ.,()\[\]\-_&/'"’]+/g, "");
  }
  function kor(s){ return norm(s).replace(/[a-z]/g, function(c){ return L2K[c]; }); }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]; }); }

  var IDX = null, GKEY = {}, loading = false;
  function build(){
    IDX = GROUP_LIST.map(function(r){ return { n:r[0], g:r[1].split("·"), w:r[2], a:norm(r[0]), k:kor(r[0]) }; });
    GROUP_ORDER.forEach(function(g){ GKEY[kor(g)] = g; GKEY[kor(g + "그룹")] = g; });
  }
  function load(){
    if (IDX || loading) return;
    if (typeof GROUP_LIST !== "undefined") { build(); run(); return; }
    loading = true;
    cnt.textContent = "계열사 명단을 불러오는 중이에요…";
    var s = document.createElement("script");
    s.src = DATA;
    s.onload = function(){ loading = false; if (typeof GROUP_LIST === "undefined") return s.onerror(); build(); run(); };
    s.onerror = function(){ location.href = open.getAttribute("href") + (q.value.trim() ? "?q=" + encodeURIComponent(q.value.trim()) : ""); };
    document.head.appendChild(s);
  }

  function item(r){
    return '<li class="mres__i"><i aria-hidden="true">✓</i><span><b>' + esc(r.n) + '</b>' +
      (r.w ? '<small>' + esc(r.w) + '</small>' : '') +
      r.g.map(function(g){ return '<em>' + esc(g) + ' 그룹 계열사 · +7% 대상</em>'; }).join(" ") + '</span></li>';
  }
  function more(href, txt){ return '<li class="gdlg__more" style="list-style:none;grid-column:1/-1"><a href="' + href + '">' + txt + ' →</a></li>'; }

  function run(){
    var raw = q.value.trim(), a = norm(raw), k = kor(raw);
    qx.hidden = !raw;
    if (!IDX) return;
    if (raw && GKEY[k]) {
      var g = GKEY[k], n = IDX.filter(function(r){ return r.g.indexOf(g) >= 0; }).length;
      cnt.innerHTML = '<b>' + esc(g) + ' 그룹 계열사 ' + n + '곳</b>이 모두 대상이에요.';
      out.innerHTML = more("group.html?q=" + encodeURIComponent(g), esc(g) + " 그룹 계열사 " + n + "곳 모두 보기");
      return;
    }
    if (a.length < 2 && !/[a-z]{2}/.test(a)) { out.innerHTML = ""; cnt.textContent = HINT; return; }
    var hit = IDX.filter(function(r){ return r.a.indexOf(a) >= 0 || r.k.indexOf(k) >= 0; });
    hit.sort(function(p, r){ return (p.k.indexOf(k) === 0 ? 0 : 1) - (r.k.indexOf(k) === 0 ? 0 : 1) || p.n.length - r.n.length; });
    if (!hit.length) {
      cnt.textContent = "「" + raw + "」 — 6개 그룹 계열사 명단에서 찾지 못했어요";
      out.innerHTML = '<div class="mres__none"><b>MOU 제휴사일 수도 있어요.</b>' +
        '<span>6개 그룹 계열사가 아니어도 회사나 협회가 MOU 제휴사면 임직원 혜택을 받을 수 있습니다. 계열사 명단은 ' + esc(GROUP_ASOF) + ' 공개 기준이라 그 뒤에 계열사가 된 회사는 빠져 있을 수 있어요.</span>' +
        '<span><a class="btn btn--line" href="mou.html?q=' + encodeURIComponent(raw) + '">MOU 제휴사에서 찾기 →</a> ' +
        '<a class="btn btn--gold" href="quote.html">회사 이름 보내고 확인받기 →</a></span></div>';
      return;
    }
    cnt.innerHTML = '「' + esc(raw) + '」 <b>6개 그룹 계열사 ' + hit.length + '곳</b>을 찾았어요.';
    out.innerHTML = hit.slice(0, SHOW).map(item).join("") +
      (hit.length > SHOW ? more("group.html?q=" + encodeURIComponent(raw), "나머지 " + (hit.length - SHOW) + "곳까지 모두 보기") : "");
  }

  var fine = window.matchMedia && matchMedia("(hover:hover) and (pointer:fine)").matches;
  open.addEventListener("click", function(e){
    e.preventDefault();
    dlg.showModal();
    dlg.querySelector(".gdlg__in").scrollTop = 0;
    if (fine) q.focus();
    load();
  });
  $("grpDlgX").addEventListener("click", function(){ dlg.close(); });
  dlg.addEventListener("click", function(e){ if (e.target === dlg) dlg.close(); });
  var t;
  q.addEventListener("input", function(){ clearTimeout(t); t = setTimeout(run, 120); });
  q.addEventListener("keydown", function(e){ if (e.key === "Enter") { e.preventDefault(); clearTimeout(t); run(); if (!fine) q.blur(); } });
  qx.addEventListener("click", function(){ q.value = ""; run(); q.focus(); });
})();
