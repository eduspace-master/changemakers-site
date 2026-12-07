/* /open final · page behaviour. Plain script, no libraries.
   The consult form's submit, its chips, the Google Form post and the Lead event stay in the page's
   existing footer code (it binds by id: kfm, kname, kphone, kmode, kday, kslot, kst, kprog, kmsg, kok,
   kerr, ksend, kdone, ksum, kform). This file adds the entrance motion, the seven-week tabs, the short first form step and the phone bar. */
(function () {
  var page = document.querySelector('.op');
  if (!page) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('op-js');
  document.body.classList.add('op-on');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  /* days to the first class (Korea time) */
  var dd = $('#op-dday');
  if (dd) {
    var days = Math.ceil((Date.UTC(2027, 0, 10, 15, 0, 0) - Date.now()) / 86400000);
    if (days > 0) { dd.textContent = 'D-' + days; dd.hidden = false; }
  }

  var bd = $('#op-bar-dday');
  if (bd && dd && !dd.hidden) { bd.textContent = dd.textContent; bd.hidden = false; }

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

  /* entrance motion: headings, cards and panels rise or slide in as they come on screen */
  var io2 = 'IntersectionObserver' in window && !reduce;
  if (io2) {
    var mark = function (els, kind, stagger) {
      els.forEach(function (el, i) {
        if (!el || el.closest('[data-enter]')) return;
        el.classList.add('rv'); if (kind) el.classList.add(kind);
        if (stagger) el.style.setProperty('--ri', i);
      });
    };
    $$('.w-sec > .wrap, .w-res__head').forEach(function (w) {
      mark($$(':scope > .w-eyebrow, :scope > .w-h2, :scope > .w-p, :scope > .w-res__t', w), '', true);
    });
    mark($$('.w-consult__grid > div > .w-eyebrow, .w-consult__grid > div > .w-h2, .w-consult__grid > div > .w-p'), '', true);
    mark($$('.w-mk'), '', true);
    mark([$('.w-tabs')], '');
    mark([$('.w-stage')], 'rv--s');
    mark([$('.w-wks__nav')], '');
    $$('.w-marq').forEach(function (m, i) { mark([m], i % 2 ? 'rv--l' : 'rv--r'); });
    mark([$('.w-track')], 'rv--r');
    $$('.w-pc').forEach(function (c, i) { mark([c], i % 2 ? 'rv--r' : 'rv--l'); });
    mark($$('.w-people, .w-faq details'), '', true);
    mark([$('.w-form')], 'rv--s');
    var rvio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('rv-in'); rvio.unobserve(e.target);
        /* once in, drop the delay so hover and other motion are not slowed */
        setTimeout(function () { e.target.style.removeProperty('--ri'); }, 1400);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    $$('.rv').forEach(function (el) { rvio.observe(el); });
  }

  /* things that play once when they come on screen; figures inside count up */
  var plays = $$('[data-play]');
  var playIn = function (el) { $$('.w-count', el).forEach(function (c) { if (!c.closest('[hidden]')) countUp(c); }); };
  if (plays.length && io2) {
    plays.forEach(function (el) { el.classList.add('is-wait'); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target; io.unobserve(el);
        requestAnimationFrame(function () { el.classList.add('is-play'); requestAnimationFrame(function () { el.classList.remove('is-wait'); }); });
        playIn(el);
      });
    }, { threshold: 0.3 });
    plays.forEach(function (el) { io.observe(el); });
  } else plays.forEach(playIn);

  /* seven weeks, told like a phone story: it plays by itself while on screen, a tap on the right goes on, on the
     left goes back, holding a finger down waits, a week button jumps. The page's own scrolling is never touched. */
  var wk = $('#op-weeks');
  if (wk) {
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
  }

  /* results band: pause button */
  var res = $('.w-res'), pb = $('.w-res__pause');
  if (res && pb) {
    if (reduce) { res.classList.add('is-paused'); pb.hidden = true; }
    pb.addEventListener('click', function () {
      var on = res.classList.toggle('is-paused');
      pb.setAttribute('aria-pressed', String(on)); pb.textContent = on ? '재생' : '멈추기';
    });
  }

  /* interviews: the poster turns into the player where it stands; dots follow the swipe */
  $$('.w-play').forEach(function (b) {
    b.addEventListener('click', function () {
      var m = b.parentNode, id = b.getAttribute('data-yt');
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0&modestbranding=1';
      f.title = b.getAttribute('aria-label') || '수료생 인터뷰';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.setAttribute('allowfullscreen', '');
      m.appendChild(f); b.remove();
    });
  });
  var track = $('.w-track'), dots = $$('.w-dots i');
  if (track && dots.length) {
    var tk = 0;
    track.addEventListener('scroll', function () {
      cancelAnimationFrame(tk);
      tk = requestAnimationFrame(function () {
        var it = $('.w-vid', track), w = it ? it.offsetWidth + 14 : 1;
        var k = Math.max(0, Math.min(dots.length - 1, Math.round(track.scrollLeft / w)));
        dots.forEach(function (d, j) { d.classList.toggle('on', j === k); });
      });
    }, { passive: true });
  }

  /* consult form, step 1: name, phone and course first; the rest opens after */
  var chipName = {
    '커리어서프클럽 대학생반 (월)': '대학생반 (월)', '커리어서프클럽 새내기 신입반 (화)': '신입 취업반 (화)',
    '커리어서프클럽 온라인반 (목)': '온라인반 (목)', '프라임클럽 1:1 신입 취업': '프라임클럽 신입',
    '프라임클럽 1:1 경력 이직': '프라임클럽 이직', '아직 모르겠어요, 상담에서 정할게요': '아직 모르겠어요'
  };
  var relabel = function () { $$('#kprog button').forEach(function (b) { var n = chipName[b.dataset.v]; if (n && b.textContent !== n) b.textContent = n; }); };
  relabel(); document.addEventListener('DOMContentLoaded', relabel);
  var step1 = $('.op-step1'), step2 = $('.op-step2'), next = $('.op-next');
  var ferr = function (id, msg) { var e = $('#' + id + '-err'); if (!e) return; e.textContent = msg || ''; e.classList.toggle('on', !!msg); };
  if (next && step2) {
    next.addEventListener('click', function () {
      var name = $('#kname'), phone = $('#kphone'), ok = true, first = null;
      ferr('kname'); ferr('kphone'); ferr('kprog');
      if (!name.value.trim()) { ferr('kname', '이름을 적어 주세요.'); name.classList.add('kbad'); ok = false; first = first || name; }
      if (!/^01[016789][0-9]{7,8}$/.test(phone.value.replace(/[^0-9]/g, ''))) { ferr('kphone', '연락처를 다시 확인해 주세요. 010으로 시작하는 번호입니다.'); phone.classList.add('kbad'); ok = false; first = first || phone; }
      if (!$$('#kprog button[aria-pressed="true"]').length) { ferr('kprog', '관심 과정을 하나 이상 골라 주세요.'); ok = false; first = first || $('#kprog button'); }
      if (!ok) { first && first.focus(); return; }
      step2.classList.add('on'); step1.classList.add('done');
      var b = $('#kmode button'); b && b.focus({ preventScroll: true });
      step2.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
    var kp = $('#kprog'); kp && kp.addEventListener('click', function () { ferr('kprog'); });
  }

  /* phone bar: away while the hero's own button or the form is on screen */
  var bar = $('.op-bar'), heroCta = document.getElementById('op-hero-cta'), consult = document.getElementById('op-consult');
  if (bar) {
    var vis = function (el) { if (!el) return false; var r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
    var f = 0, sync = function () { f = 0; bar.classList.toggle('is-away', vis(heroCta) || vis(consult)); };
    addEventListener('scroll', function () { if (!f) f = requestAnimationFrame(sync); }, { passive: true });
    addEventListener('resize', sync);
    sync();
  }
})();
