/* Bar 48: photo viewer of the Photos page and of the two photo rows on the home page. A photo opens over the whole screen.
   Touch: swipe sideways to browse, up or down to close, pinch or double-tap to zoom, drag to move a zoomed photo.
   Mouse: click or wheel to zoom, drag to move, arrows on the sides. Keys: left, right, Esc.
   Needs lang.js. */
(function () {
  const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';
  const EASE = '220ms ' + EASE_OUT;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  function icon(d) {
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
  }

  function build() {
    const el = document.createElement('dialog');
    el.className = 'viewer';
    el.innerHTML =
      '<div class="viewer-stage"><img alt=""></div>' +
      '<div class="viewer-foot" aria-live="polite">' +
        '<p class="viewer-count"></p>' +
      '</div>' +
      '<button type="button" class="viewer-btn viewer-close" data-label="close">' + icon('M6 6l12 12M18 6 6 18') + '</button>' +
      '<button type="button" class="viewer-btn viewer-prev" data-label="prevPhoto">' + icon('m15 5-7 7 7 7') + '</button>' +
      '<button type="button" class="viewer-btn viewer-next" data-label="nextPhoto">' + icon('m9 5 7 7-7 7') + '</button>';
    document.body.append(el);
    return el;
  }

  function init() {
    if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
    const photos = [...document.querySelectorAll('.gallery img, .drift img')];
    if (!photos.length) return;

    const viewer = build();
    const $ = s => viewer.querySelector(s);
    const image = $('.viewer-stage img');
    const stage = $('.viewer-stage');
    image.draggable = false;
    let current = 0;
    let closing = false;

    /* ---------- The photos on the page become buttons ---------- */

    photos.forEach((thumb, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'shot';
      button.setAttribute('aria-haspopup', 'dialog');
      // The rows on the home page run off the screen: one Tab stop, and the arrows lead to the rest.
      if (i && thumb.closest('.drift')) button.tabIndex = -1;
      thumb.replaceWith(button);
      button.append(thumb);
      button.addEventListener('click', () => open(i));
    });

    /* ---------- Showing a photo ---------- */

    function show(index) {
      resetZoom();
      current = (index + photos.length) % photos.length;
      const thumb = photos[current];
      const width = +thumb.getAttribute('width');
      const height = +thumb.getAttribute('height');
      image.src = thumb.src;
      image.alt = thumb.alt;
      // Small photos are enlarged only as far as they still look good.
      image.style.setProperty('--ar', width / height);
      image.style.setProperty('--w', Math.round(width * (width < 600 ? 2.2 : 1.1)) + 'px');
      $('.viewer-count').textContent = (current + 1) + ' / ' + photos.length;

      // The neighbours load ahead, so browsing on does not wait.
      [1, -1].forEach(d => { new Image().src = photos[(current + d + photos.length) % photos.length].src; });
    }

    /* ---------- Opening from the photo on the page and going back to it ---------- */

    // The viewer's photo, moved, scaled and cropped to lie exactly over the one on the page. Null if that is out of sight.
    function overThumb(thumb) {
      const from = thumb.getBoundingClientRect();
      const to = image.getBoundingClientRect();
      if (!to.width || from.bottom < 0 || from.top > innerHeight || from.right < 0 || from.left > innerWidth) return null;
      const k = Math.max(from.width / to.width, from.height / to.height);
      const cropX = Math.max(0, (to.width - from.width / k) / 2);
      const cropY = Math.max(0, (to.height - from.height / k) / 2);
      const radius = parseFloat(getComputedStyle(thumb.parentNode).borderTopLeftRadius) / k + 'px';
      return {
        transform: 'translate(' + (from.left + from.width / 2 - to.left - to.width / 2) + 'px, ' +
          (from.top + from.height / 2 - to.top - to.height / 2) + 'px) scale(' + k + ')',
        clipPath: 'inset(' + cropY + 'px ' + cropX + 'px round ' + radius + ')'
      };
    }
    const wholePhoto = () => ({ transform: 'none', clipPath: 'inset(0px round 6px)' });

    function stopMotion() {
      viewer.getAnimations({ subtree: true }).forEach(a => a.cancel());
      photos.forEach(p => p.parentNode.classList.remove('is-lifted'));
    }

    function open(index) {
      const lang = document.documentElement.lang;
      viewer.setAttribute('aria-label', htmlToText(t('photosNav', lang)));
      viewer.querySelectorAll('[data-label]').forEach(b => b.setAttribute('aria-label', htmlToText(t(b.dataset.label, lang))));
      show(index);
      viewer.showModal();
      if (reduceMotion.matches) return;
      const start = overThumb(photos[current]);
      const timing = { duration: 380, easing: EASE_OUT };
      viewer.animate([{ backgroundColor: 'transparent' }, {}], { duration: 220, easing: 'ease-out' });
      if (!start) return;
      const shot = photos[current].parentNode;
      shot.classList.add('is-lifted');
      image.animate([start, wholePhoto()], timing).finished
        .then(() => shot.classList.remove('is-lifted'), () => {});
    }

    function close() {
      if (closing || !viewer.open) return;
      const thumb = photos[current];
      // Where the finger or the zoom left the photo
      const from = { ...wholePhoto(), transform: image.style.transform || 'none', translate: image.style.translate || '0px 0px' };
      const ground = getComputedStyle(viewer).backgroundColor;
      stopMotion();
      resetZoom();
      resetDrag();
      // The page follows the browsing: the last photo seen is the one in view.
      thumb.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
      const done = () => {
        closing = false;
        viewer.classList.remove('is-closing');
        viewer.close();
        stopMotion();
        thumb.parentNode.focus({ preventScroll: true });
      };
      if (reduceMotion.matches) return done();
      closing = true;
      viewer.classList.add('is-closing');
      const end = overThumb(thumb);
      const timing = { duration: 280, easing: EASE_OUT, fill: 'forwards' };
      viewer.animate([{ backgroundColor: ground }, { backgroundColor: 'transparent' }], timing);
      if (end) thumb.parentNode.classList.add('is-lifted');
      image.animate(end ? [from, { ...end, translate: '0px 0px' }] : [{ ...from, opacity: 1 }, { ...from, opacity: 0 }], timing)
        .finished.then(done, done);
    }

    $('.viewer-close').addEventListener('click', close);
    $('.viewer-prev').addEventListener('click', () => show(current - 1));
    $('.viewer-next').addEventListener('click', () => show(current + 1));
    viewer.addEventListener('cancel', event => { event.preventDefault(); close(); });
    viewer.addEventListener('click', event => {
      if (event.target === viewer || event.target === stage) close();
    });
    viewer.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') show(current - 1);
      else if (event.key === 'ArrowRight') show(current + 1);
      else if (!['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();   // the page behind stays where it is
    });

    /* ---------- Gestures on the photo, not on the page ---------- */

    const zoom = { s: 1, x: 0, y: 0 };
    const pointers = new Map();
    let gesture = null;
    let lastTap = null;
    let lastPointerType = 'mouse';
    let suppressClick = false;

    function setDrag(x, y, fade) {
      image.style.translate = x + 'px ' + y + 'px';
      if (fade === undefined) viewer.style.removeProperty('--fade');
      else viewer.style.setProperty('--fade', fade.toFixed(3));
    }
    function resetDrag() {
      image.style.transition = image.style.translate = image.style.opacity = '';
      viewer.style.removeProperty('--fade');
    }
    function animate(apply, done) {
      const ms = reduceMotion.matches ? 0 : 220;
      image.style.transition = ms ? ['translate', 'transform', 'opacity'].map(p => p + ' ' + EASE).join(', ') : 'none';
      apply();
      setTimeout(() => {
        image.style.transition = '';
        if (done) done();
      }, ms);
    }

    function applyZoom() {
      image.style.transform = zoom.s === 1 ? '' : 'translate(' + zoom.x + 'px, ' + zoom.y + 'px) scale(' + zoom.s + ')';
      viewer.classList.toggle('is-zoomed', zoom.s > 1);
    }
    function resetZoom() {
      zoom.s = 1;
      zoom.x = zoom.y = 0;
      applyZoom();
    }
    // The photo's box as laid out, without the zoom.
    function baseRect() {
      const s = stage.getBoundingClientRect();
      return { cx: s.left + s.width / 2, cy: s.top + s.height / 2, w: image.offsetWidth, h: image.offsetHeight };
    }
    // Small photos get soft, so they zoom less.
    const maxZoom = base => clamp(image.naturalWidth * 4 / base.w, 2, 4);
    // A zoomed photo moves only as far as its edges reach the edges of the screen.
    function clampPan(base) {
      const axis = (v, size, center, room) => (size <= room ? 0 : clamp(v, room - center - size / 2, size / 2 - center));
      zoom.x = axis(zoom.x, base.w * zoom.s, base.cx, innerWidth);
      zoom.y = axis(zoom.y, base.h * zoom.s, base.cy, innerHeight);
    }
    // Zoom to `s`, keeping the point under (px, py) in place.
    function zoomAt(s, px, py) {
      const base = baseRect();
      s = clamp(s, 1, maxZoom(base));
      zoom.x = px - base.cx - (px - base.cx - zoom.x) * s / zoom.s;
      zoom.y = py - base.cy - (py - base.cy - zoom.y) * s / zoom.s;
      zoom.s = s;
      if (s === 1) zoom.x = zoom.y = 0;
      else clampPan(base);
      applyZoom();
    }
    function toggleZoom(px, py) {
      animate(() => (zoom.s > 1 ? resetZoom() : zoomAt(2.5, px, py)));
    }
    // After a pinch: back to the allowed zoom range and inside the edges.
    function settleZoom(base) {
      animate(() => {
        if (zoom.s <= 1.02) return resetZoom();
        zoom.s = Math.min(maxZoom(base), zoom.s);
        clampPan(base);
        applyZoom();
      });
    }
    function swallowClick() {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 0);
    }

    viewer.addEventListener('close', () => {
      pointers.clear();
      gesture = lastTap = null;
      resetDrag();
      resetZoom();
    });

    function startSingle(event) {
      const start = { id: event.pointerId, x: event.clientX, y: event.clientY, t: event.timeStamp, moved: false };
      gesture = zoom.s > 1
        ? { ...start, type: 'pan', x0: zoom.x, y0: zoom.y, base: baseRect() }
        : { ...start, type: 'swipe', dx: 0, dy: 0, axis: null };
    }
    function fingers() {
      const [a, b] = [...pointers.values()];
      return { d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    }

    viewer.addEventListener('pointerdown', event => {
      lastPointerType = event.pointerType;
      if (closing || event.target.closest('button')) return;
      // The mouse drags only a zoomed photo; browsing is on the buttons and arrow keys.
      if (event.pointerType === 'mouse' && (event.button !== 0 || zoom.s === 1)) return;
      if (event.pointerType === 'mouse') event.preventDefault();
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      image.style.transition = 'none';
      if (pointers.size === 2) {
        if (gesture && gesture.type === 'swipe') setDrag(0, 0);
        gesture = { type: 'pinch', from: fingers(), s0: zoom.s, x0: zoom.x, y0: zoom.y, base: baseRect() };
      } else if (pointers.size === 1) startSingle(event);
    });

    addEventListener('pointermove', event => {
      const point = pointers.get(event.pointerId);
      if (!point || !gesture) return;
      point.x = event.clientX;
      point.y = event.clientY;
      if (gesture.type === 'pinch') {
        if (pointers.size < 2) return;
        const { from, base } = gesture;
        const now = fingers();
        const s = clamp(gesture.s0 * now.d / from.d, 0.6, maxZoom(base) * 1.25);
        zoom.x = now.x - base.cx - (from.x - base.cx - gesture.x0) * s / gesture.s0;
        zoom.y = now.y - base.cy - (from.y - base.cy - gesture.y0) * s / gesture.s0;
        zoom.s = s;
        applyZoom();
        return;
      }
      if (event.pointerId !== gesture.id) return;
      const dx = event.clientX - gesture.x;
      const dy = event.clientY - gesture.y;
      if (Math.hypot(dx, dy) > 8) gesture.moved = true;
      if (gesture.type === 'pan') {
        zoom.x = gesture.x0 + dx;
        zoom.y = gesture.y0 + dy;
        clampPan(gesture.base);
        applyZoom();
        return;
      }
      gesture.dx = dx;
      gesture.dy = dy;
      if (!gesture.axis && gesture.moved) gesture.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (gesture.axis === 'x') setDrag(dx, 0);
      if (gesture.axis === 'y') setDrag(0, dy, Math.max(0.3, 1 - Math.abs(dy) / 400));
    });

    function tap(event) {
      if (event.pointerType === 'mouse') return;
      const isDouble = lastTap && event.timeStamp - lastTap.t < 300 &&
        Math.hypot(event.clientX - lastTap.x, event.clientY - lastTap.y) < 30;
      if (isDouble) {
        lastTap = null;
        swallowClick();
        toggleZoom(event.clientX, event.clientY);
      } else {
        lastTap = { t: event.timeStamp, x: event.clientX, y: event.clientY };
      }
    }

    function endSwipe(event, { axis, dx, dy, t: t0 }) {
      const distance = axis === 'x' ? dx : dy;
      const speed = Math.abs(distance) / Math.max(1, event.timeStamp - t0);
      const passed = event.type === 'pointerup' && (Math.abs(distance) > 60 || (speed > 0.5 && Math.abs(distance) > 20));
      if (!passed) return animate(() => setDrag(0, 0));
      if (axis === 'y') return close();
      // The next photo comes in from the side the finger moved away from.
      const step = dx < 0 ? 1 : -1;
      animate(() => { setDrag(-step * innerWidth, 0); image.style.opacity = '0'; }, () => {
        if (closing || !viewer.open) return;
        image.style.transition = 'none';
        show(current + step);
        setDrag(step * 60, 0);
        image.offsetWidth;   // apply the start position before animating in
        animate(() => { setDrag(0, 0); image.style.opacity = ''; });
      });
    }

    function endPointer(event) {
      if (!pointers.delete(event.pointerId) || !gesture) return;
      const g = gesture;
      if (g.type === 'pinch') {
        swallowClick();
        lastTap = null;
        settleZoom(g.base);
        // One finger still down: it goes on moving the zoomed photo.
        const [rest] = [...pointers.entries()];
        gesture = rest && zoom.s > 1.02
          ? { type: 'pan', id: rest[0], x: rest[1].x, y: rest[1].y, moved: true, x0: zoom.x, y0: zoom.y, base: g.base }
          : null;
        return;
      }
      if (event.pointerId !== g.id) return;
      gesture = null;
      if (!g.moved) {
        if (g.type === 'swipe') resetDrag();
        return tap(event);
      }
      swallowClick();
      lastTap = null;
      if (g.type === 'swipe' && g.axis) endSwipe(event, g);
    }
    addEventListener('pointerup', endPointer);
    addEventListener('pointercancel', endPointer);

    // Mouse: a click zooms in at the cursor and the next click back out; the wheel zooms smoothly.
    image.addEventListener('click', event => {
      if ((event.pointerType || lastPointerType) === 'mouse') toggleZoom(event.clientX, event.clientY);
    });
    viewer.addEventListener('wheel', event => {
      event.preventDefault();
      if (closing) return;
      image.style.transition = 'none';
      zoomAt(zoom.s * Math.exp(-event.deltaY * 0.002), event.clientX, event.clientY);
    }, { passive: false });

    // A swipe, pinch or drag must not count as a tap on the ground around the photo.
    viewer.addEventListener('click', event => {
      if (suppressClick) event.stopImmediatePropagation();
    }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
