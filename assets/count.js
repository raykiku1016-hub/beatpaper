// 来た人数を数える（自作）。クッキーも番号も使わず、合計の数だけを送る。追跡を断る設定の人は数えない
(() => {
  const URL_ = 'https://script.google.com/macros/s/AKfycbzql348s2e3anU3jP8F3JjhAtNLulHFd0ggJUiT7JFd3qOHohtABJGktVdUjICy96qYdg/exec?p=visit', n = navigator, ua = n.userAgent;
  if (n.doNotTrack === '1' || n.globalPrivacyControl || n.webdriver || location.hostname !== 'raykiku1016-hub.github.io') return;
  const q = new URLSearchParams(location.search), p = location.pathname.replace(/^\/beatpaper\/|index\.html$|\/$/g, '');
  const page = !p ? 'home' : /^(ja\/)?guides\//.test(p) ? 'guide-' + p.replace(/^(ja\/)?guides\//, '') : p.split('/').pop();
  const host = (() => { try { return new URL(document.referrer).hostname; } catch (e) { return ''; } })();
  const same = host === location.hostname, KNOWN = { instagram: /instagram/, tiktok: /tiktok/, youtube: /youtu/, x: /(^|\.)(t\.co|x\.com|twitter\.com)$/, google: /google/, bing: /bing/, gumroad: /gumroad/, github: /^github\.com$/, reddit: /reddit/, note: /note\.com$/ };
  let src = (q.get('utm_source') || q.get('src') || '').toLowerCase(); if (q.get('utm_medium') === 'sendself' || q.get('from') === 'try') src = 'sendself';
  if (!/^[a-z0-9_-]{1,20}$/.test(src)) src = same ? 'inside' : !host ? 'direct' : Object.keys(KNOWN).find(k => KNOWN[k].test(host)) || 'other';
  const phone = /iPhone|iPad|Android/i.test(ua) || (/Mac/.test(ua) && n.maxTouchPoints > 1), dev = phone ? 'phone' : /Mac/.test(ua) ? 'mac' : /Windows/.test(ua) ? 'win' : 'other';
  const once = new Set();
  const send = event => { if (once.has(event)) return; once.add(event); try { n.sendBeacon(URL_, JSON.stringify({ page, event, src, dev, lang: /^ja/.test(n.language) ? 'ja' : 'other' })); } catch (e) {} };
  window.goatcounter = { count: o => send(o.path) }; // 体験版は前からこの名前で呼んでいる
  document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('[data-goatcounter-click]'); if (a) send(a.dataset.goatcounterClick); }, true);
  send('view');
})();
