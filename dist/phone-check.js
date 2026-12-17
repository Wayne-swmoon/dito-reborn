/* 위즈웹 번호 확인 창 v2 — 신청할 때마다 늘 물음 (같은 번호 · 다른 폼이어도) (12/17 대표님 '번호 입력하면 맞는지 확인 · 안내 문자가 간다고 알려 주기')
   무엇: 전화번호 칸이 있는 접수 폼을 누르면 보내기 전에 번호를 크게 보여 주고 '맞아요'를 눌러야 접수됨
   붙이는 법: 쪽 맨 끝에 이 파일 한 줄. 폼 코드는 고치지 않음 (input[type=tel] 이 있는 form 을 저절로 찾음)
   설정(없어도 됨): window.WZPHONE = { who:"전담 매니저", sms:true } — sms:false 면 문자 얘기를 하지 않음
   맞아요를 누른 번호는 window.wzPhoneOk(번호) === true → 접수 함수가 중계에 checked:true 로 알림 (안내 문자는 이때만)
   GA: phone_check_open · phone_check_ok · phone_check_edit · phone_check_bad */
(function(){
  if(window.wzPhoneOk)return;
  var C=window.WZPHONE||{},okd={},box,cur,pass=null;
  var dg=function(v){v=String(v||'').replace(/\D/g,'');if(/^82\d{9,10}$/.test(v))v='0'+v.slice(2).replace(/^0/,'');return v;};
  var ga=function(n){if(typeof window.gtag==='function')window.gtag('event',n);};
  function show(d){return d.replace(/^(02|0\d\d)(\d{3,4})(\d{4})$/,'$1-$2-$3');}
  /* 빈말 번호: 자릿수가 틀림 · 같은 숫자만 · 1234-5678 */
  function bad(d){
    if(/^01/.test(d)){
      if(/^010/.test(d)&&d.length!==11)return '휴대폰 번호는 11자리예요. 지금 '+d.length+'자리를 적으셨어요.';
      if(!/^01[016789]\d{7,8}$/.test(d))return '휴대폰 번호를 다시 확인해 주세요.';
      var t=d.slice(3);if(/^(\d)\1+$/.test(t)||t==='12345678'||/^0/.test(t))return '실제로 쓰시는 번호인지 확인해 주세요.';
      return '';
    }
    return /^(02\d{7,8}|0[3-7]\d{8,9})$/.test(d)?'':'전화번호를 다시 확인해 주세요. 예) 010-1234-5678';
  }
  window.wzPhoneOk=function(v){return !!okd[dg(v)];};
  function css(){var s=document.createElement('style');s.textContent=
   '.wzpc{border:0;padding:0;width:min(400px,calc(100vw - 32px));max-width:none;background:#fff;color:#141716;border-radius:14px;box-shadow:0 24px 70px rgba(0,0,0,.35);font-family:inherit;margin:auto}'+
   '.wzpc::backdrop{background:rgba(12,20,20,.62)}.wzpc-in{padding:28px 24px 22px;text-align:center}'+
   '.wzpc h2{margin:0;font-size:19px;line-height:1.45;font-weight:700;letter-spacing:-.02em;color:inherit}'+
   '.wzpc-n{margin:16px 0 14px;padding:16px 6px;background:#F1F5F4;border-radius:10px;font-size:clamp(25px,7.6vw,31px);font-weight:800;letter-spacing:.01em;white-space:nowrap;color:#0D6E6B;font-variant-numeric:tabular-nums}'+
   '.wzpc p{margin:0 0 20px;font-size:15.5px;line-height:1.65;color:#343937;word-break:keep-all}.wzpc.is-bad .wzpc-n{color:#B3261E;background:#FBEFEE}'+
   '.wzpc-b{display:flex;gap:8px}.wzpc button{flex:1;min-height:52px;border-radius:10px;border:1px solid #C9CFCC;background:#fff;color:#141716;font:inherit;font-size:16px;font-weight:700;cursor:pointer;padding:0 8px}'+
   '.wzpc button.ok{flex:1.5;background:#0D6E6B;border-color:#0D6E6B;color:#fff}.wzpc button:focus-visible{outline:3px solid #6CC4BD;outline-offset:2px}.wzpc.is-bad .ok{display:none}';
   document.head.appendChild(s);}
  function make(){css();box=document.createElement('dialog');box.className='wzpc';box.setAttribute('aria-labelledby','wzpcT');
   box.innerHTML='<div class="wzpc-in"><h2 id="wzpcT"></h2><div class="wzpc-n"></div><p></p><div class="wzpc-b"><button type="button" class="ed">번호 고치기</button><button type="button" class="ok">네, 맞아요</button></div></div>';
   document.body.appendChild(box);
   box.querySelector('.ok').addEventListener('click',function(){var c=cur;if(!c)return;okd[c.d]=1;cur=null;box.close();c.tel.value=show(c.d);ga('phone_check_ok');
     pass=c.form; /* 이번 한 번만 통과 */
     try{if(c.form.requestSubmit)c.form.requestSubmit(c.btn||undefined);else{var b=c.form.querySelector('button[type=submit]');b&&b.click();}}finally{pass=null;}});
   box.querySelector('.ed').addEventListener('click',function(){box.close();});
   box.addEventListener('click',function(e){if(e.target===box)box.close();});
   box.addEventListener('close',function(){if(!cur||box.open)return; /* 앞 창의 늦은 닫힘 신호는 무시 */var t=cur.tel;cur=null;ga('phone_check_edit');t.focus();try{t.setSelectionRange(t.value.length,t.value.length);}catch(e){}});}
  function ask(form,tel,btn){var d=dg(tel.value),b=bad(d),mob=/^01/.test(d);if(!box)make();cur={form:form,tel:tel,btn:btn,d:d};
   box.classList.toggle('is-bad',!!b);
   box.querySelector('h2').textContent=b?'번호를 확인해 주세요':'이 번호로 연락드리면 될까요?';
   box.querySelector('.wzpc-n').textContent=b?tel.value.trim():show(d);
   var h=(new Date(Date.now()+324e5)).getUTCHours(),night=h>=21||h<8,who=C.who||'담당자';
   box.querySelector('p').textContent=b?b:(C.sms===false||!mob)?'맞으면 접수하고, '+who+'가 이 번호로 전화드려요.'
     :'맞으면 '+(night?'아침 8시 이후 ':'')+'이 번호로 접수 안내 문자를 보내 드리고, '+who+'가 연락드려요.';
   if(box.showModal)box.showModal();else box.setAttribute('open','');
   box.querySelector(b?'.ed':'.ok').focus();ga(b?'phone_check_bad':'phone_check_open');}
  /* 폼 코드보다 먼저(캡처) 받아서, 번호와 동의가 채워졌을 때만 끼어듦 — 빈 칸 안내는 원래 폼이 함 */
  window.addEventListener('submit',function(e){var f=e.target,tel=f&&f.querySelector&&f.querySelector('input[type=tel]');if(!tel)return;
   var d=dg(tel.value);if(pass===f){pass=null;return;}if(d.length<9)return;
   var nd=f.querySelector('input[data-need]');if(nd&&!nd.value.trim())return;
   var ag=f.querySelector('input[type=checkbox][id*=agree],.qg-ag input[type=checkbox],input[type=checkbox][data-agree]');if(ag&&!ag.checked)return;
   e.preventDefault();e.stopImmediatePropagation();ask(f,tel,e.submitter);},true);
})();
