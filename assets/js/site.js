/* Bar 48: live open/closed status, mobile action dock, home header. Needs lang.js. */
(function () {
  const OPEN_MIN = 30;       // 00:30
  const CLOSE_MIN = 6 * 60;  // 06:00

  function batumiMinutes() {
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Tbilisi', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
      }).formatToParts(new Date());
      const h = +parts.find(p => p.type === 'hour').value;
      const m = +parts.find(p => p.type === 'minute').value;
      return h * 60 + m;
    } catch (e) {
      const d = new Date();
      return ((d.getUTCHours() + 4) % 24) * 60 + d.getUTCMinutes();
    }
  }

  function renderStatus() {
    const lang = document.documentElement.lang || 'en';
    const now = batumiMinutes();
    const open = now >= OPEN_MIN && now < CLOSE_MIN;
    document.querySelectorAll('[data-status]').forEach(el => {
      el.dataset.open = String(open);
      el.innerHTML = '';
      if ('statusShort' in el.dataset) {
        el.textContent = open ? htmlToText(t('openShort', lang)) : '00:30';
        el.title = open ? htmlToText(t('openNow', lang)) : htmlToText(t('opensAt', lang));
        return;
      }
      const a = document.createElement('span');
      a.textContent = open ? htmlToText(t('openNow', lang)) : htmlToText(t('opensAt', lang));
      el.appendChild(a);
      if (open) {
        const sep = document.createElement('span');
        sep.className = 'status-sep';
        sep.textContent = '·';
        const b = document.createElement('span');
        b.textContent = htmlToText(t('untilClose', lang));
        el.append(' ', sep, ' ', b);
      }
    });
  }

  function setupDock() {
    const dock = document.querySelector('.dock');
    if (!dock) return;
    const anchor = document.querySelector('[data-dock-anchor]');
    if (!anchor || !('IntersectionObserver' in window)) { dock.dataset.show = 'true'; return; }
    new IntersectionObserver(([e]) => {
      dock.dataset.show = String(!e.isIntersecting && e.boundingClientRect.top < 0);
    }).observe(anchor);
  }

  /* Home: the header is transparent over the hero photo and turns solid once the page moves. */
  function setupHeader() {
    const header = document.querySelector('.home .site-header');
    if (!header) return;
    const update = () => header.toggleAttribute('data-solid', scrollY > 24);
    update();
    addEventListener('scroll', update, { passive: true });
  }

  /* Phones hand maps and Telegram links to their apps. Through a new tab, Chrome first grows an empty
     black tab over the page and leaves it behind, so on touch screens these links open in place. */
  function setupAppLinks() {
    if (!matchMedia('(hover: none) and (pointer: coarse)').matches) return;
    document.querySelectorAll('a[target="_blank"]').forEach(a => a.removeAttribute('target'));
  }

  function init() {
    renderStatus();
    setInterval(renderStatus, 60 * 1000);
    document.addEventListener('languagechange48', renderStatus);
    setupDock();
    setupHeader();
    setupAppLinks();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
