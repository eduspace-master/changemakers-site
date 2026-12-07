// Text and markup edits for the live Imweb code (page widgets and the common code), DESIGN.md v3.
// transform(page, code) is pure: the preview runs it on saved pages, publishing runs it on each widget's code.
// Page addresses, forms, field ids, prices at checkout and the Kakao channel are not touched. /open is not run through this.
import { BLOCKS, PAGE, TERMS, ROTATE } from './copy.mjs';
const KK = '<a class="btn cmx-kk" href="https://pf.kakao.com/_ixlbVX/chat" target="_blank" rel="noopener" aria-label="카카오톡으로 묻기"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.5c-5 0-9 3.1-9 7 0 2.5 1.7 4.7 4.2 5.9l-.9 3.4c-.1.3.3.6.6.4l4-2.7c.4 0 .7.1 1.1.1 5 0 9-3.1 9-7s-4-7.1-9-7.1z"/></svg></a>';
const MARK = '<b class="op-mark">CHANGEMAKERS<span aria-hidden="true">®</span></b>';
const BAR = { 'cmx-home': '/hello?v=visit', changemakers: '/hello?v=visit', stories: '/hello?v=visit', people: '/hello?v=visit', records: '/hello?v=visit', apply: '/hello?v=visit', 'career-surf': '/open#op-consult', 'career-prime': '/hello?p=prime', hello: '#kform' };

