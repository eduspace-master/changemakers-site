// New copy for every page (브랜드는 따뜻하게, 마케팅은 날카롭게, 프로그램은 구체적으로, 가격과 신청은 명확하게).
// Pairs are [what the live widget says now, what it says next]. Quotes from real people are left as they are.
import { MAIN, ADVISORS } from './people.mjs';
import { SEVEN, SIX } from './stories.mjs';
const FEE_OFF = '오프라인 <b>69만원</b>일시불 또는 월 44.5만원 × 2개월', FEE_ON = '온라인 <b>49만원</b>온라인 1기 특가';
export const WEEKS = ['커리어 스토리', '목표 기업 30곳', '강점 진단', '첨삭 및 실전 지원', '이미지 컨설팅', 'AI 역량 강화', '최종 코칭'];

const between = (t, a, b, f) => { const i = t.indexOf(a), j = t.indexOf(b, i + a.length); if (i < 0 || j < 0) throw new Error('block not found: ' + a); return t.slice(0, i) + f(t.slice(i, j)) + t.slice(j); };

export const BLOCKS = {
  'cmx-home': t => {
    // statistics now answer the question beside them: documents go with the hiring news, AI with the AI survey
    const a = t.indexOf('<div class="kpn" data-p="1">'), b = t.indexOf('<div class="kpn" data-p="2">'), open = '<div class="kpn" data-p="1">'.length;
    const endB = t.indexOf('</p>', t.indexOf('class="ksrc"', b)) + 4; const endA = t.indexOf('</p>', t.indexOf('class="ksrc"', a)) + 4;
    const A = t.slice(a + open, endA), B = t.slice(b + open, endB);
    t = t.slice(0, a + open) + B + t.slice(endA, b + open) + A + t.slice(endB);
    // four reasons instead of three: Target 30 joins as the second tab
    t = between(t, '<div class="kdf-tabs"', '<div class="kdf-v">', () => `<div class="kdf-tabs" role="tablist" aria-label="체인지메이커스의 차별점">
        <button role="tab" aria-selected="true" aria-controls="kdf1" id="kdft1"><small>PERSONAL STORY</small><b>자소서에 쓸 경험이 없다고요?</b><span>평범한 경험도 경쟁력이 됩니다</span></button>
        <button role="tab" aria-selected="false" aria-controls="kdf4" id="kdft4" tabindex="-1"><small>TARGET 30</small><b>어디에 지원할지부터 제대로.</b><span>나에게 맞는 목표 기업 30곳</span></button>
        <button role="tab" aria-selected="false" aria-controls="kdf2" id="kdft2" tabindex="-1"><small>AI COMPETENCY</small><b>기업이 찾는 AI 역량, 지금부터 준비하세요.</b><span>AI 역량진단 테스트 후 수업</span></button>
        <button role="tab" aria-selected="false" aria-controls="kdf3" id="kdft3" tabindex="-1"><small>IMAGE DAY</small><b>첫인상도 전략이 필요합니다.</b><span>전문 이미지 컨설턴트의 개인별 진단</span></button>
      </div>
      `);
    return t.replace('<div class="kdf-p" id="kdf2"', `<div class="kdf-p" id="kdf4" role="tabpanel" aria-labelledby="kdft4" hidden>
          <h3>산업과 직무를 분석하고,<br>나에게 맞는 목표 기업 30곳을 선정합니다.</h3>
          <div class="kwin"><div class="kwt"><i></i><i></i><i></i><b>Target 30</b><em>예시</em></div><div class="kwb kboard">
            <div><b>상향 지원 <span>5</span></b><div class="kc">A사 브랜드마케팅<u>분석 중</u></div><div class="kc">B사 마케팅<u>관심</u></div></div>
            <div><b>적정 지원 <span>15</span></b><div class="kc">C사 영업기획<u>지원 완료</u></div><div class="kc">D사 MD<u>서류 통과</u></div></div>
            <div><b>안정 지원 <span>10</span></b><div class="kc">F사 영업관리<u>면접</u></div><div class="kc">G사 마케팅<u>지원 완료</u></div></div>
          </div></div>
          <p class="knote">가상 데이터로 만든 예시입니다.</p>
        </div>
        <div class="kdf-p" id="kdf2"`);
  },
  'career-surf': t => {
    t = between(t, '<ol class="kwv"', '<p class="kwd"', () => SEVEN + '\n    ');
    { const i = t.indexOf('<section class="ks" id="why">'), j = t.indexOf('</section>', i) + 10; t = t.slice(0, i) + t.slice(j); }
    const need = [['졸업은 다가오는데 어떤 일을 해야 할지 모르겠어요.', '직무 탐색 및 목표 기업 선정'], ['자기소개서를 어떻게 시작해야 할지 모르겠어요.', '경험 분석과 전문가 첨삭'], ['혼자 준비하다 보니 자꾸 미루게 돼요.', '매주 그룹 워크숍 및 지원 관리'], ['요즘 기업들이 어떤 역량을 원하는지 모르겠어요.', 'AI 역량 강화 및 실전 채용 준비']];
    return t.replace('<section class="ks" id="story">', `<section class="ks" id="need">
    <div class="khead" data-rv><div><div class="keb">이런 고민이 있다면</div><h2 class="kh2">취업 준비,<br><span>어디서 막혀 있나요?</span></h2></div></div>
    <ul class="knd" data-stg>${need.map(([q, a]) => `<li><p>${q}</p><b>${a}</b></li>`).join('')}</ul>
  </section>

  <section class="ks" id="story">`);
  },
  'career-prime': t => {
    { const i = t.indexOf('<div class="kwk kwk6"'), j = t.indexOf('</section>', i); t = t.slice(0, i) + SIX + '\n  ' + t.slice(j); }
    // who it is for comes first, what they get replaces the four look-alike words
    const i = t.indexOf('<section class="ks" id="plus">'), j = t.indexOf('</section>', i) + 10; t = t.slice(0, i) + t.slice(j);
    const who = ['여러 기업에 지원했지만 원하는 결과가 나오지 않는 분', '나의 경험과 경력을 어떻게 평가받을지 고민되는 분', '목표 기업에 맞춘 집중적인 취업·이직 전략이 필요한 분', '서류부터 심층면접까지 개인별 피드백을 받고 싶은 분'];
    t = t.replace('<section class="ks" id="track">', `<section class="ks" id="plus">
    <div class="khead" data-rv><div><div class="keb">이런 분께 추천합니다</div><h2 class="kh2">혼자 준비하기에는<br><span>중요한 커리어의 결정이라면.</span></h2></div></div>
    <ul class="knd knd--p" data-stg>${who.map(w => `<li><p>${w}</p></li>`).join('')}</ul>
  </section>

  <section class="ks" id="track">`);
    return between(t, '<div class="k3"', '</section>', () => `<div class="k3 k4" data-stg>
      <div><small>01 · 전담 컨설턴트</small><h3>나를 담당하는<br>전담 컨설턴트</h3><p>6주 동안 매주 1:1 점검</p></div>
      <div><small>02 · 전문가 팀</small><h3>한 명이 아닌<br>전문가 팀의 검토</h3><p>매주 지원 전략 공동 검토</p></div>
      <div><small>03 · 현직 전문가</small><h3>지원 직무에 맞는<br>현직 전문가</h3><p>현직자의 서류·면접 검토</p></div>
      <div><small>04 · 멘토링</small><h3>취업 이후에도<br>이어지는 멘토링</h3><p>입사 후 적응까지 지원</p></div>
    </div>
  `);
  },
};

