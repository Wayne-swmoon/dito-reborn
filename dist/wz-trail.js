/* 위즈웹 모듈: 방문 길 기록 (wz-trail) — W-30 한 줄 질문 안내 넓히기 · 2026-12-08
   상담 접수 메일 맨 위에 '상담 요약'을 붙이기 위해, 이 기기에서 본 쪽 · 고른 질문을 짧게 기억한다.
   - 이름 · 연락처 · 자가진단 답은 기록하지 않는다 (쪽 이름과 누른 질문만)
   - 이 브라우저(localStorage)에만 30일 · 최근 12개, 접수할 때만 메일에 함께 감
   붙이기: <script src="/wz-trail.js" defer></script> (쪽마다) — 쪽 제목은 data-trail-title 이 있으면 그것, 없으면 <title> 앞부분
   쓰기:   window.wzTrail.add('질문','월급이 적은데 개인회생 되나요?')
   읽기:   window.wzTrail.summary({first:'블로그 (post14)'}) → ['· 들어온 길: …','· 고른 질문: …','· 본 쪽: …','· 방문: …'] (없으면 [])
*/
(function(){
  if(window.wzTrail)return;
  var KEY='wz_trail',MAX=12,DAYS=30;
  function load(){try{var d=JSON.parse(localStorage.getItem(KEY)||'null');if(d&&d.v===1)return d;}catch(e){}return{v:1,ev:[],days:[]};}
  function save(d){try{localStorage.setItem(KEY,JSON.stringify(d));}catch(e){}}
  function today(){var n=new Date();return n.getFullYear()+'-'+(n.getMonth()+1)+'-'+n.getDate();}
  function clean(d){var lim=Date.now()-DAYS*864e5;d.ev=d.ev.filter(function(x){return x.at>lim;}).slice(-MAX);d.days=d.days.slice(-30);return d;}
  function add(kind,text){text=String(text||'').replace(/\s+/g,' ').trim().slice(0,60);if(!text)return;
    var d=clean(load()),last=d.ev[d.ev.length-1];
    if(last&&last.k===kind&&last.t===text)last.at=Date.now();else d.ev.push({k:kind,t:text,at:Date.now()});
    var t=today();if(d.days.indexOf(t)<0)d.days.push(t);if(!d.first)d.first=Date.now();save(clean(d));}
  function title(){var m=document.querySelector('[data-trail-title]');if(m)return m.getAttribute('data-trail-title');
    return (document.title||location.pathname).split(/\s[|·\-–—]\s/)[0];}
  function uniq(a){var o=[];a.forEach(function(x){if(o.indexOf(x)<0)o.push(x);});return o;}
  function md(ts){var n=new Date(ts);return (n.getMonth()+1)+'/'+n.getDate();}
  function summary(opt){opt=opt||{};var d=clean(load()),out=[];
    if(opt.first)out.push('· 들어온 길: '+opt.first);
    var qs=uniq(d.ev.filter(function(x){return x.k==='질문';}).map(function(x){return x.t;}));
    if(qs.length)out.push('· 고른 질문: '+qs.slice(-4).join(' / '));
    var ps=uniq(d.ev.filter(function(x){return x.k==='쪽';}).map(function(x){return x.t;}));
    if(ps.length)out.push('· 본 쪽: '+ps.slice(-5).join(' → '));
    var rec=uniq(d.ev.filter(function(x){return x.k==='추천';}).map(function(x){return x.t;}));
    if(rec.length)out.push('· 직접 적은 말로 안내한 쪽: '+rec.slice(-3).join(' / '));
    if(d.days.length)out.push('· 방문: '+(d.days.length>1?d.days.length+'일째 (처음 '+md(d.first||Date.now())+')':'오늘 처음'));
    return out;}
  window.wzTrail={add:add,summary:summary};
  if(!document.documentElement.hasAttribute('data-trail-off'))add('쪽',title());
})();