const APPLY = `
  <section class="ks ksub">
    <p class="kcrumb"><a href="/cmx-home">홈</a> / 프로그램 신청</p>
    <h1 class="kh1">프로그램 신청</h1>
    <p class="klead">나에게 맞는 취업·이직 컨설팅을 선택하세요.</p>
  </section>

  <section class="ks ap" style="padding-top:0">
    <article class="ap-c" id="surf">
      <div class="ap-h"><div><small>7주 그룹 취업컨설팅</small><h2>커리어서프클럽</h2></div><span class="ap-tag">2027년 1월 11일 개강</span></div>
      <div class="ap-2">
        <div class="ap-o">
          <h3>오프라인 과정</h3>
          <div class="ap-pay">
            <div class="ap-main"><small>일시불 결제 혜택 <em>분납보다 20만원 할인</em></small><p class="ap-n">69<i>만원</i><s>129만원</s></p><p class="ap-sub">7주 전 과정 · VAT 포함</p></div>
            <div class="ap-split"><div>2개월 분납<span>총 89만원</span></div><b>월 44.5만원</b></div>
          </div>
          <ul class="ap-l"><li>7주 그룹 강의 및 워크숍</li><li>전문 이미지 컨설팅 · IMAGE DAY</li><li>AI 역량 강화</li><li>이력서 첨삭 및 1:1 최종 코칭</li><li>대학생반 1.11 월 · 신입 취업반 1.12 화 · 19:00–22:00</li></ul>
          <a class="kbt kp" href="/shop_view/?idx=221">프로그램 신청하기</a>
        </div>
        <div class="ap-o ap-on">
          <h3>온라인 과정</h3>
          <div><small>온라인 1기 특가</small><p class="ap-n">49<i>만원</i><s>69만원</s></p><p class="ap-sub">7주 전 과정 · VAT 포함</p></div>
          <ul class="ap-l"><li>7주 실시간 라이브</li><li>서면 피드백</li><li>다시보기</li><li>1.14 목 개강 · 20:00–21:30</li></ul>
          <a class="kbt kl" href="/shop_view/?idx=221">온라인 과정 신청하기</a>
        </div>
      </div>
    </article>

    <article class="ap-c" id="prime">
      <div class="ap-h"><div><small>6주 개인 취업·이직 컨설팅</small><h2>프라임클럽</h2></div><span class="ap-tag">전담 컨설턴트 · 상시 모집</span></div>
      <table class="ap-t"><thead><tr><th><span class="kgeo">과정</span></th><th scope="col">대면 1:1</th><th scope="col">온라인 1:1</th></tr></thead><tbody>
        <tr><th scope="row">신입 취업</th><td><label><input type="radio" name="ap-prime" value="185" aria-label="신입 취업 대면 180만원" checked>180만원</label></td><td><label><input type="radio" name="ap-prime" value="223" aria-label="신입 취업 온라인 119만원">119만원</label></td></tr>
        <tr><th scope="row">경력 이직</th><td><label><input type="radio" name="ap-prime" value="186" aria-label="경력 이직 대면 240만원">240만원</label></td><td><label><input type="radio" name="ap-prime" value="224" aria-label="경력 이직 온라인 149만원">149만원</label></td></tr>
      </tbody></table>
      <div class="ap-f"><ul class="ap-l"><li>6주 전담 컨설턴트 배정</li><li>개인별 기업 매칭 및 지원 전략</li><li>서류 첨삭 및 심층면접 준비</li><li>커리어서프클럽 참여</li></ul><a class="kbt kp" id="ap-go" href="/shop_view/?idx=185">신입 취업 · 대면 신청하기</a></div>
      <p class="ap-note">VAT 포함 · 세부 제공 범위는 과정별 안내 · <a href="/career-prime">프라임클럽 자세히 보기</a></p>
    </article>

    <article class="ap-c" id="addon">
      <div class="ap-h"><div><small>2주 실전면접 집중 과정</small><h2>심층면접준비반</h2></div></div>
      <div class="ap-add">
        <div class="ap-p"><div><small>수강료</small><p class="ap-n">49<i>만원</i><s>62만원</s></p></div><div><small>커리어서프클럽 수강생</small><p class="ap-n">39<i>만원</i></p></div></div>
        <ul class="ap-l"><li>기업별 면접 전략</li><li>심층질문 대응</li><li>논리적 구술 훈련</li><li>실무진 및 임원 모의면접</li></ul>
      </div>
      <a class="kbt kl" href="/shop_view/?idx=222">프로그램 자세히 보기</a>
    </article>

    <div class="kpinfo">
      <div><b>결제</b>카드, 카카오페이, 네이버페이, 계좌이체. 모든 가격은 VAT 포함입니다.</div>
      <div><b>환불</b>커리어서프클럽은 개강 전 취소 시 전액 환불됩니다.</div>
      <div><b>문의</b>카카오톡 채널이나 change@superlearn.ing 으로 편하게 물어보세요.</div>
    </div>
  </section>
</div>
<script>(function(){var g=document.getElementById('ap-go'),n={185:'신입 취업 · 대면',186:'경력 이직 · 대면',223:'신입 취업 · 온라인',224:'경력 이직 · 온라인'};if(!g)return;function s(){var r=document.querySelector('input[name="ap-prime"]:checked');if(r){g.href='/shop_view/?idx='+r.value;g.textContent=n[r.value]+' 신청하기'}}document.addEventListener('change',function(e){if(e.target.name==='ap-prime')s()});s()})()</script>

  `;

