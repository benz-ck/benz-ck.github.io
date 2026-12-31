/* 첫 화면 사진 밑 「MOU 임직원 +2%」 카드(#grpCard) — 기한 없이 보인다(12-31 사용자 「유지해」)
   12-31 「6개 그룹 계열사 +7%」 검색 창은 12월 혜택 종료로 내렸다(옛 코드는 git ae568f3) */
(function(){
  var card = document.getElementById("grpCard");
  if (!card) return;
  card.hidden = false;
  var hny = card.querySelector(".gpc__xmas");
  if (hny && new Date() >= new Date(2027, 1, 1)) hny.hidden = true;   /* 새해 글자는 newyear.js 꾸밈과 같이 끝난다 */
})();
