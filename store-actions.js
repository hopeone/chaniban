/* 정적 페이지 여섯 곳에서 같은 주문 주소와 아이콘을 사용합니다. */
(() => {
  const icon = path => `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
  const bag = icon('M4 8h16l1 13H3L4 8Zm4 2V7a4 4 0 0 1 8 0v3');
  // 배열 순서대로 표시합니다. 바로 연결할 때는 url, 주문 방식 선택이 필요하면 options를 지정합니다.
  const orderChannels = [
    {
      name: '네이버 주문', color: '#03C75A', icon: bag,
      options: [
        { name: '포장 주문', icon: bag, url: 'https://booking.naver.com/order/bizes/1254497/items/6265210' },
        { name: '매장 주문', icon: icon('M2 17h20M4 17a8 8 0 0 1 16 0M12 9V5M10 5h4M5 20h14'), url: 'https://booking.naver.com/order/bizes/1254497/items/6265209' }
      ]
    },
    {
      name: '배달의민족', caption: '배달의민족으로 주문하기', color: '#2AC1BC',
      icon: icon('M2 5h12v12H8m-6-4V5m12 4h5l3 5v3h-2m-6 0h2M8 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0m13 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0'),
      url: 'https://s.baemin.com/aI000g1b2wLsb'
    },
    {
      name: '쿠팡이츠', caption: '쿠팡이츠로 주문하기', color: '#00A8E5',
      icon: icon('M13 2 4 14h7l-1 8 10-13h-8l1-7Z'),
      url: 'https://web.coupangeats.com/share?storeId=657481&dishId&key=6d7f6add-1635-4457-8897-07ccb83878f4'
    },
    {
      name: '땡겨요', caption: '땡겨요로 주문하기', color: '#F05A22',
      icon: icon('M3 10h18a9 9 0 0 1-18 0ZM8 21h8M7 7V4m5 3V2m5 5V4'),
      url: 'https://fdofd.ddangyo.com/gateway1.html?W9fiiO7'
    }
  ];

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
        <div class="order-options" id="order-channels"></div>
        <div class="order-options" id="order-details" hidden></div>
      </div>
    </dialog>`);
  const sheet = document.getElementById('order-sheet');
  const channels = sheet.querySelector('#order-channels');
  const details = sheet.querySelector('#order-details');
  const back = sheet.querySelector('.order-back');
  const title = sheet.querySelector('h2');
  let selected;

  // 링크는 쿼리를 재구성하지 않고 제공된 주소를 그대로 연결합니다.
  function addOption(container, item, color, caption) {
    const row = document.createElement(item.url ? 'a' : 'button');
    if (item.url) {
      row.href = item.url;
    } else {
      row.type = 'button';
      row.setAttribute('aria-controls', details.id);
      row.onclick = () => {
        selected = row;
        details.replaceChildren();
        item.options.forEach(option => addOption(details, option, color));
        title.textContent = item.name;
        channels.hidden = true;
        details.hidden = back.hidden = false;
        details.firstElementChild.focus();
      };
    }
    row.style.setProperty('--channel-color', color);
    row.innerHTML = item.icon + '<span></span>';
    const label = row.querySelector('span');
    label.textContent = item.name;
    if (caption) {
      const small = document.createElement('small');
      small.textContent = caption;
      label.append(small);
    }
    container.append(row);
  }

  for (const channel of orderChannels) {
    const caption = channel.options
      ? channel.options.map(option => option.name).join(' · ')
      : channel.caption;
    addOption(channels, channel, channel.color, caption);
  }

  // 다시 열면 첫 채널부터, 뒤로 가면 직전에 선택한 채널부터 탐색합니다.
  function showChannels() {
    title.textContent = '바로 주문하기';
    channels.hidden = false;
    details.hidden = back.hidden = true;
  }
  document.querySelector('.store-actions button').onclick = () => {
    showChannels();
    sheet.showModal();
    channels.firstElementChild.focus();
  };
  back.onclick = () => {
    showChannels();
    selected.focus();
  };
  sheet.querySelector('.order-close').onclick = () => sheet.close();
  sheet.onclick = event => {
    if (event.target === sheet) sheet.close();
  };
  matchMedia('(max-width: 800px)').onchange = () => sheet.close();
})();
