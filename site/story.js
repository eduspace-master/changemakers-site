/* made by build-story.mjs from open/open.js: change it there */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('op-js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  /* count a figure up (decimals when data-dec), and run a recording timer */
  var countUp = function (el, again) {
    if (!el || (el.dataset.done && !again)) return; el.dataset.done = '1';
    var to = parseFloat(el.dataset.to), dec = +el.dataset.dec || 0, t0 = null;
    var fmt = function (v) { return v.toFixed(dec); };
    if (reduce) { el.textContent = fmt(to); return; }
    var step = function (t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1100); el.textContent = fmt(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    el.textContent = fmt(0); requestAnimationFrame(step);
  };
  var tmr = 0;
  var timer = function (el) {
    if (!el) return; clearInterval(tmr);
    if (reduce) { el.textContent = '00:42'; return; }
    var s = 0; el.textContent = '00:00';
    tmr = setInterval(function () { s++; el.textContent = '00:' + (s < 10 ? '0' : '') + s; if (s >= 42) clearInterval(tmr); }, 70);
  };


  $$('.stw').forEach(function (wk) {
  
    var st = $('.w-st', wk), stage = $('.w-stage', wk), cards = $$('.w-wk', wk), tabs = $$('.w-tab', wk), pp = $('.w-ctl__p', wk);
    var cur = 0, seen = false, off = reduce, drapeIv = 0, prevT = 0;
    var drape = function (on) {
      clearInterval(drapeIv);
      var c = $('.w-drape__c', wk), t = $$('.w-tone span', wk), k = 0;
      if (!c) return;
      var cols = [['#E8A87C', 0], ['#C9533F', 0], ['#7BA7D9', 1], ['#E8B4C8', 1]];
      var set = function () { c.style.backgroundColor = cols[k][0]; t.forEach(function (x, n) { x.classList.toggle('on', n === cols[k][1]); }); };
      set();
      if (on && !reduce) drapeIv = setInterval(function () { k = (k + 1) % cols.length; set(); }, 1100);
    };
    var auto = function () { st.classList.toggle('is-auto', seen && !off); st.classList.toggle('is-off', off); pp.setAttribute('aria-label', off ? '자동 넘김 시작' : '자동 넘김 멈추기'); };
    var show = function (i, dir) {
      i = (i + cards.length) % cards.length;
      var was = cur; cur = i;
      tabs.forEach(function (t, n) { if (n === i) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); t.classList.toggle('done', n < i); });
      cards.forEach(function (c, n) { c.classList.remove('go', 'back', 'prev', 'on'); c.classList.toggle('cur', n === i); c.setAttribute('aria-hidden', String(n !== i)); });
      stage.classList.toggle('on-ice', cards[i].classList.contains('w-wk--ice'));
      if (was !== i && !reduce) {
        var o = cards[was]; o.classList.add('prev'); clearTimeout(prevT); prevT = setTimeout(function () { o.classList.remove('prev'); }, 800);
        void cards[i].offsetWidth; cards[i].classList.add(dir < 0 ? 'back' : 'go');
      }
      if (seen) play();
    };
    var play = function () {
      var c = cards[cur]; void c.offsetWidth; c.classList.add('on');
      $$('.w-count', c).forEach(function (n) { countUp(n, true); });
      if ($('.w-timer', c)) timer($('.w-timer', c)); else clearInterval(tmr);
      drape(!!$('.w-drape', c));
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { if (i !== cur) show(i, i - cur); });
      $('i', t).addEventListener('animationend', function () { if (i === cur && !off) show(cur + 1, 1); });
    });
    $$('.w-ctl [data-step]', wk).forEach(function (b) { b.addEventListener('click', function () { show(cur + (+b.dataset.step), +b.dataset.step); }); });
    pp.addEventListener('click', function () { off = !off; auto(); });
    /* tap, swipe or hold on the scene itself */
    var row = $('.w-wks', wk), x0 = 0, y0 = 0, t0 = 0, down = false;
    var hold = function (v) { st.classList.toggle('is-hold', v); };
    row.addEventListener('pointerdown', function (e) { if (e.button) return; down = true; x0 = e.clientX; y0 = e.clientY; t0 = Date.now(); hold(true); });
    addEventListener('pointercancel', function () { down = false; hold(false); });
    addEventListener('pointerup', function (e) {
      if (!down) return; down = false; hold(false);
      var dx = e.clientX - x0, dy = e.clientY - y0, r = row.getBoundingClientRect();
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) return show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && Date.now() - t0 < 450) { var back = x0 - r.left < r.width * 0.3; show(cur + (back ? -1 : 1), back ? -1 : 1); }
    });
    show(0, 1); auto();
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        var on = es[0].isIntersecting;
        if (on && !seen) { seen = true; play(); auto(); }
        hold(!on);
      }, { threshold: 0.45 }).observe(stage);
    } else { seen = true; play(); auto(); }
  });
})();
