// スマホで読んでいる人には、ダウンロードの代わりに「パソコンに送る」を出す（トップと同じ考え）
(() => {
  const n = navigator; if (!(/iPhone|iPad|Android/i.test(n.userAgent) || (n.maxTouchPoints > 1 && /Mac/.test(n.userAgent)))) return;
  const m = document.getElementById('dl-mac'), w = document.getElementById('dl-win'); if (!m) return;
  const b = document.createElement('button'), p = document.createElement('p');
  b.className = 'btn solid'; b.type = 'button'; b.textContent = 'Send the link to my computer'; b.dataset.goatcounterClick = 'sendself-share';
  p.className = 'dim'; p.style.cssText = 'flex-basis:100%;width:100%;margin:0 0 8px;font-size:15px'; p.textContent = 'On your computer, search: Beatpaper. Or send yourself this page and open it there.';
  b.onclick = async () => { const url = location.origin + location.pathname + '?utm_source=' + encodeURIComponent(new URLSearchParams(location.search).get('utm_source') || 'direct') + '&utm_medium=sendself';
    try { if (n.share) await n.share({ title: 'Beatpaper', text: 'Open this on your computer, or search: Beatpaper', url }); else { await n.clipboard.writeText(url); b.textContent = 'Link copied'; } } catch (e) {} };
  m.parentNode.insertBefore(p, m); m.replaceWith(b); if (w) w.remove();
})();