// /changemakers: hero, the two main people large, the advisors and field experts under them, then mission and manifesto as they were.
// Nothing leaves the page: "더 읽어보기" opens each story in place. The three-step process section is dropped.
BLOCKS.changemakers = t => {
  const sec = id => { const i = t.indexOf(`<section class="ks" id="${id}">`), j = t.indexOf('</section>', i) + 10; const s = t.slice(i, j); t = t.slice(0, i) + t.slice(j); return s; };
  sec('philosophy'); const mani = sec('manifesto'), miss = sec('mission'), makers = sec('makers');
  const kex = makers.match(/<div class="kex"[\s\S]*?<\/div>\s*<\/div>/)[0];
  const short = miss.replace(/<\/h3><p>([\s\S]*?)<\/p>/g, '</h3><details class="rd"><summary><span class="c">더 읽어보기</span><span class="o">접기</span></summary><div class="rd-b"><p>$1</p></div></details>');
  const add = `<section class="ks" id="makers">
    <div class="khead" data-rv><div><div class="keb">컨설턴트 · 코치</div><h2 class="kh2">매주, 당신과<br><span>함께하는 두 사람.</span></h2></div></div>
    <div class="mns">${MAIN}
    </div>
  </section>

  <section class="ks" id="experts">
    <div class="khead" data-rv><div><div class="keb">함께하는 전문가</div><h2 class="kh2">당신의 취업 준비에<br><span>진심인 사람들.</span></h2></div></div>
    <div class="avs" data-stg>${ADVISORS}
    </div>
    <p class="pp-l">지원 직무에 맞는 현직 전문가</p>
    ${kex}
  </section>

  ${short}

  ${mani}
</div>
<script>(function(){function o(){var d=location.hash.length>1&&document.getElementById(location.hash.slice(1)),r=d&&d.matches('.mn,.av')&&d.querySelector('.rd');if(r){r.open=true;setTimeout(function(){scrollTo(0,d.getBoundingClientRect().top+scrollY-150)},350)}}o();addEventListener('hashchange',o)})()</script>

  <section class="ks kend">`;
  const i = t.indexOf('<section class="ks kend">'), k = t.lastIndexOf('</div>', i);
  return t.slice(0, k) + add + t.slice(i + '<section class="ks kend">'.length);
};
// /people keeps its address and sends people on to the same person on /changemakers
BLOCKS.people = t => `<script>if(location.pathname.replace(/\\/+$/,'')==='/people')location.replace('/changemakers'+(location.hash||'#makers'))</script>` + t;

