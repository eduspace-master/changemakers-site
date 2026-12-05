/* /open final · page behaviour. Plain script, no libraries.
   The consult form's submit, its chips, the Google Form post and the Lead event stay in the page's
   existing footer code (it binds by id: kfm, kname, kphone, kmode, kday, kslot, kst, kprog, kmsg, kok,
   kerr, ksend, kdone, ksum, kform). This file adds the entrance motion, the seven-week tabs, the program cards,
   the short first form step and the phone bar. */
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
    mark([$('.w-tl7')], 'rv--s');
    mark([$('.w-wks')], '');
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

  /* seven weeks: the wave draws in and the stops pop up; scrolling moves through the weeks
     (a tap on a stop, the arrows or a swipe also work) */
  var weeksStuck = function () { return false; };
  var wk = $('#op-weeks');
  if (wk) {
    var nodes = $$('.w-node', wk), panels = $$('.w-wk', wk), pos = $('.w-wks__pos b', wk), cur = 0, drapeIv = 0;
    nodes.forEach(function (n, i) { n.style.setProperty('--i', i); });
    if (io2) {
      wk.classList.add('is-wait-wave');
      var wio = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { wk.classList.remove('is-wait-wave'); wio.disconnect(); }
      }, { threshold: 0.25 });
      wio.observe($('.w-tl7', wk) || wk);
    }
    var drape = function (on) {
      clearInterval(drapeIv);
      var c = $('.w-drape__c', wk), t = $$('.w-tone span', wk);
      if (!c) return;
      var cols = [['#E8A87C', 0], ['#C9533F', 0], ['#7BA7D9', 1], ['#E8B4C8', 1]], k = 0;
      var set = function () { c.style.backgroundColor = cols[k][0]; t.forEach(function (x, j) { x.classList.toggle('on', j === cols[k][1]); }); };
      k = 0; set();
      if (on && !reduce) drapeIv = setInterval(function () { k = (k + 1) % cols.length; set(); }, 1300);
    };
    var show = function (i, focus) {
      i = (i + panels.length) % panels.length;
      var dir = i >= cur ? 'in-next' : 'in-prev';
      nodes.forEach(function (n, j) {
        var on = j === i;
        n.setAttribute('aria-selected', String(on)); n.tabIndex = on ? 0 : -1;
        n.classList.toggle('done', j < i);
      });
      panels.forEach(function (p, j) {
        p.hidden = j !== i; p.classList.remove('in-next', 'in-prev');
        if (j === i && !reduce && i !== cur) { void p.offsetWidth; p.classList.add(dir); }
      });
      cur = i;
      if (pos) pos.textContent = i + 1;
      var p = panels[i];
      $$('.w-count', p).forEach(function (c) { countUp(c, true); });
      if (i === 5) timer($('.w-timer', p)); else clearInterval(tmr);
      drape(i === 4);
      if (focus) nodes[i].focus();
    };
    /* scroll mode: the stage holds on screen and each stretch of scrolling moves to the next week.
       Only when the whole stage fits the screen; otherwise it stays as tap-and-swipe tabs. */
    var pin = $('.w-pin', wk), stage = $('.w-stage', wk), pinned = false, stepPx = 0, topOff = 0;
    var navH = function () { var h = $('#cmx .site-header'); return h ? h.getBoundingClientRect().height : 72; };
    var onScroll = function () {
      if (!pinned) return;
      var y = topOff - pin.getBoundingClientRect().top;
      var k = Math.max(0, Math.min(panels.length - 1, Math.floor(y / stepPx)));
      wk.style.setProperty('--wp', Math.max(0, Math.min(1, y / (stepPx * (panels.length - 1)))).toFixed(3));
      if (k !== cur) show(k);
    };
    var layout = function () {
      if (!pin || !stage) return;
      wk.classList.remove('is-pin'); pin.style.height = ''; stage.style.top = ''; pinned = false;
      if (reduce) return;
      wk.classList.add('is-pin');
      var sh = stage.offsetHeight, nh = Math.round(navH());
      if (sh + nh + 16 > innerHeight) { wk.classList.remove('is-pin'); return; }
      pinned = true;
      topOff = nh + Math.max(8, Math.round((innerHeight - nh - sh) / 2));
      stage.style.top = topOff + 'px';
      stepPx = Math.max(240, Math.round(innerHeight * 0.45));
      pin.style.height = (sh + stepPx * (panels.length - 1) + Math.round(stepPx * 0.7)) + 'px';
      onScroll();
    };
    weeksStuck = function () {
      if (!pinned) return false;
      var r = pin.getBoundingClientRect();
      return r.top <= topOff + 1 && r.bottom >= stage.offsetHeight + topOff - 1;
    };
    var go = function (i, focus) {
      i = Math.max(0, Math.min(panels.length - 1, i));
      if (pinned) {
        var top = pin.getBoundingClientRect().top + scrollY - topOff + i * stepPx + 4;
        scrollTo({ top: top, behavior: 'smooth' });
        if (focus) nodes[i].focus({ preventScroll: true });
      } else show(i, focus);
    };
    var tk2 = 0;
    addEventListener('scroll', function () { if (!tk2) tk2 = requestAnimationFrame(function () { tk2 = 0; onScroll(); }); }, { passive: true });
    var rz = 0;
    addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(layout, 150); });
    if (document.readyState === 'complete') layout(); else addEventListener('load', layout);
    layout();

    nodes.forEach(function (n, i) {
      n.addEventListener('click', function () { go(i); });
      n.addEventListener('keydown', function (e) {
        var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!k) return;
        e.preventDefault(); go(cur + k, true);
      });
    });
    $$('.w-arr', wk).forEach(function (b) { b.addEventListener('click', function () { show(cur + (+b.dataset.step)); }); });
    var box = $('.w-wks', wk), x0 = null, y0 = 0;
    if (box) {
      box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
      box.addEventListener('touchend', function (e) {
        if (x0 === null) return;
        var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(cur + (dx < 0 ? 1 : -1));
      }, { passive: true });
    }
    nodes.forEach(function (n, j) { n.tabIndex = j === 0 ? 0 : -1; });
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

  /* two programs: tap a card to open what it is, when it starts, online or offline, and the fee */
  var openCard = function (h, open, scroll) {
    var b = document.getElementById(h.getAttribute('aria-controls')); if (!b) return;
    h.setAttribute('aria-expanded', String(open)); b.hidden = !open;
    if (open && !reduce) { b.classList.remove('in'); void b.offsetWidth; b.classList.add('in'); }
    if (open && scroll) {
      var top = h.getBoundingClientRect().top;
      if (top < 64 || top > innerHeight * .6) scrollTo({ top: scrollY + top - 76, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  $$('.w-pc__h').forEach(function (h) {
    h.addEventListener('click', function () { openCard(h, h.getAttribute('aria-expanded') !== 'true', true); });
  });
  if (/[?&]p=prime/.test(location.search) || location.hash === '#prime') { var ph = $('.w-pc--prime .w-pc__h'); ph && openCard(ph, true); }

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
    '커리어서프클럽 대학생반 (월)': '대학생반 (월)', '커리어서프클럽 새내기 신입반 (화)': '신입반 (화)',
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

  /* phone bar: away while the hero's own button, the form, or the held seven-week stage is on screen */
  var bar = $('.op-bar'), heroCta = document.getElementById('op-hero-cta'), consult = document.getElementById('op-consult');
  if (bar) {
    var vis = function (el) { if (!el) return false; var r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
    var f = 0, sync = function () { f = 0; bar.classList.toggle('is-away', vis(heroCta) || vis(consult) || weeksStuck()); };
    addEventListener('scroll', function () { if (!f) f = requestAnimationFrame(sync); }, { passive: true });
    addEventListener('resize', sync);
    sync();
  }
})();