const COMMON = [
  // buttons: one name
  ['3기 크루 모집 신청', '무료 상담 신청'],
  ['"무료 상담 신청":"상담 신청"+', '"무료 상담 신청":"무료 상담 신청"+'],
  ['커리어 상담신청 ', '무료 상담 신청 '],
  // the blue band
  ['체인지메이커스 3기 · 1st Crew 모집 신청', '체인지메이커스 3기 · 1월 11일 개강'],
  ['1월 11일 개강 · 1:1 무료 컨설팅 함께 신청', '커리어서프클럽 · 프라임클럽 모집 중'],
  ['크루 모집 신청 →', '개강 안내 보기 →'],
  // cohort and class names
  ['체인지메이커스 3기 · 1st Crew 모집 중', '체인지메이커스 3기 모집 중'],
  ['커리어서프클럽 1st Crew(체인지메이커스 3기)', '커리어서프클럽(체인지메이커스 3기)'],
  ['커리어서프 1st Crew', '커리어서프클럽 3기'], ['커리어서프클럽 1st Crew', '커리어서프클럽 3기'],
  ['1st Crew', '3기'], ['1ST CREW', '3기'],
  ['오피스아워', '무료 상담'], ['Office Hour', '30분 무료 상담'], ['OFFICE HOUR', '30분 무료 상담'],
];
// base: the pinned address of this repository (…@<commit>/). Given when publishing: the widget then loads the shared files itself.
export function transform(page, code, base) {
  let t = code; const miss = [];
  // the /apply body is replaced as a whole, up to its closing section
  if (page === 'apply') {
    const a = t.indexOf('<section class="ks ksub">'), b = t.indexOf('<section class="ks kend">');
    if (a > 0 && b > a) t = t.slice(0, a).trimEnd() + APPLY + t.slice(b); else miss.push('apply body');
    t = t.replace('고민된다면,<br><span>먼저 만나서 이야기해요.</span>', '어떤 과정이 맞을지 고민된다면,<br><span>무료 상담을 신청하세요.</span>');
  }
  // page copy first, while the code still reads as it does live
  if (BLOCKS[page]) t = BLOCKS[page](t);
  for (const [a, b] of PAGE[page] || []) { if (!t.includes(a)) miss.push(a); t = t.replaceAll(a, b); }
  if (page === 'cmx-home') t = t.replace('<div class="mbar">', ROTATE + '\n<div class="mbar">');
  // header: wordmark, consult first, program sign-up second
  t = t.replace(/<img src=(\\?")[^"\\]*logo_white\.png\1 alt=\1체인지메이커스\1>/g, (m, q) => q === '"' ? MARK : MARK.replaceAll('"', '\\"'));
  t = t.replace(/<a class="nav-sub" href="\/hello[^"]*">[^<]*<span>↗<\/span><\/a><a class="nav-cta" href="\/apply">프로그램 신청<\/a>/g, '<a class="nav-sub" href="/apply">프로그램 신청</a><a class="nav-cta" href="/hello?v=visit">무료 상담 신청</a>');
  t = t.replace(/<a class=\\"nav-sub\\" href=\\"\/hello\\">[^<]*<span>↗<\/span><\/a><a class=\\"nav-cta\\" href=\\"\/apply\\">프로그램 신청<\/a>/g, '<a class=\\"nav-sub\\" href=\\"/apply\\">프로그램 신청</a><a class=\\"nav-cta\\" href=\\"/hello?v=visit\\">무료 상담 신청</a>');
  // people live on /changemakers now: one menu entry, and every link opens that person's story there
  t = t.replace(/\s*<a href=(\\?")\/people\1>함께하는 사람들<\/a>/g, '').replace(/href=(\\?")\/people#/g, 'href=$1/changemakers#').replace(/href=(\\?")\/people\1/g, 'href=$1/changemakers#makers$1');
  // the phone bar
  if (BAR[page]) t = t.replace(/<div class="mbar">[\s\S]*?<\/div>/, `<div class="mbar">${KK}<a class="btn primary" href="${BAR[page]}">${page === 'hello' ? '신청서 작성' : '무료 상담 신청'}</a></div>`);
  for (const [a, b] of COMMON) t = t.replaceAll(a, b);
  for (const [a, b] of TERMS) t = t.replaceAll(a, b);
  // every link to the consult form carries the same name
  t = t.replace(/(<a\b[^>]*href="\/(?:hello|open#op-consult)[^"]*"[^>]*>)(상담 신청하기 →|상담 신청하기|상담 신청)(<\/a>)/g, '$1무료 상담 신청$3');
  t = t.replace(/(과정) 상담 신청 →/g, '$1 무료 상담 신청 →');
  if (base) {
    const n = t.length, st = page === 'career-surf' || page === 'career-prime';
    t = t.replace(/(<link rel="stylesheet" href="[^"]*\/cmx\.css">)/, `$1\n<link rel="stylesheet" href="${base}site/site.css">${st ? `\n<link rel="stylesheet" href="${base}site/story.css">` : ''}`);
    if (t.length === n && BAR[page]) miss.push('stylesheet link');
    if (st) t += `\n<script src="${base}site/story.js"></script>`;
  }
  return { code: t, miss };
}
