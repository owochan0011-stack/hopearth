/* 공통 상단 메뉴 — 메뉴를 바꾸려면 이 파일 한 곳만 수정하세요.
   각 페이지에서 <script src="header.js"></script> 를 헤더를 넣을 자리에 두면 됩니다. */
(function () {
  var html = `
<header class="header">
  <div class="wrap">
    <a href="index.html" class="logo">HOPEARTH</a>
    <nav aria-label="주 메뉴">
      <div class="menu">
        <a href="#">소개</a>
        <ul class="drop"><li><a href="#">개요</a></li><li><a href="index.html#footer">연락처</a></li></ul>
      </div>
      <div class="menu">
        <a href="index.html#campaign">캠페인</a>
        <ul class="drop">
          <li><a class="c-blue" href="#">해양</a></li>
          <li><a class="c-yellow" href="#">건강한 삶</a></li>
          <li><a class="c-gray" href="#">플라스틱</a></li>
        </ul>
      </div>
      <div class="menu">
        <a href="#">후원/참여</a>
        <ul class="drop"><li><a href="../donate/">1 후원하기</a></li><li><a href="#">2 청원하기</a></li><li><a href="#">3 참여하기</a></li></ul>
      </div>
      <div class="menu">
        <a href="index.html#news">소식</a>
        <ul class="drop"><li><a href="index.html#news">최근 소식</a></li></ul>
      </div>
      <div class="menu">
        <a href="./login/">로그인</a>
        <ul class="drop"><li><a href="./signup/">회원가입</a></li><li><a href="./login/">로그인</a></li></ul>
      </div>
    </nav>
  </div>
</header>`;
  document.currentScript.insertAdjacentHTML('beforebegin', html);
})();