export const PAGE = {
  'cmx-home': [
    ['아직도 자소서, 이력서만 붙들고 있나요?', 'CHANGEMAKERS.'],
    ['<span class="kline"><span>지금 시장이 원하는</span></span><span class="kline"><span>취업 준비,</span></span><span class="kline"><span class="kgt">전문가와 함께.</span></span>', '<span class="krot" id="krot"><span class="kgt on">당신을 가장<br>잘 아는</span><span class="kgt" aria-hidden="true">당신의 가능성을<br>알아보는</span><span class="kgt" aria-hidden="true">당신의 커리어를<br>함께 설계하는</span></span><span class="kline"><span>전문가와 함께.</span></span>'],
    ['직무 선택부터 서류, AI 역량, 면접까지.<br>지금의 채용 기준에 맞춰 나에게 필요한 준비를 함께합니다.', '직무 선택부터 기업 지원, AI 역량, 면접까지.<br>취업과 이직을 위한 전문 커리어 컨설팅.'],
    ['프로그램 알아보기', '프로그램 보기'], ['함께 준비하는 체인지메이커스 참여자들', '함께 준비하는 체인지메이커스 수강생들'],
    ['Market &amp; Solution', '취업 준비의 고민'],
    ['채용은 달라졌습니다.<br><span>준비도 달라져야 합니다.</span>', '열심히 준비하고 있는데,<br><span>왜 취업은 여전히 어려울까요?</span>'],
    ['<strong>방향 없이 길어지는 준비</strong><em>졸업 후 1년 넘게 취업하지 못한 청년이 늘고 있어요.</em>', '<strong>어떤 직무에 지원해야 할지 모르겠어요.</strong><em>직무 선택과 기업 분석부터</em>'],
    ['<strong>AI를 어떻게 쓰는지 봐요</strong><em>AI를 어떻게 쓰는지가 평가에 들어오고 있어요.</em>', '<strong>스펙은 쌓았는데 서류에서 계속 떨어져요.</strong><em>경험 분석과 지원 전략</em>'],
    ['<strong>글보다 생각과 말을 봐요</strong><em>자기소개서 대신 경험과 사고력을 묻습니다.</em>', '<strong>AI 시대에는 어떤 역량을 준비해야 할까요?</strong><em>AI 활용 능력과 사고력 강화</em>'],
    ['2009년 이후 가장 높은 수준이에요.', '2009년 이후 가장 높은 수준입니다.'], ['기업 63%가 이미 보거나 참고하고 있어요.', '기업 63%가 이미 평가하거나 참고합니다.'],
    ['기업은 글로 쓴 나보다<br>생각하고 말하는 나를 봅니다.', '자기소개서만으로<br>평가하지 않는 기업이 늘고 있습니다.'],
    ['SK하이닉스, 자기소개서 대신 AI로 문제를 풀어 본 경험을 묻다', 'SK하이닉스, 자기소개서 대신 AI 활용 역량 평가'],
    ['<small>How we help</small>', '<small>체인지메이커스의 해결책</small>'],
    ['목표 직무와 지원 방향부터 정하고, 같은 시간에 더 정확하게 준비합니다.', '직무 탐색과 기업 분석으로 지원 방향부터 정합니다.'],
    ['AI 역량면접을 실전처럼 연습하고 모의면접을 녹화합니다.', 'AI 역량진단 테스트를 먼저 하고, 수업으로 이어집니다.'],
    ['지원 직무에 맞는 AI 활용 경험을 만들고, AI 역량면접까지 준비합니다.', 'AI 역량진단 테스트를 먼저 하고, 수업으로 준비합니다.'],
    ['생각을 정리해 말하는 법, 태도와 이미지까지 함께 코칭합니다.', '경험을 직무 역량으로 정리하고, 기업별 지원 전략을 세웁니다.'],
    ['Real Results', '수강 후기'], ['같이 새롭게 준비한 사람들,<br><span>이렇게 달라졌어요.</span>', '체인지메이커스와 함께한<br><span>취업·이직 이야기.</span>'], ['실제 합격 사례 보기 →', '합격 사례 보기 →'],
    ['<small>취업 컨설팅 참여자</small>', '<small>박예은 · 2기 수료생</small>'], ['<small>면접 컨설팅 참여자</small>', '<small>박예은 · 2기 수료생</small>'], ['<small>참여자 인터뷰</small>', '<small>모정진 · 2기 수료생</small>'],
    ['Why Changemakers', '체인지메이커스의 차별점'], ['예전 방식 그대로는 부족해요.<br><span>체인지메이커스는 이렇게 준비합니다.</span>', '지금 기업이 원하는<br><span>취업 준비는 다릅니다.</span>'],
    ['나의 경쟁력을 만들고 증명하는 법', '내 경험을 직무 역량으로 정리하는 방법'], ['AI로 문제를 해결하고 일하는 법', 'AI로 문제를 정리하고 해결하는 방법'], ['스스로 생각하고 논리적으로 전달하는 훈련', '논리적으로 생각하고 전달하는 훈련'], ['이미지, 태도, 자신감, 표현력의 종합적 변화', '전문 이미지 컨설턴트의 개인별 진단'], ['전문가와 동료가 함께 준비하고 실제로 지원', '전문가와 함께 준비하고 실제 기업에 지원'],
    ['그중에서도, <b>이 세 가지</b>가 다릅니다 ↓', '취업 준비에 필요한 <b>네 가지</b>'],
    ["왜 '편의점 아르바이트'를<br>메인 스토리로 골랐을까요?", '평범한 경험에서도<br>직무에 필요한 역량을 찾아냅니다.'],
    ['AI 강의를 따로 듣는 게 아니라,<br>지원 직무에서 AI로 일하는 경험을 만듭니다.', 'AI 역량진단 테스트를 먼저 하고,<br>수업에서 논리적 사고와 AI 질문법을 배웁니다.'],
    ['<b>01</b>직무별 AI 역량 진단', '<b>01</b>AI 역량진단 테스트'], ['<b>02</b>AI로 문제를 해결한 경험 만들기', '<b>02</b>논리적 사고와 문제 구조화'], ['<b>03</b>AI 역량평가 · AI 역량면접 준비', '<b>03</b>AI 질문법과 답변 검증'], ['<b>04</b>사고력 · 구술 · 논리적으로 전달하는 훈련', '<b>04</b>기업별 AI 역량평가 이해'],
    ['<p class="kdf-q">“기업은 글로 쓴 나보다, 생각하고 말하는 나를 봅니다.”</p>', ''], ['<p class="kdf-q">“보여줄게, 완전히 달라진 나.”</p>', ''],
    ['외형뿐 아니라 태도와 자신감,<br>말의 확신까지 진단하고 처방합니다.', '전문 이미지 컨설턴트가 퍼스널 컬러부터<br>체형, 헤어스타일, 면접 복장까지 진단합니다.'], ['IMAGE GUIDE · 처방 카드', 'IMAGE GUIDE · 개인별 진단'],
    ['혼자 준비하던 모든 과정,<br><span>이제 함께 관리합니다.</span>', '취업 준비,<br><span>한곳에서 관리하세요.</span>'], ['탭을 눌러 실제로 받게 될 자료를 확인해 보세요.', '나의 경험부터 지원 현황, 전문가의 피드백까지.'],
    ['<small>01</small>커리어 진단', '<small>01</small>커리어 스토리'], ['<small>03</small>서류 피드백', '<small>03</small>자기소개서 피드백'], ['<small>05</small>실제 기업 지원', '<small>05</small>지원 현황'], ['<small>06</small>면접·이미지', '<small>06</small>IMAGE DAY'],
    ['AI로 문제를 정의하고 해결하는 힘.', 'AI로 문제를 정리하고 해결합니다.'], ['준비에서 멈추지 않고 실제 지원까지.', '지원한 기업과 결과를 한눈에 봅니다.'], ['생각을 명확하게 전달하는 법.', '면접 답변과 이미지를 함께 점검합니다.'],
    ['AI 역량면접 · 사고력과 구술까지 함께 준비합니다', '화면 구성 예시'], ['그 자리에서 지원 (4주차)', '4주차 실전 지원'], ['세션 중에 실제로 지원하고 결과를 함께 기록합니다 · 가상 데이터', '화면 구성 예시 · 가상 데이터'], ['태도, 자신감, 생각을 전하는 방식까지 · 가상 데이터', '화면 구성 예시 · 가상 데이터'], ['체메 강점 진단(8가지 유형)과 경험 정리 도구 화면 예시 · 가상 데이터', '화면 구성 예시 · 가상 데이터'],
    ['당신의 준비를<br><span>함께하는 사람들.</span>', '당신의 취업 준비에<br><span>진심인 사람들.</span>'], ['경험을 정리하는 순간부터 새로운 기회에 도전하는 순간까지, 전담 컨설턴트와 코치가 함께합니다.', '커리어 컨설턴트, 코치, 분야별 전문가가 함께합니다.'],
    ['경험을 직무의 언어로 정리하고, 지원 전략과 서류·면접을 함께 설계합니다.', '경험 분석, 지원 전략, 서류와 면접을 담당합니다.'], ['프로젝트를 거쳐 Crew의 곁에서 함께 걷습니다.', '프로젝트를 수행했습니다. 수강생의 준비 상황을 매주 함께 점검합니다.'],
    ['현장을 아는 사람들,<br><span>경험으로 증명해 온 전문가들.</span>', '기업과 산업을<br><span>이해하는 전문가들.</span>'], ['각 분야의 최전선에서 직접 뛰어온 전문가들이 당신의 다음 도전에 함께합니다. ', ''], ['이야기 전체 보기 →', '어드바이저 소개 보기 →'],
    ['<div class="keb">Program</div>', '<div class="keb">프로그램</div>'], ['7주, 같이 준비하는<br><span>커리어서프클럽.</span>', '혼자서는 어려웠던 취업 준비,<br><span>전문가와 함께하는 7주.</span>'],
    ['Group Coaching · 7주 · 2027년 1월 11일 개강', '7주 그룹 취업컨설팅 · 2027년 1월 11일 개강'], ['혼자 하기 어려웠던 취업 준비,<br>함께 끝까지.', '커리어서프클럽'],
    ['컨설턴트와 코치, 이미지 전문가와 현직 전문가가 한 테이블에서 함께합니다. 일주일에 한 번 모여 쓰고, 고치고, 그 자리에서 실제로 지원합니다.', '직무 선택, 기업 분석, 서류 첨삭, 실제 지원, AI 역량 강화, 전문 이미지 컨설팅까지.'],
    ['<li>AI 역량면접 · 사고력 · 구술 훈련</li><li>IMAGE DAY: 태도, 스타일, 목소리 진단과 처방</li><li>Target 30 지원 전략과 라이브 지원</li>', '<li>오프라인 <b>69만원</b> 일시불 · 또는 월 44.5만원 × 2개월</li><li>온라인 <b>49만원</b> 온라인 1기 특가</li>'],
    ['7주 프로그램 보기', '7주 커리큘럼 보기'], ['<a class="kbt kl" href="/open">', '<a class="kbt kl" href="/open#op-consult">'],
    ['<li><i>1</i>스토리와 진단</li><li><i>2</i>타깃과 전략</li><li><i>3</i>강점과 나다움</li><li><i>4</i>서류와 라이브 지원</li><li class="kx2"><i>5</i>IMAGE DAY</li><li class="kx2"><i>6</i>AI 역량면접 · 구술</li><li><i>7</i>MAKE WAVES</li>', WEEKS.map((w, i) => `<li${i === 4 || i === 5 ? ' class="kx2"' : ''}><i>${i + 1}</i>${w}</li>`).join('')],
    ['<b>1:1이 더 필요하다면, 프라임클럽</b>전담 컨설턴트와 6주 1:1 · 신입 취업과 경력 이직 · 서프클럽 수업 포함', '<b>내 커리어를 전담하는 전문가, 프라임클럽</b>6주 1:1 취업·이직 컨설팅 · 대면 180만원~ · 온라인 119만원~'], ['알아보기 →', '자세히 보기 →'],
    ['수강료와 결제 방법은 <a href="/apply">프로그램 신청</a>에서 확인할 수 있어요.', '모든 가격은 VAT 포함입니다. 신청은 <a href="/apply">프로그램 신청</a> 페이지에서 할 수 있습니다.'],
    ['<div class="keb">Together</div>', '<div class="keb">커리어서프클럽</div>'], ['<span>같이 쓰고,</span> <span>같이 넣고,</span> <span>결과를 같이 기다리고,</span> <span>같이 기뻐하고,</span> <span>다시 같이 도전합니다.</span>', '<span>매주 전문가와 준비하고,</span> <span>서류를 완성하고,</span> <span>실제 기업에 지원합니다.</span>'], ['도곡동 샤인스페이스에서, Crew와 함께.', '오프라인 수업 · 서울 도곡동 샤인스페이스'],
    ['Free Consulting', 'Free Consultation'], ['1회 무료 컨설팅<span>.</span>', '30분 무료 상담<span>.</span>'], ['대면 또는 비대면(온라인, 전화)으로, 지금 내 준비를 컨설턴트에게 한 번 진단받아 보세요. 결제와 상관없이 받을 수 있어요.', '현재 준비 상황과 지원 방향을 전문가와 함께 점검하세요. 방문, 화상, 전화로 진행합니다.'], ['방문이 어렵다면 온라인으로 신청하기', '화상·전화 상담 신청'], ['<small>OFFICE HOUR</small>', '<small>상담 시간</small>'],
    ['무료 컨설팅만 받아도 되나요?', '무료 상담만 받아도 되나요?'], ['네. 1회 무료 컨설팅은 대면이나 비대면(온라인, 전화)으로 받을 수 있고, 신청만으로 결제되지 않습니다. 상담 후 맞는 과정이 있을 때 결정하시면 됩니다.', '네. 상담 후 수강 여부를 결정하시면 됩니다. 방문, 화상, 전화 중에서 선택할 수 있습니다.'],
    ['첫 취업을 준비하는 분, 졸업 후 1년에서 2년째 준비 중인 분께 맞습니다. 경력 2년 이상이거나 이직을 준비한다면 프라임클럽 1:1을 권합니다.', '첫 취업을 준비하거나 졸업 후 1년에서 2년째 준비 중인 분께 맞습니다. 경력 2년 이상이거나 이직을 준비한다면 프라임클럽을 추천합니다.'],
    ['수강료는 어디서 확인하나요?', '수강료는 얼마인가요?'], ['<a href="/apply">프로그램 신청</a> 페이지에서 과정별 수강료와 결제 방법을 확인할 수 있어요. 한 번에 내거나 나눠 낼 수 있고, 1회 무료 컨설팅에서도 안내해 드립니다.', '커리어서프클럽은 오프라인 일시불 69만원(2개월 분납 시 월 44.5만원, 총 89만원), 온라인 49만원입니다. 프라임클럽은 대면 180만원부터, 온라인 119만원부터입니다. <a href="/apply">프로그램 신청</a>'],
    ['전담 컨설턴트가 6주 동안 1:1로 함께하며 개인 목표와 일정에 맞춰 전략을 짭니다. 커리어서프클럽 그룹 수업 참여도 포함됩니다.', '프라임클럽은 전담 컨설턴트가 배정되는 6주 1:1 컨설팅입니다. 커리어서프클럽 전 과정이 포함됩니다.'],
    ['보여줄게,<br><span>완전히 달라진 나.</span>', '당신을 가장 잘 아는<br><span>전문가와 함께.</span>'], ['프로그램 다시 보기', '프로그램 보기'],
    ['7주 집중 그룹 취업 컨설팅, 월 44.5만원 2개월 납부(총 89만원, VAT 포함)', '7주 그룹 취업컨설팅, 오프라인 일시불 69만원 또는 월 44.5만원 2개월(총 89만원), 온라인 49만원(VAT 포함)'], ['경력 이직 210만원', '경력 이직 240만원'],
  ],
  'career-surf': [
    ['<a class="kbt kw1" href="/open">', '<a class="kbt kw1" href="/open#op-consult">'],
    ['체인지메이커스 3기 · 1st Crew 모집 중 · 2027년 1월 11일 개강', '3기 모집 · 2027년 1월 11일 개강'],
    ['혼자 말고,<br><span>같이 7주.</span>', '혼자서는 어려웠던 취업 준비,<br><span>전문가와 함께하는 7주.</span>'],
    ['같이 쓰고, 같이 넣고, 같이 연습합니다. 나의 이야기 찾기부터 면접까지, 7번 만나 끝까지 함께해요.', '직무 선택, 기업 분석, 서류 첨삭, 실제 지원, AI 역량 강화, 전문 이미지 컨설팅까지.'], ['7주 과정 보기', '7주 커리큘럼 보기'],
    ['<b><em data-cnt="7">7</em>주 · <em data-cnt="7">7</em>회차</b><span>1월 11일 개강</span>', '<b><em data-cnt="7">7</em>주</b><span>실전 취업컨설팅</span>'], ['<b>세 반 중 선택</b><span>대학생반 · 새내기 신입반 · 온라인반</span>', '<b><em data-cnt="30">30</em>곳</b><span>맞춤 목표 기업</span>'], ['<b>한 테이블에서</b><span>컨설턴트 · 코치 · 전문가</span>', '<b>69만원</b><span>오프라인 일시불</span>'], ['<b>WAVE BOOK</b><span>7주 결과물을 한 권으로</span>', '<b>49만원</b><span>온라인 1기 특가</span>'],
    ['<a href="#story">나의 이야기</a><a href="#why">왜 같이</a><a href="#pillars">AI · IMAGE</a><a href="#lead">함께하는 사람</a><a href="#class">반 고르기</a><a href="#week">7주 과정</a><a href="#join">신청</a>', '<a href="#story">경험 분석</a><a href="#pillars">AI · 이미지</a><a href="#lead">전문가</a><a href="#class">모집 일정</a><a href="#week">커리큘럼</a><a href="#join">수강료 · 신청</a>'],
    ['Start Here · 1회차', 'Week 01 · Personal Story'], ['모든 준비는,<br><span>나의 이야기 찾기부터.</span>', '자기소개서에 쓸<br><span>경험부터 찾습니다.</span>'], ['자소서보다 먼저, 나를 꺼냅니다. 그다음 6주가 이 이야기 위에 쌓입니다.', '평범한 경험도 경쟁력이 됩니다.'],
    ['<b>Personal Story Rebuild</b><span>커리어 타임라인 · Before 녹화</span>', '<b>경험 분석 및 커리어 스토리 작성</b><span>커리어 타임라인 · 첫 자기소개 녹화</span>'],
    ['aria-label="나에 대해 알아가는 시간 질문 예시"', 'aria-label="경험을 찾는 질문 예시"'], ['<b>나에 대해 알아가는 시간</b>', '<b>경험을 찾는 질문</b>'], ['힘들었지만 끝까지 해낸 경험 하나를 꺼내 볼까요?', '힘들었지만 끝까지 해낸 경험은 무엇인가요?'],
    ['<span>경험</span><b>→</b><span>나다움</span><b>→</b><span>직무 연결</span>', '<span>경험</span><b>→</b><span>핵심 역량</span><b>→</b><span>직무 연결</span>'],
    ['<small>1회차</small><b>나의 이야기</b>', '<small>1주</small><b>커리어 스토리</b>'], ['<small>3회차</small><b>강점 진단 검사</b>', '<small>3주</small><b>강점 진단</b>'], ['<small>그리고</small><b>나를 설명하는 세 단어</b>', '<small>제공 자료</small><b>핵심 역량 3가지</b>'],
    ['AI × IMAGE', 'AI 역량 · 이미지'], ['예전 방식에,<br><span>두 가지를 더했습니다.</span>', '지금 기업이 요구하는<br><span>역량까지.</span>'],
    ['<h3>AI 역량면접 · 표현 · 구술</h3>', '<h3>기업이 찾는 AI 역량을 준비합니다.</h3>'], ['<li>AI 역량면접</li><li>구술 훈련</li>', '<li>AI 역량진단 테스트</li><li>수업: 논리적 사고 · AI 질문법 · 답변 검증</li>'], ['<h3>IMAGE DAY</h3>', '<h3>전문가에게 받는 나만의 이미지 컨설팅.</h3>'], ['헤어 · 옷차림 · TPO', '헤어 · 면접 스타일 진단'],
    ['<div class="keb">With</div>', '<div class="keb">전문가</div>'], ['함께 걷는<br><span>사람들.</span>', '프로그램을 함께하는<br><span>전문가.</span>'],
    ['Choose Your Class', '3기 모집'], ['내용은 같고,<br><span>요일과 방식만 달라요.</span>', '모집 일정 및<br><span>참여 대상.</span>'],
    ['아직 입사 경험이 없어요', '입사 경험 없음'], ['졸업 후 1년에서 2년째예요', '졸업 후 1년에서 2년'], ['지방에 있거나 일과 병행해요', '지방 거주 · 일과 병행'],
    ['<div class="keb">7 Weeks</div>', '<div class="keb">7주 커리큘럼</div>'], ['7주,<br><span>한 주에 한 걸음.</span>', '7주 실전<br><span>커리큘럼.</span>'], ['한 회차 3시간. 회차마다 남는 결과물은 마지막 날 WAVE BOOK 한 권으로.', '매주 한 번 진행합니다. 오프라인 3시간, 온라인 90분.'],
    ['<small>1st Crew · 2027년 1월 11일 개강</small><h3>나에게 맞는 반인지,<br>먼저 이야기 나눠요.</h3><p>1회 무료 컨설팅은 30분, 컴팩트하게. 대면이나 비대면(온라인, 전화)으로 받을 수 있어요.</p>', `<small>3기 모집 · 2027년 1월 11일 개강</small><h3>수강료</h3><p class="kfee"><span>${FEE_OFF}</span><span>${FEE_ON}</span></p>`],
    ['프로그램 신청 · 수강료 보기', '프로그램 신청'], ['면접을 더 깊게 준비하고 싶다면 2주 과정을 함께 들을 수 있어요.', '2주 실전면접 집중 과정. 49만원, 커리어서프클럽 수강생 39만원.'],
    ['어느 반에 들어가야 할지 모르겠어요.', '어느 반을 선택해야 하나요?'], ['정규직 경력 2년 이상이라면 프라임클럽 1:1을 권하고, 애매하다면 무료 컨설팅에서 함께 정합니다.', '정규직 경력 2년 이상이라면 프라임클럽을 추천합니다.'],
    ['같은 7회차를 실시간 라이브와 사전 VOD로 진행하고, 1:1 코칭 대신 코치 서면 피드백 2회를 받습니다.', '같은 7주 커리큘럼을 매주 90분 실시간 라이브와 사전 VOD로 진행합니다. 1:1 코칭 대신 코치의 서면 피드백을 2회 제공합니다.'],
    ['수강료는 어떻게 내나요?', '결제 방법은 무엇이 있나요?'], ['한 번에 내거나 2개월로 나눠 낼 수 있어요. 금액과 결제는 <a href="/apply">프로그램 신청</a> 페이지에서 확인할 수 있습니다.', '오프라인은 일시불 69만원 또는 월 44.5만원 × 2개월(총 89만원), 온라인은 49만원입니다. <a href="/apply">프로그램 신청</a>'],
    ['보여줄게,<br><span>완전히 달라진 나.</span>', '지금 무료 상담을<br><span>신청하세요.</span>'], ['1st Crew 신청하기', '프로그램 신청'],
    ['월 44.5만원 2개월(총 89만원, VAT 포함).', '오프라인 일시불 69만원 또는 월 44.5만원 2개월(총 89만원), 온라인 49만원(VAT 포함).'],
  ],
  'career-prime': [
    ['커리어서프클럽에,<br><span>6주 1:1 밀착 관리를.</span>', '내 커리어를 전담하는<br><span>6주, 1:1 컨설팅.</span>'], ['서프클럽 7회차는 기본으로 함께하고, 전담 컨설턴트가 6주 동안 1:1로 붙어 끝까지 관리합니다.', '지원 전략부터 서류, 심층면접까지.'],
    ['<a class="kbt kl" href="#plus">6주 1:1 보기</a>', '<a class="kbt kl" href="#weeks">6주 과정 보기</a>'],
    ['BASE · 기본 제공', '전 과정 포함'], ['7회차 그룹 수업 · IMAGE DAY · Crew', '7주 그룹 수업 · IMAGE DAY · AI 역량 강화'], ['INTENSIVE · 6주 1:1', '6주 1:1'], ['<li>전략</li><li>상담</li><li>컨설팅</li><li>카운셀링</li>', '<li>지원 전략</li><li>서류 첨삭</li><li>심층면접</li><li>매주 점검</li>'], ['전격 밀착 관리', '개인별 집중 컨설팅'],
    ['<a href="#track">신입 · 이직</a><a href="#base">기본 제공</a><a href="#plus">6주 1:1</a><a href="#weeks">6주 흐름</a><a href="#only">프라임만의 것</a><a href="#join">신청</a>', '<a href="#plus">추천 대상</a><a href="#track">신입 · 이직</a><a href="#base">포함 과정</a><a href="#weeks">6주 과정</a><a href="#only">제공 혜택</a><a href="#join">수강료 · 신청</a>'],
    ['Two Tracks', '과정 안내'], ['신입 취업과 경력 이직,<br><span>두 과정이 있어요.</span>', '신입 취업과 경력 이직,<br><span>개인별 맞춤 컨설팅.</span>'], ['<h3>첫 취업을 준비하는 분</h3>', '<h3>신입 취업 컨설팅</h3>'], ['<h3>다음 자리로 옮기려는 분</h3>', '<h3>경력 이직 컨설팅</h3>'],
    ['두 과정 모두 커리어서프클럽 7회차 그룹 수업에, 전담 컨설턴트의 6주 1:1 대면 관리가 더해집니다.', '두 과정 모두 6주 전담 컨설턴트가 배정되고, 커리어서프클럽 전 과정이 포함됩니다.'],
    ['<div class="keb">Base</div>', '<div class="keb">포함 과정</div>'], ['기본으로,<br><span>커리어서프클럽 전부.</span>', '커리어서프클럽<br><span>전 과정 포함.</span>'], ['<li><b>7회차</b>그룹 수업</li><li><b>IMAGE</b>DAY</li><li><b>AI</b>역량면접 회차</li><li><b>Crew</b>같은 시기의 동료</li>', '<li><b>7주</b>그룹 수업</li><li><b>30곳</b>목표 기업 선정</li><li><b>AI</b>역량 강화</li><li><b>IMAGE</b>전문 이미지 컨설팅</li>'], ['서프클럽 7주 과정 보기 →', '7주 커리큘럼 보기 →'],
    ['<div class="keb">6 Weeks</div>', '<div class="keb">6주 과정</div>'], ['진단에서 면접까지,<br><span>6주의 흐름.</span>', '진단부터 심층면접까지,<br><span>6주 1:1 과정.</span>'], ['경력 과정은 경력기술서, 레퍼런스 체크, 연봉 협상 준비가 더해집니다.', '경력 이직은 레퍼런스 체크와 연봉 협상 준비 포함.'],
    ['Prime Only', '제공 혜택'], ['혼자 받는 1:1이 아니라,<br><span>팀이 함께 보는 1:1.</span>', '프라임클럽<br><span>제공 혜택.</span>'],
    ['<h3>나에게 1:1이 필요한지,<br>먼저 이야기 나눠요.</h3><p>1회 무료 컨설팅에서 프라임클럽과 커리어서프클럽 중 맞는 과정을 함께 정합니다.</p>', '<h3>수강료</h3><p class="kfee"><span>대면 1:1 <b>180만원~</b>신입 180 · 경력 240만원</span><span>온라인 1:1 <b>119만원~</b>신입 119 · 경력 149만원</span></p>'],
    ['프로그램 신청 · 수강료 보기', '프로그램 신청'], ['신입 과정과 이직 과정은 어떻게 고르나요?', '신입 과정과 이직 과정은 어떻게 다른가요?'], [' 애매하다면 무료 컨설팅에서 함께 정합니다.', ' 무료 상담에서 맞는 과정을 안내해 드립니다.'], ['1:1 일정은 내 일정에 맞춰 설계하고, 대면이 어려운 주는 온라인으로 이어갑니다.', '1:1 일정은 개인 일정에 맞춰 정하고, 대면이 어려운 주는 온라인으로 진행합니다.'],
    ['보여줄게,<br><span>완전히 달라진 나.</span>', '내 커리어를 전담하는<br><span>전문가.</span>'],
    ['커리어서프클럽 7회차 그룹 수업을 기본으로 제공하고, 전담 컨설턴트가 6주 동안 1:1 전략, 상담, 컨설팅, 카운셀링으로 밀착 관리하는 취업·이직 컨설팅.', '전담 컨설턴트가 배정되는 6주 1:1 취업·이직 컨설팅. 커리어서프클럽 전 과정 포함.'],
  ],
  stories: [
    ['<div class="keb" style="margin-top:22px">Voices of Change</div>', ''], ['서로 다른 출발점,<br><span class="kgt">각자의 다음 걸음.</span>', '실제 참여자들의<br><span class="kgt">취업·이직 이야기.</span>'],
    ['막막했던 순간에 무엇을 함께 살폈고, 준비는 어떻게 달라졌을까요? 경험을 정리하고, 선택의 기준을 찾고, 다음 지원을 시작한 사람들의 이야기입니다.', '취업 준비 과정부터 합격까지, 체인지메이커스와 함께한 사람들의 이야기입니다.'],
    ['<a href="#voices">참여자 이야기</a><a href="#cards">합격 소식</a><a href="#conf">컨퍼런스 기록</a>', '<a href="#voices">수강생 인터뷰</a><a href="#cards">합격 사례</a><a href="#conf">컨퍼런스</a>'],
    ['Change Stories', '수강 후기'], ['한 사람의 변화는,<br><span>서로 다른 모습으로 찾아옵니다.</span>', '수강생 인터뷰.'],
    ['Success Cards', '합격 사례'], ['축하합니다,<br><span>그리고 함께여서 고맙습니다.</span>', '참여자 합격 사례.'], ['함께 준비한 지원에서 받은 합격 소식입니다. 진한 이름은 최종 합격, 옅은 이름은 서류 합격입니다.', '진한 이름은 최종 합격, 옅은 이름은 서류 합격입니다.'],
    ['Changemakers Conference', 'Conference'], ['체인지메이커스<br><span>컨퍼런스의 기록.</span>', '체인지메이커스 컨퍼런스.'], ['작은 변화를 시도하는 사람들이 모여 서로의 성장을 확인하는 시간. 우리가 만드는 변화는 거창한 선언이 아니라, 작은 질문과 시도에서 시작됩니다.', '수강생과 현직 전문가가 함께한 컨퍼런스 현장입니다.'],
    ['Your Story', 'Free Consultation'], ['다음 이야기는,<br><span>당신의 이야기였으면 합니다.</span>', '당신의 취업 준비도<br><span>함께하겠습니다.</span>'],
  ],
  hello: [
    ['<h1 class="kh1" style="font-size:48px">지금 내 준비,<br><span class="kgt">전문가에게 한 번<br>진단받아 보세요.</span></h1>', '<h1 class="kh1">내 취업 준비,<br><span class="kgt">제대로 하고 있는 걸까요?</span></h1>'],
    ['Free Consulting · 1회', 'Free Consultation'], ['30분, 컴팩트하게. 대면 또는 비대면(온라인, 전화)으로 컨설턴트와 내 상황을 함께 봅니다.', '30분 무료 상담을 통해 현재 준비 상황과 지원 방향을 전문가와 함께 점검하세요.'],
    ['<strong>지금 준비 상태 진단</strong><span>경험, 서류, 지원 현황을 보고 어디서 막혀 있는지 짚어 드려요.</span>', '<strong>취업 준비 현황 진단</strong><span>경험, 서류, 지원 상황 점검</span>'], ['<strong>나에게 맞는 방향</strong><span>지원할 직무와 기업, 먼저 준비할 것의 순서를 함께 정해요.</span>', '<strong>직무 및 지원 방향 상담</strong><span>현재 상황에 맞는 준비 방법 안내</span>'], ['<strong>다음 한 걸음</strong><span>혼자 할지, 서프클럽이나 1:1이 맞을지 솔직하게 말씀드려요.</span>', '<strong>개인별 프로그램 안내</strong><span>상담 후 수강 여부 결정</span>'],
    ['<span>무료</span><span>결제 의무 없음</span><span>대면 · 비대면 선택</span>', '<span>30분 무료</span><span>방문 / 화상 / 전화</span>'], ['대면: 도곡동 샤인스페이스 (', '방문: 도곡동 샤인스페이스 ('],
    ['<form id="kfm" novalidate>', '<h2 class="kfh">무료 상담 신청서</h2>\n        <form id="kfm" novalidate>'],
    ['어떻게 받으실래요?', '상담 방식 선택'], ['대면과 비대면 모두 같은 내용으로 진행해요.', '상담 내용은 모두 같습니다.'], ['<b>대면 컨설팅</b><span>도곡동 샤인스페이스에서<br>컨설턴트와 마주 앉아서</span>', '<b>방문 상담</b><span>도곡동 샤인스페이스</span>'], ['<b>비대면 컨설팅</b><span>온라인 화상 또는 전화로<br>지방, 직장인도 편하게</span>', '<b>비대면 상담</b><span>화상 또는 전화</span>'],
    ['</i>희망 일정</h3>', '</i>희망 상담 일정</h3>'], ['평일 오후에 진행해요. 확정 일정은 따로 연락드려요.', '평일 오후에 진행합니다. 확정 일정은 따로 안내해 드립니다.'], ['간단한 사전 질문', '사전 상담 정보'], ['미리 알면 더 정확하게 봐 드릴 수 있어요. 1분이면 끝나요.', '정확한 상담을 위해 작성해 주세요.'],
    ['<p>지금 상황</p>', '<p>현재 상황</p>'], ['가장 고민되는 것 ', '가장 큰 고민 '], ['컨설팅에서 꼭 듣고 싶은 것 ', '상담에서 듣고 싶은 내용 '],
    ['연락받을 정보', '신청자 정보'], ['<p class="kssub">일정 확정 연락을 드릴 곳이에요.</p>', ''], ['동의하지 않으면 신청할 수 없어요.', '동의하지 않으면 신청할 수 없습니다.'], ['id="ksend" hidden>상담 신청하기<', 'id="ksend" hidden>무료 상담 신청<'],
    ['신청만으로 결제되지 않아요. 궁금한 점은 ', '궁금한 점은 '], ['</a>으로 편하게 물어보세요.', '</a>으로 문의해 주세요.'], ['신청이 접수됐어요.', '상담 신청이 완료되었습니다.'], ['담당 컨설턴트가 일정을 확인한 뒤<br>문자나 카카오톡으로 확정 연락을 드릴게요.', '담당자가 문자 또는 카카오톡으로<br>일정을 안내해 드립니다.'], ['<a class="kbt kl" href="/people">함께하는 사람들</a>', '<a class="kbt kl" href="/stories">수강 후기 보기</a>'],
  ],
  changemakers: [
    ['<a class="kbt kl" href="#manifesto">우리가 믿는 것</a>', '<a class="kbt kl" href="#makers">전문가 보기</a>'],
    ['체인지메이커스는 (주)슈퍼러닝이 운영하는 취업·커리어 컨설팅입니다. 한 사람의 경험과 목표를 이해하고, 진로 탐색부터 기업 분석, 서류·면접·실제 지원까지 함께 준비합니다.', '(주)슈퍼러닝이 운영합니다.'],
    ['기업이 원하는 사람도, 그 사람을 평가하는 방식도 달라지고 있습니다. 체인지메이커스는 변화하는 시장을 꾸준히 연구하고, 달라진 시대에 맞춰 취업 준비의 방식부터 새롭게 만들어 갑니다.', '직무 선택부터 기업 지원, AI 역량, 면접까지. 취업과 이직을 위한 전문 커리어 컨설팅, 체인지메이커스입니다.'],
    ['Your Next Change Starts Here', 'Free Consultation'], ['어떤 길이 맞을지 고민된다면,<br><span>지금의 이야기부터 들려주세요.</span>', '취업 준비에 대한 고민,<br><span>전문가와 먼저 상담해 보세요.</span>'],
  ],
  people: [
    ['함께하는 사람들<br><span class="kgt">삶으로 증명해온 사람들.</span>', '당신의 취업 준비에<br><span class="kgt">진심인 사람들.</span>'], ['이력서 속 숫자가 아닌, 삶으로 증명해온 사람들이 당신의 여정에 함께합니다.', '커리어 컨설턴트, 코치, 분야별 전문가가 함께합니다.'],
    ['함께하는 어드바이저<br><span>각 분야의 최전선에서 직접 뛰어온 사람들</span>', '어드바이저<br><span>기업과 산업을 이해하는 전문가들</span>'], ['그리고 매주,<br><span>곁에서 함께하는 사람</span>', '컨설턴트와 코치<br><span>매주 수강생과 함께하는 전문가</span>'], ['Crew의 준비 상황을 매주', '수강생의 준비 상황을 매주'],
    ['이 사람들과<br><span>먼저 만나서 이야기해요.</span>', '취업 준비에 대한 고민,<br><span>전문가와 먼저 상담해 보세요.</span>'],
  ],
};

