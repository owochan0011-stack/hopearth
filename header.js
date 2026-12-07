/* 공통 상단 메뉴 — 메뉴를 바꾸려면 이 파일 한 곳만 고치면 모든 페이지에 적용돼요.

   사용법: 헤더를 넣을 자리에 이 한 줄을 적습니다. (이 파일이 있는 폴더 기준으로 경로만 맞추세요)
     - 루트(맨 바깥) 폴더의 페이지 :  <script src="header.js"></script>
     - 한 단계 안쪽 폴더의 페이지   :  <script src="../header.js"></script>

   메뉴 링크는 아래 base(= header.js가 있는 폴더)를 기준으로 만들어져서,
   페이지가 어느 폴더에 있어도 링크가 깨지지 않아요. */
(function () {
  // header.js 자신의 주소에서 "header.js" 앞부분(폴더 주소)을 뽑아냅니다.
  var base = document.currentScript.src.replace(/header\.js.*$/, '');

  var html = `
<header class="header">
  <div class="wrap">
    <a href="${base}index.html" class="logo">HOPEARTH</a>
    <nav aria-label="주 메뉴">
      <div class="menu">
        <a>소개</a>
        <ul class="drop"><li><a href="${base}/about/about.html">개요</a></li><li><a href="${base}/contact/contact.html">연락처</a></li></ul>
      </div>
      <div class="menu">
        <a href="${base}index.html#campaign">캠페인</a>
        <ul class="drop">
          <li><a class="c-blue" href="${base}/campaign/ocean.html">해양</a></li>
          <li><a class="c-yellow" href="${base}/campaign/health.html">건강한 삶</a></li>
          <li><a class="c-gray" href="${base}/campaign/plastic.html">플라스틱</a></li>
        </ul>
      </div>
      <div class="menu">
        <a href="${base}donate/donate.html">후원/참여</a>
        <ul class="drop"><li><a href="${base}donate/donate.html">1 후원하기</a></li><li><a href="${base}error/404.html">2 청원하기</a></li><li><a href="${base}error/404.html">3 참여하기</a></li></ul>
      </div>
      <div class="menu">
        <a>소식</a>
        <ul class="drop"><li><a href="${base}/news/news.html">최근 소식</a></li></ul>
      </div>
      <div class="menu">
        <a href="${base}/login/login.html">로그인</a>
        <ul class="drop"><li><a href="${base}/signup/signup.html">회원가입</a></li><li><a href="${base}/login/login.html">로그인</a></li></ul>
      </div>
    </nav>
  </div>
</header>`;
  document.currentScript.insertAdjacentHTML('beforebegin', html);
})();
