/* 채무 안내서(/guide/) 하단 상담 띠 + GA 이벤트 — scripts/inject-guide.py 가 넣음 */
(function(){
  var TEL='010-5094-3679',page=location.pathname;
  var bar=document.createElement('div');bar.className='rbcta';bar.setAttribute('role','region');bar.setAttribute('aria-label','상담 바로가기');
  bar.innerHTML='<p class="rbcta-t"><b>내 상황은 어떤지 궁금하다면</b>매니저가 먼저 전화드립니다 · 평일 9~18시</p>'+
    '<a class="rbcta-tel" href="tel:'+TEL.replace(/-/g,'')+'">전화 상담</a>'+
    '<a class="rbcta-go" href="/#contact" target="_top">상담 신청</a>';
  document.body.appendChild(bar);document.body.classList.add('has-rbcta');
  /* 쪽마다 '이 글을 읽은 분들이 많이 묻는 것' (scripts/guide-ask.js) */
  /* 12/8 처음 들어온 경로를 안내서 쪽에서도 남김 (첫 화면 rb_src 와 같은 칸) — 블로그 링크는 대부분 안내서 쪽으로 옴 */
  try{var q=new URLSearchParams(location.search),us=q.get('utm_source'),ref='';try{ref=document.referrer?new URL(document.referrer).hostname:'';}catch(e){}
    var f=JSON.parse(localStorage.getItem('rb_src')||'null'),cur=null;
    if(us)cur={ch:({naver_blog:'블로그',naver_clip:'클립',naver_place:'플레이스',youtube:'유튜브'})[us]||us,detail:[q.get('utm_medium'),q.get('utm_campaign'),q.get('utm_content')].filter(Boolean).join('/'),utm:1};
    else if(/blog\.naver\.com/.test(ref))cur={ch:'블로그',detail:ref};
    else if(/search\.naver|naver\.com/.test(ref))cur={ch:'네이버 검색',detail:ref};
    else if(/google\./.test(ref))cur={ch:'구글 검색',detail:ref};
    if(cur&&(!f||(cur.utm&&!f.utm))){cur.at=new Date().toISOString();cur.page=page;localStorage.setItem('rb_src',JSON.stringify(cur));}
  }catch(e){}
  /* 12/8 방문 길 기록(접수 메일 '상담 요약') — 이 쪽 제목을 남김 */
  var tr=document.createElement('script');tr.src='/wz-trail.js?v=1';document.body.appendChild(tr);
  var ask=document.createElement('script');ask.src='/guide/rb-ask.js?v=2';ask.defer=true;document.body.appendChild(ask);
  function ev(n,p){if(typeof window.gtag==='function')window.gtag('event',n,p);}
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a');if(!a)return;
    var h=a.getAttribute('href')||'';
    if(h.indexOf('tel:')===0)ev('phone_call_click',{event_category:'contact',from:'guide',guide_page:page});
    else if(/#contact$/.test(h))ev('guide_cta_click',{event_category:'consultation',guide_page:page});
  });
})();
