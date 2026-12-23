/* 정적 페이지 여섯 곳에서 같은 주문 주소와 아이콘을 사용합니다. */
(() => {
  const icon = path => `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
  const bag = icon('M4 8h16l1 13H3L4 8Zm4 2V7a4 4 0 0 1 8 0v3');
  document.body.insertAdjacentHTML('beforeend', `
    <nav lang="ko" class="store-actions" aria-label="매장 이용">
      <button type="button" aria-haspopup="dialog" aria-controls="order-sheet">${bag}네이버 주문</button>
      <a href="route.html">${icon('M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0')}길찾기</a>
      <a href="tel:01096178220">${icon('M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-3 1C10 20 4 14 3 6Q2 3 4 3Z')}전화</a>
    </nav>
    <dialog id="order-sheet" aria-labelledby="order-title" lang="ko">
      <div>
        <h2 id="order-title">네이버 주문</h2>
        <button type="button" aria-label="닫기">${icon('M6 6l12 12M6 18 18 6')}</button>
        <a href="https://booking.naver.com/order/bizes/1254497/items/6265210">${bag}포장 주문</a>
        <a href="https://booking.naver.com/order/bizes/1254497/items/6265209">${icon('M2 17h20M4 17a8 8 0 0 1 16 0M12 9V5M10 5h4M5 20h14')}매장 주문</a>
      </div>
    </dialog>`);
  const sheet = document.getElementById('order-sheet');
  // 기본 모달이 ESC, 키보드 포커스 제한과 닫은 뒤 포커스 복귀를 처리합니다.
  document.querySelector('.store-actions button').onclick = () => sheet.showModal();
  sheet.querySelector('button').onclick = () => sheet.close();
  sheet.onclick = event => {
    if (event.target === sheet) sheet.close();
  };
  matchMedia('(max-width: 800px)').onchange = () => sheet.close();
})();
