/* 정적 페이지 여섯 곳에서 같은 주문 주소와 아이콘을 사용합니다. */
(() => {
  const icon = path => `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
  const bag = icon('M4 8h16l1 13H3L4 8Zm4 2V7a4 4 0 0 1 8 0v3');
  document.body.insertAdjacentHTML('beforeend', `
    <nav lang="ko" class="store-actions" aria-label="매장 이용">
      <button type="button" aria-haspopup="dialog" aria-controls="order-sheet">${bag}주문하기</button>
      <a href="route.html">${icon('M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0')}길찾기</a>
      <a href="tel:01096178220">${icon('M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-3 1C10 20 4 14 3 6Q2 3 4 3Z')}전화</a>
    </nav>
    <dialog id="order-sheet" aria-labelledby="order-title" lang="ko">
      <div>
        <button type="button" class="order-back" aria-label="주문 채널로 돌아가기" hidden>${icon('M20 12H4m7-7-7 7 7 7')}</button>
        <h2 id="order-title" aria-live="polite">바로 주문하기</h2>
        <button type="button" class="order-close" aria-label="닫기">${icon('M6 6l12 12M6 18 18 6')}</button>
        <div class="order-options" id="order-channels">
          <button type="button" aria-controls="naver-options">${bag}<span>네이버 주문<small>포장 주문 · 매장 주문</small></span></button>
          <a class="baemin" href="https://s.baemin.com/aI000g1b2wLsb">${icon('M2 5h12v12H8m-6-4V5m12 4h5l3 5v3h-2m-6 0h2M8 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0m13 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0')}<span>배달의민족<small>배달의민족으로 주문하기</small></span></a>
          <a class="ddangyo" href="https://fdofd.ddangyo.com/gateway1.html?W9fiiO7">${icon('M3 10h18a9 9 0 0 1-18 0ZM8 21h8M7 7V4m5 3V2m5 5V4')}<span>땡겨요<small>땡겨요로 주문하기</small></span></a>
        </div>
        <div class="order-options" id="naver-options" hidden>
        <a href="https://booking.naver.com/order/bizes/1254497/items/6265210">${bag}포장 주문</a>
        <a href="https://booking.naver.com/order/bizes/1254497/items/6265209">${icon('M2 17h20M4 17a8 8 0 0 1 16 0M12 9V5M10 5h4M5 20h14')}매장 주문</a>
        </div>
      </div>
    </dialog>`);
  const sheet = document.getElementById('order-sheet');
  const channels = sheet.querySelector('#order-channels');
  const naver = channels.querySelector('button');
  const details = sheet.querySelector('#naver-options');
  const back = sheet.querySelector('.order-back');
  // 같은 대화상자 안에서 화면을 바꾸고, 돌아올 때 선택했던 버튼으로 포커스를 옮깁니다.
  function showOptions(isNaver) {
    channels.hidden = isNaver;
    details.hidden = back.hidden = !isNaver;
    sheet.querySelector('h2').textContent = isNaver ? '네이버 주문' : '바로 주문하기';
    (isNaver ? details.querySelector('a') : naver).focus();
  }
  document.querySelector('.store-actions button').onclick = () => {
    sheet.showModal();
    showOptions(false);
  };
  naver.onclick = () => showOptions(true);
  back.onclick = () => showOptions(false);
  sheet.querySelector('.order-close').onclick = () => sheet.close();
  sheet.onclick = event => {
    if (event.target === sheet) sheet.close();
  };
  matchMedia('(max-width: 800px)').onchange = () => sheet.close();
})();
