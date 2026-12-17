/* 채무 안내서(/guide/) 쪽마다 '이 글을 읽은 분들이 많이 묻는 것' — 위즈웹 모듈 W-30(q-guide)을 붙임.
   scripts/inject-guide.py 가 /guide/rb-ask.js 로 복사, rb-cta.js 가 불러옴(쪽 HTML은 안 건드림).
   질문 고치기: 아래 Q(질문 은행) · P(쪽 → 질문 4개). 답은 안내서 본문 문장 그대로, 금지 표현 없이.
   접수: 첫 화면과 같은 메일(EmailJS) — 메일 '궁금한 제도'에 질문, '상황 설명'에 들어온 쪽이 적힘. */
(function(){
  var Q={
    pay:{q:"월급이 적은데 개인회생 되나요?",a:"월급이 법원이 정한 생계비보다 많고 꾸준하면 검토할 수 있어요. 2026년 1인 생계비는 월 1,538,543원이고, 월급에서 이 돈을 뺀 만큼을 3년 동안 나눠 갚는 구조예요.",h:"living-cost-2026",l:"생계비와 변제금 보기"},
    which:{q:"회생과 파산, 저는 어느 쪽인가요?",a:"먼저 소득을 봐요. 꾸준한 소득이 있으면 개인회생, 소득이 없거나 생계비에 못 미치면 개인파산을 먼저 검토해요.",h:"rehabilitation-or-bankruptcy",l:"한눈에 비교하기"},
    noinc:{q:"소득이 없거나 기초수급자예요",a:"갚을 소득이 없다면 개인파산·면책을 살펴봐요. 기초생활수급자·70세 이상·중증장애인은 조건이 맞으면 더 빨리 끝나는 신속면책 제도도 있어요.",h:"bankruptcy-process",l:"개인파산 진행 순서 보기"},
    stop:{q:"독촉·압류는 언제 멈추나요?",a:"신청만으로 저절로 멈추지는 않고, 법원의 중지·금지명령이 나와야 멈춰요. 개인회생을 신청하면서 함께 신청할 수 있어요.",h:"stop-collection",l:"멈추는 때 자세히 보기"},
    know:{q:"가족·회사에 알려지나요?",a:"법원이 회사나 가족에게 따로 알리지는 않아요. 다만 급여 압류가 있었거나 회사 서류가 필요하면 알 수 있어서, 상담 때 먼저 정리해요.",h:"faq",l:"자주 묻는 질문 보기"},
    cost:{q:"비용과 기간이 궁금해요",a:"법원에 내는 비용과 수임료가 있고, 수임료는 나눠 낼 수 있어요. 센터 안내 기준으로 개시 결정까지 3~6개월, 최종 인가까지 6개월~1년이 걸려요.",h:"cost-and-duration",l:"비용·기간 보기"},
    home:{q:"소득 없는 주부예요",a:"본인 소득이 전혀 없다면 보통 개인파산을 먼저 검토해요. 아르바이트·부업도 꾸준하고 증빙되면 소득으로 봐요.",h:"homemaker-no-income",l:"주부 개인회생·파산 보기"},
    region:{q:"울산·경남에 살아요",a:"부산·울산·경남에 살거나 일하면 부산회생법원에 신청할 수 있어요. 사는 곳의 지방법원에 내는 길도 있어서, 주소와 직장을 보고 정해요.",h:"which-court",l:"어느 법원인지 보기"},
    fam:{q:"가족이 보증을 섰어요",a:"본인이 면책을 받아도 보증인의 책임은 남아요. 가족이 보증인이면 채권자가 가족에게 청구할 수 있어서, 신청 전에 함께 정리해요.",h:"family-guarantor",l:"가족·보증인 보기"},
    family2:{q:"가족이 대신 갚아야 하나요?",a:"아니에요. 보증을 서지 않았다면 가족이 대신 갚을 의무는 없어요.",h:"family-guarantor",l:"가족·보증인 보기"},
    left:{q:"면책돼도 남는 빚이 있나요?",a:"세금, 벌금, 양육비, 일부러 남에게 피해를 준 손해배상금 같은 빚은 면책돼도 남아요. 그래서 신청 때 빚을 빠짐없이 적는 게 중요해요.",h:"debts-after-discharge",l:"남는 빚 보기"},
    nopay:{q:"변제 중에 실직했어요",a:"먼저 변제계획 변경을 검토해요. 그것도 어렵다면 요건을 갖춘 경우 특별면책을 살펴볼 수 있어요.",h:"debts-after-discharge",l:"변제를 못 끝낼 때 보기"},
    denied:{q:"면책이 안 될 수도 있나요?",a:"재산을 숨기거나 도박·낭비로 빚을 크게 늘린 경우 등은 면책이 어려울 수 있어요. 그런 사정도 법원이 고려하는 경우가 있으니, 숨기지 말고 상담에서 먼저 알려 주세요.",h:"bankruptcy-process",l:"면책이 안 되는 경우 보기"},
    min:{q:"빚이 얼마 이상이어야 하나요?",a:"정해진 최소 금액은 없어요. 소득으로 3년 안에 다 갚기 어렵다면 검토해 볼 수 있어요.",h:"faq",l:"자주 묻는 질문 보기"},
    card:{q:"카드나 집은 어떻게 되나요?",a:"신용카드는 쓰기 어렵지만 체크카드는 쓸 수 있는 경우가 많아요. 전월세 보증금은 일부가 생활을 위해 보호되는 범위가 있어 계약서를 보고 확인해요.",h:"faq",l:"생활은 어떻게 되는지 보기"},
    again:{q:"기각된 적이 있어요",a:"결정문에 적힌 이유를 먼저 해결해야 해요. 이유를 정리하고 해결하면 다시 신청하는 경우가 많아요.",h:"faq",l:"자주 묻는 질문 보기"},
    court:{q:"법원에 직접 가야 하나요?",a:"서류는 대부분 변호사가 전자로 제출해요. 출석해야 하는 날이 있으면 미리 안내드리고, 거동이 불편하면 방법을 함께 찾아요.",h:"faq",l:"자주 묻는 질문 보기"},
    self:{q:"자영업자·프리랜서도 되나요?",a:"소득을 증빙할 수 있으면 검토할 수 있어요. 소득이 불규칙해도 1년치 소득 자료를 정리해 인정받은 사례가 있어요.",h:"cases",l:"실제 사례 보기"},
    rent:{q:"월세가 비싸면 변제금이 줄어드나요?",a:"주거비·의료비·교육비는 서류로 소명하면 추가 생계비로 인정받는 경우가 있어요. 인정 여부는 법원이 판단해요.",h:"living-cost-2026",l:"생계비와 변제금 보기"},
    job:{q:"진행 중에 이직해도 되나요?",a:"센터 안내 기준으로 직장 생활과 이직 모두 가능해요. 법원이 새 회사에 따로 알리지도 않아요.",h:"faq",l:"자주 묻는 질문 보기"},
    like:{q:"제 경우도 비슷하게 될까요?",a:"소득, 재산, 부양가족, 빚이 생긴 경위에 따라 달라져요. 빚 목록과 소득 자료를 보고 상담에서 판단해요.",h:"cases",l:"실제 사례 보기"},
    far:{q:"부산까지 자주 가야 하나요?",a:"전화·문자로 빚 목록과 소득을 먼저 확인하고, 서류 제출은 대부분 변호사가 전자로 해서 부산까지 자주 오지 않아도 돼요.",h:"gyeongnam",l:"경남에서 진행하는 법 보기"}
  };
  var P={
    "bankruptcy-process":["left","family2","cost","court"],
    "cases":["like","which","cost","region"],
    "cost-and-duration":["job","min","rent","stop"],
    "debts-after-discharge":["nopay","fam","denied","card"],
    "family-guarantor":["know","card","left","cost"],
    "faq":["which","pay","stop","cost"],
    "gyeongnam":["far","noinc","home","cost"],
    "homemaker-no-income":["fam","know","pay","noinc"],
    "living-cost-2026":["rent","self","cost","card"],
    "rehabilitation-or-bankruptcy":["pay","noinc","self","min"],
    "stop-collection":["cost","know","card","again"],
    "ulsan-yangsan":["far","which","cost","stop"],
    "which-court":["far","which","cost","court"],
    "column-spouse-secret-bankruptcy":["home","family2","noinc","stop"],
    "column-company-secret-rehabilitation":["pay","stop","cost","which"],
    "_":["which","pay","stop","know"]
  };
  var slug=(location.pathname.match(/\/guide\/([^\/]+)\//)||[])[1]||'';
  if(/search|tag/.test(slug))return;
  var keys=P[slug]||P._;
  var items=keys.map(function(k){var x=Q[k];var it={q:x.q,a:x.a};if(x.h&&x.h!==slug){it.href='/guide/'+x.h+'/';it.label=x.l;}return it;});

  /* 접수: 첫 화면 rebornSubmit 과 같은 메일 */
  var EJ={service:"service_mis4a0t",template:"template_lqossxa",publicKey:"Xs8pRzZ0pwaPDIrNA"};
  window.rbAskSubmit=function(d){
    var SUM=window.wzTrail?window.wzTrail.summary({first:(function(){try{var f=JSON.parse(localStorage.getItem("rb_src")||"null");return f?f.ch+(f.detail?" ("+f.detail+")":""):"";}catch(e){return "";}})()}):[];
    var lines=[SUM.length&&"[상담 요약]\n"+SUM.join("\n")+"\n",d.interests&&"궁금한 제도: "+d.interests,d.message&&"상황 설명: "+d.message,"들어온 쪽: 채무 안내서 "+location.pathname].filter(Boolean);
    /* 12/11 새 문의 알림 문자 (위즈웹 공용폰 → 담당 휴대폰, 실패해도 접수엔 영향 없음) */
    try{fetch("https://renewal.wizweb.kr/api/site-alert",{method:"POST",keepalive:true,body:JSON.stringify({name:d.name,phone:d.phone,checked:!!(window.wzPhoneOk&&window.wzPhoneOk(d.phone)),form:"안내서 질문",memo:[d.interests&&"궁금한 제도: "+d.interests,d.message].filter(Boolean).join(" · ")})}).catch(function(){});}catch(e){}
    var ctl=('AbortController' in window)?new AbortController():null;var t=setTimeout(function(){if(ctl)ctl.abort();},15000);
    return fetch("https://api.emailjs.com/api/v1.0/email/send",{method:"POST",headers:{"Content-Type":"application/json"},signal:ctl?ctl.signal:undefined,
      body:JSON.stringify({service_id:EJ.service,template_id:EJ.template,user_id:EJ.publicKey,
        template_params:{from_name:d.name,phone:d.phone,email:"미입력",debt_amount:"미입력",message:lines.join("\n")}})
    }).then(function(r){clearTimeout(t);if(!r.ok)throw new Error("EmailJS "+r.status);
      if(typeof window.gtag==='function')window.gtag('event','consultation_submit',{event_category:'consultation',event_label:'안내서_질문',value:1,guide_page:location.pathname});});
  };

  /* 자리: 본문 끝 상담 상자(aside.cta) 자리를 이 질문 구역으로 바꿈 · 없으면 본문 끝에 */
  var art=document.querySelector('article.art')||document.querySelector('main');if(!art)return;
  var sec=document.createElement('section');sec.className='rbask';sec.setAttribute('aria-label','이 글을 읽은 분들이 많이 묻는 것');
  sec.innerHTML='<div data-qguide></div>';
  var cta=art.querySelector('aside.cta');
  if(cta){cta.parentNode.insertBefore(sec,cta);cta.style.display='none';}
  else{var note=art.querySelector('.note,.rel,.pn');if(note)note.parentNode.insertBefore(sec,note);else art.appendChild(sec);}

  window.QGUIDE={
    qa:true,
    title:"이 글을 읽은 분들이\n많이 묻는 것",
    sub:"질문을 누르면 짧은 답이 열려요. 같은 고민이시면 연락처만 남겨 주세요. 매니저가 그 질문으로 전화드려요.",
    aside:{text:"글보다 전화가 편하시면",tel:"010-5094-3679"},
    tag:"안내서 질문",
    items:items,
    free:{q:"직접 적을게요",ph:"예) 카드값이 밀려 독촉 전화가 와요"},
    form:{hint:"같은 고민이시면 연락처만 남겨 주세요.",btn:"이 질문으로 상담",privacyFor:true,
      submit:"rbAskSubmit",ok:"접수되었습니다. 전담 매니저가 곧 전화드립니다.",err:"접수 중 오류가 났습니다. 010-5094-3679로 전화 주세요."},
    offset:72
  };
  /* 개인정보 '내용보기' — 첫 화면과 같은 처리방침 글(첫 화면 index.html 의 privacyDlg 와 맞출 것) */
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.rbask .pv-open');if(!b)return;
    var dl=document.getElementById('rbPv');
    if(!dl){dl=document.createElement('dialog');dl.id='rbPv';dl.className='rbpv';
      dl.innerHTML='<h2>개인정보 처리방침</h2><h3>수집하는 개인정보 항목</h3><p>법무법인JS 개인회생·파산 전문센터는 상담, 서비스 신청 등을 위해 아래와 같은 개인정보를 수집하고 있습니다.</p><p>필수항목 : 이름, 연락처<br>자동수집항목 : 서비스 이용기록, 방문로그, 쿠키, 방문IP정보</p><h3>개인정보의 수집 및 이용목적</h3><p>서비스 이용에 따른 본인식별, 실명확인, 가입의사 확인 · 고지사항 전달, 의사소통 경로 확보 · 불량회원 부정 이용 방지 및 비인가 사용 방지</p><h3>개인정보 보호책임자</h3><p>성명 신보관 변호사 · 전화번호 051-501-3888 (평일 오전 9:00 ~ 오후 6:00) · 이메일 helprebornmylife@gmail.com</p><p class="rbpv-b"><button type="button" data-x>닫기</button><button type="button" data-ok>동의하고 닫기</button></p>';
      document.body.appendChild(dl);
      dl.addEventListener('click',function(ev){var t=ev.target;if(t===dl||t.hasAttribute('data-x'))dl.close();
        if(t.hasAttribute('data-ok')){var c=document.getElementById(dl.getAttribute('data-for'));if(c)c.checked=true;dl.close();}});}
    dl.setAttribute('data-for',b.getAttribute('data-pv-for'));if(dl.showModal)dl.showModal();else dl.setAttribute('open','');
  });
  var c2=document.createElement('link');c2.rel='stylesheet';c2.href='/guide/rb-cta.css?v=2';document.head.appendChild(c2);
  window.WZPHONE={who:'전담 매니저'};var pc=document.createElement('script');pc.src='/phone-check.js?v=2';pc.defer=true;document.body.appendChild(pc);
  var V='5';
  var l=document.createElement('link');l.rel='stylesheet';l.href='/q-guide.css?v='+V;document.head.appendChild(l);
  var s=document.createElement('script');s.src='/q-guide.js?v='+V;s.defer=true;document.body.appendChild(s);
})();
