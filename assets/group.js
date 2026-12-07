/* ─────────────────────────────────────────────────────────
   6개 그룹 계열사 검색 (group.html · 12-07)
   자료 = assets/group-data.js (GROUP_LIST · GROUP_ORDER · GROUP_COUNT · GROUP_ASOF)
   - 띄어쓰기 · ㈜ · (주) · (유) · 주식회사 · 문장부호는 무시하고 찾는다(mou.js 와 같은 규칙)
   - 영문 대문자는 한글 읽기로도 맞춘다(SK = 에스케이, LG = 엘지, KT = 케이티, CJ = 씨제이)
   - 그룹 단추를 누르거나 그룹 이름만 넣으면(「삼성」「엘지」「SK그룹」) 그 그룹 계열사를 가나다순으로 모두 보여 준다
   ───────────────────────────────────────────────────────── */
(function(){
  var $ = function(id){ return document.getElementById(id); };
  var q = $("grpQ");
  if (!q || typeof GROUP_LIST === "undefined") return;
  var out = $("grpOut"), cnt = $("grpCnt"), x = $("grpX");
  var L2K = { a:"에이", b:"비", c:"씨", d:"디", e:"이", f:"에프", g:"지", h:"에이치", i:"아이", j:"제이", k:"케이", l:"엘", m:"엠",
              n:"엔", o:"오", p:"피", q:"큐", r:"알", s:"에스", t:"티", u:"유", v:"브이", w:"더블유", x:"엑스", y:"와이", z:"지" };
  function norm(s){
    return String(s).toLowerCase()
      .replace(/주식회사|유한회사|유한책임회사|\(주\)|\(유\)|㈜/g, "")
      .replace(/[\s·ㆍ.,()\[\]\-_&/'"’]+/g, "");
  }
  function kor(s){ return norm(s).replace(/[a-z]/g, function(c){ return L2K[c]; }); }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]; }); }

  var IDX = GROUP_LIST.map(function(r){
    return { n:r[0], g:r[1].split("·"), w:r[2], a:norm(r[0]), k:kor(r[0]) };
  });
  /* 그룹 이름만 넣었을 때 — 「삼성」「SK」「에스케이」「LG그룹」 … */
  var GKEY = {};
  GROUP_ORDER.forEach(function(g){ GKEY[kor(g)] = g; GKEY[kor(g + "그룹")] = g; });

  var total = 0;
  GROUP_ORDER.forEach(function(g){ total += GROUP_COUNT[g]; });
  document.querySelectorAll(".js-grp-n").forEach(function(el){ el.textContent = total.toLocaleString("ko-KR"); });
  document.querySelectorAll(".js-grp-asof").forEach(function(el){ el.textContent = GROUP_ASOF; });

  /* 그룹 단추 — 이름 옆에 계열사 수 */
  var chips = $("grpChips");
  chips.innerHTML = GROUP_ORDER.map(function(g){
    return '<button class="chip" type="button" data-g="' + esc(g) + '" aria-pressed="false">' + esc(g) + ' ' + GROUP_COUNT[g] + '곳</button>';
  }).join("");
  var sel = null;
  function press(){
    chips.querySelectorAll("[data-g]").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-g") === sel ? "true" : "false"); });
  }

  function item(r){
    return '<li class="mres__i"><i aria-hidden="true">✓</i><span><b>' + esc(r.n) + '</b>' +
      (r.w ? '<small>' + esc(r.w) + '</small>' : '') +
      r.g.map(function(g){ return '<em>' + esc(g) + ' 그룹 계열사</em>'; }).join(" ") + '</span></li>';
  }
  var MAX = 60;
  function run(){
    var raw = q.value.trim(), a = norm(raw), k = kor(raw);
    x.hidden = !raw;
    if (raw && GKEY[k]) sel = GKEY[k];
    else if (raw) sel = null;
    press();

    if (sel && (!raw || GKEY[k])) {
      var all = IDX.filter(function(r){ return r.g.indexOf(sel) >= 0; })
        .sort(function(p, r){ return p.a.localeCompare(r.a, "ko"); });
      cnt.textContent = sel + " 그룹 계열사 " + all.length + "곳 · 가나다순";
      out.innerHTML = all.map(item).join("");
      return;
    }
    if (a.length < 2 && !/[a-z]{2}/.test(a)) {
      out.innerHTML = ""; cnt.textContent = "회사 이름을 두 글자 이상 넣거나, 위 그룹 단추를 눌러 보세요"; return;
    }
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
    cnt.textContent = "「" + raw + "」 6개 그룹 계열사 " + hit.length + "곳" + (hit.length > MAX ? " · 앞 " + MAX + "곳만 보여 드려요 — 더 정확히 넣어 보세요" : "");
    out.innerHTML = hit.slice(0, MAX).map(item).join("");
  }

  var t;
  q.addEventListener("input", function(){ clearTimeout(t); t = setTimeout(run, 120); });
  x.addEventListener("click", function(){ q.value = ""; sel = null; run(); q.focus(); });
  chips.addEventListener("click", function(e){
    var b = e.target.closest("[data-g]");
    if (!b) return;
    var g = b.getAttribute("data-g");
    sel = sel === g ? null : g;
    q.value = "";
    run();
  });
  var pre = new URLSearchParams(location.search).get("q");
  if (pre) q.value = pre;
  run();
})();
