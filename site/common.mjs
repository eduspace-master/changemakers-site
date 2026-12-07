// The shared footer widget: menu size, blue band, floating buttons, search data and the three product detail pages.
import { transform } from './edits.mjs';
const SURF = [
  ['체인지메이커스 3기 · 커리어서프 1st Crew · 7주 그룹 취업컨설팅 · 1월 11일 개강', '3기 모집 · 7주 그룹 취업컨설팅 · 2027년 1월 11일 개강'],
  ['7주 뒤,<br><em>완전히 달라진 나.</em>', '커리어서프클럽.<br><em>전문가와 함께하는 7주.</em>'],
  ['나의 이야기를 다시 세우고, 지원할 곳을 정하고, 실제로 지원하고, 면접 앞에 설 모습까지. 7주 동안 Crew와 컨설턴트, 코치가 한자리에 모여 취업 준비를 끝까지 같이 마무리합니다.', '직무 선택, 기업 분석, 서류 첨삭, 실제 지원, AI 역량 강화, 전문 이미지 컨설팅까지.'],
  ['href="/open">3기 크루 모집 신청 →', 'href="/open#op-consult">무료 상담 신청 →'],
  ['<b>면접 스크립트</b><p>AI 역량면접 대비와 녹화 피드백', '<b>AI 역량진단</b><p>진단 테스트로 확인하는 나의 AI 역량'],
  ['Sound Familiar', '이런 고민이 있다면'], ['혹시, 지금 이런가요?', '취업 준비, 어디서 막혀 있나요?'],
  ['혼자서는 길게 끌던 일도, 같이 하면 7주 안에 끝납니다.', '매주 전문가와 준비하고, 실제 기업에 지원합니다.'],
  ['Three Classes', '모집 일정 및 참여 대상'], ['같은 7회차,<br>나에게 맞는 반으로.', '나에게 맞는 반을<br>선택하세요.'],
  ['Schedule · 1st Crew', '3기 일정'], ['1월 11일부터 7주,<br>이렇게 만납니다.', '7주 실전<br>커리큘럼.'],
  ['1회 Personal Story Rebuild</b><small>스토리와 진단 · 나의 이야기를 다시 세웁니다', '1회 커리어 스토리</b><small>경험 분석 및 커리어 스토리 작성'], ['2회 타깃과 전략</b><small>Target 30 · 지원 캘린더', '2회 목표 기업 30곳</b><small>산업·기업·직무 분석 및 지원 전략'], ['3회 강점과 나다움</b><small>캐릭터 키워드 3개', '3회 강점 진단</b><small>강점 진단 및 핵심 역량 정리'], ['4회 서류와 라이브 지원</b><small>마스터 이력서 · 자기소개서, 그 자리에서 지원', '4회 첨삭 및 실전 지원</b><small>전문가 첨삭 및 실제 기업 지원'], ['나만의 이미지 가이드 · 대학생반은 설 연휴로 목요일', '퍼스널 컬러·체형·헤어·스타일 진단 · 대학생반은 설 연휴로 목요일'], ['6회 AI 역량면접 · 표현 · 구술</b><small>면접 스크립트 · 녹화 피드백', '6회 AI 역량 강화</b><small>AI 역량진단 테스트 후 논리적 사고, AI 질문법, 답변 검증 수업'], ['7회 MAKE WAVES</b><small>Before · After와 다음 지원 계획', '7회 최종 코칭</b><small>최종 피드백 및 향후 지원 계획'],
  ['>WAVE BOOK</span>', '>제공 자료</span>'], ['7주 뒤, 손에 쥐고 나가는 것.', '개인별 제공 자료.'], ['매 회차가 끝날 때마다 실제로 쓸 결과물이 하나씩 남고, 한 권의 WAVE BOOK으로 묶입니다.', '회차마다 실제 지원에 쓸 자료를 완성합니다.'],
  ['Before 녹화와 함께 나의 이야기를 다시 정리합니다', '경험 분석과 첫 자기소개 녹화'], ['<b>캐릭터 키워드 3개</b><p>나다움을 설명하는 세 단어</p>', '<b>핵심 역량 3가지</b><p>자기소개서와 면접에 쓸 핵심 키워드</p>'], ['<b>Before · After</b><p>달라진 나와 다음 지원 계획</p>', '<b>최종 피드백</b><p>앞으로의 지원 계획</p>'],
  ['서류가 준비되면, 이제 보여지는 나를 바꿀 차례입니다. 면접관이 처음 마주하는 순간을 위해, 나에게 가장 잘 맞는 모습을 함께 찾습니다.', '전문 이미지 컨설턴트가 퍼스널 컬러부터 체형, 헤어스타일, 면접 복장까지 진단합니다.'], ['<b>스타일 처방</b><p>면접장에 어울리는 나만의 스타일을 처방합니다</p>', '<b>면접 스타일 진단</b><p>면접장에 어울리는 나만의 스타일을 제안합니다</p>'], ['첫마디를 다듬어 들리는 나까지 바꿉니다', '첫마디를 다듬습니다'],
  ['Real Voices', '수강 후기'], ['먼저 해 본 사람들은,<br>이렇게 달라졌습니다.', '실제 참여자들의<br>취업·이직 이야기.'],
  ['Join 1st Crew', '수강료'], ['체인지메이커스 3기 ·<br>커리어서프 1st Crew', '커리어서프클럽 3기'],
  ['<div class="p">890,000<small>원</small></div>', '<div class="p">690,000<small>원</small></div>'], ['7주 전 과정 · VAT 포함 · 카드, 카카오페이, 네이버페이, 계좌이체<br>위 옵션에서 반을 고르고 신청합니다. 나눠 내기와 한 번에 결제 할인은 <a href="/apply" style="border-bottom:1px solid">프로그램 신청</a>에서 볼 수 있어요.', '오프라인 일시불 · VAT 포함<br>2개월 분납은 월 445,000원 (총 890,000원) · 온라인은 490,000원<br>위 옵션에서 참여 방식을 고르고 신청합니다. 카드, 카카오페이, 네이버페이, 계좌이체.'],
  ['먼저 만나 나에게 맞는 반을 정해요. <a href="/open"', '나에게 맞는 반을 안내해 드립니다. <a href="/open#op-consult"'], ['<li>WAVE BOOK</li>', ''],
  ['See You On 1.11', '3기 모집'], ['보여줄게,<br>완전히 달라진 나.', '커리어서프클럽 3기,<br>1월 11일 개강.'], ['이번 준비는, 같이 해요. 7주 뒤 MAKE WAVES에서 만나요.', '혼자서는 어려웠던 취업 준비, 전문가와 함께하는 7주.'],
  ['1st Crew 신청하기 ↑', '프로그램 신청하기 ↑'],
];
const PRIME = [
  ['Crew와 함께 달리고,<br><em>나만의 전담 컨설턴트까지.</em>', '내 커리어를 전담하는<br><em>6주, 1:1 컨설팅.</em>'],
  [/커리어서프 1st Crew의 7주를 Crew와 함께하면서, 전담 컨설턴트가[^<]*관리합니다\./, '지원 전략부터 서류, 심층면접까지 전담 컨설턴트가 함께합니다. 커리어서프클럽 전 과정 포함.'],
  ['<small>1st Crew 7주 7회차</small>', '<small>7주 그룹 수업</small>'], ['Crew와 함께하는 7주 7회차', '7주 그룹 수업'], ['나 한 사람만을 위한 6주', '6주 전담 컨설턴트'], ['같이, 그리고 깊게', '개인별 집중 컨설팅'],
  ['서프클럽 Crew와<br>똑같이 함께합니다.', '커리어서프클럽<br>전 과정 포함.'], ['같은 강의와 워크숍에 참여하고, 같은 커뮤니티에 들어갑니다. 혼자 받는 1:1이 아니라, 같은 시기에 준비하는 동료들과 리듬을 만들며 준비합니다.', '커리어서프클럽의 강의와 워크숍에 모두 참여합니다.'],
  ['Personal Story Rebuild부터 MAKE WAVES까지.', '커리어 스토리부터 최종 코칭까지.'], ['6회차에서 Crew와 함께 연습하고 녹화 피드백을 받습니다', 'AI 역량진단 테스트 후 AI 질문법과 답변 검증 수업'], ['<b>MAKE WAVES와 WAVE BOOK</b><p>Before · After와 다음 지원 계획, 7주 결과물</p>', '<b>최종 코칭</b><p>최종 피드백과 다음 지원 계획</p>'], ['1:1로 진단하고 처방합니다', '1:1로 진단합니다'], ['<b>오피스 아워</b>', '<b>대면 미팅</b>'],
  ['전담 컨설턴트가 나만 맡습니다.', '전담 컨설턴트 배정.'],
];
export function common(code, base) {
  const miss = [], run = (t, list, tag) => { for (const [a, b] of list) { const ok = a instanceof RegExp ? a.test(t) : t.includes(a); if (!ok) miss.push(tag + ' ' + a); t = a instanceof RegExp ? t.replace(a, b) : t.replaceAll(a, b); } return t; };
  // product detail pages are kept as one JSON object
  const i = code.indexOf('var D={'), j = code.indexOf(';var h=D[m[1]]', i); let t = code;
  if (i < 0 || j < 0) miss.push('product data'); else {
    const D = JSON.parse(code.slice(i + 6, j));
    D['221'] = run(D['221'], SURF, '221'); D['185'] = run(D['185'], PRIME, '185'); D['186'] = run(D['186'], PRIME, '186');
    t = code.slice(0, i + 6) + JSON.stringify(D).replace(/<\//g, '<\\/') + code.slice(j);
  }
  // larger menu: this widget fixed the size with !important
  t = run(t, [
    ['@media (min-width:1280px){#cmx .site-header .nav a{font-size:16px!important;letter-spacing:-.3px!important}#cmx .site-header .hd-r a{font-size:14px!important;letter-spacing:-.3px!important}}', '@media (min-width:1280px){#cmx .site-header .nav a{font-size:18px!important;letter-spacing:-.5px!important}#cmx .site-header .hd-r a{font-size:16px!important;letter-spacing:-.4px!important}}@media (min-width:1420px){#cmx .site-header .nav a{font-size:19px!important}}'],
    ['#cmx .site-header .nav a{font-size:14px!important;letter-spacing:-.3px!important}#cmx .site-header .hd-r a{font-size:13px!important}', '#cmx .site-header .nav a{font-size:17px!important;letter-spacing:-.5px!important}#cmx .site-header .hd-r a{font-size:15px!important}'],
    ['체인지메이커스 3기 · 커리어서프 1st Crew. 7주 7회차 그룹 취업 프로그램으로', '전문가와 함께하는 7주 그룹 취업컨설팅으로'], ['"offers":{"@type":"Offer","price":"890000","priceCurrency":"KRW"', '"offers":{"@type":"Offer","price":"690000","priceCurrency":"KRW"'],
    ['IMAGE DAY, AI 역량면접까지', 'IMAGE DAY, AI 역량 강화까지'],
    ['"slogan":"같이 하면 더 멀리 가는 취업·커리어 컨설팅"', '"slogan":"당신을 가장 잘 아는 전문가와 함께."'], ['함께 쓰고, 피드백받고, 실제로 지원하는 취업·커리어 컨설팅.', '직무 선택부터 기업 지원, AI 역량, 면접까지. 취업과 이직을 위한 전문 커리어 컨설팅.'],
  ], 'shared');
  // the sitemap's /shop_view/221 address gets the same detail page as ?idx=221
  t = run(t, [["var m=location.search.match(/idx=(\\d+)/);if(!m)return;var D=", "var m=location.search.match(/idx=(\\d+)/)||location.pathname.match(/shop_view\\/(\\d+)/);if(!m)return;var D="]], 'shared');
  // product pages: the shared styles follow cmx.css there too, and the detail page takes the same colours
  if (base) t = run(t, [["changemakers-site@57e0811/cmx.css';document.head.appendChild(l);", `changemakers-site@57e0811/cmx.css';document.head.appendChild(l);var l2=document.createElement('link');l2.rel='stylesheet';l2.href='${base}site/site.css';document.head.appendChild(l2);`]], 'shared');
  t = run(t, [['--bg:#F3EFE7;--ink:#0C1322;--blue:#2057f5', '--bg:#F6F5F1;--ink:#111318;--blue:#1745FF']], 'shared');
  const r = transform('common', t, base);
  return { code: r.code, miss: miss.concat(r.miss) };
}