// one name for one thing, everywhere (also inside the product detail pages in the common code)
export const TERMS = [
  ['보여줄게, 완전히 달라진 나', '전문가와 점검하는 나의 취업 전략'], ['AI 역량면접 · 표현 · 구술', 'AI 역량 강화'], ['MAKE WAVES와 WAVE BOOK', '최종 코칭과 커리어 포트폴리오'], ['WAVE BOOK', '커리어 포트폴리오'], ['MAKE WAVES', '최종 코칭'],
  ['Personal Story Rebuild', 'Personal Story'], ['서류와 라이브 지원', '첨삭 및 실전 지원'], ['라이브 지원', '실전 지원'], ['타깃과 전략', '목표 기업 30곳'], ['강점과 나다움', '강점 진단'],
  ['새내기 신입반', '신입 취업반'], ['무료 컨설팅', '무료 상담'], ['일정은 변경될 수 있어요.', '일정은 변경될 수 있습니다.'], ['Crew와 함께', '수강생들과 함께'],
];
// the rotating first line on the home page
export const ROTATE = `<script>(function(){var r=document.getElementById('krot');if(!r||matchMedia('(prefers-reduced-motion: reduce)').matches)return;var s=[].slice.call(r.children),i=0;setInterval(function(){s[i].classList.remove('on');s[i].classList.add('off');var o=s[i];setTimeout(function(){o.classList.remove('off')},700);i=(i+1)%s.length;s[i].classList.add('on')},3200)})()</script>`;
