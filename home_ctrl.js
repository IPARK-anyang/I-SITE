/* 홈 3D 조작 묶음(세로 바) · 인원 이름표(색 바) · 작업 구역 반짝임(숨결) · 동 패널 · 공정관리 전환. ?m2=1 이면 반짝임 시안 고르기 줄 보임 */
(function(){
var Q=new URLSearchParams(location.search),UI=+Q.get('ui')||1,TG=+Q.get('tag')||3,GL=Q.has('glow')?+Q.get('glow'):1;if(!(GL>=0&&GL<=4))GL=1;var PM=+Q.get('pm')||1;if(PM<1||PM>3)PM=1;if(UI<1||UI>3)UI=1;if(TG<1||TG>3)TG=1;
var R=document.documentElement;R.classList.add('m2','ui'+UI,'tg'+TG);if(PM)R.classList.add('pm'+PM);
var css=document.createElement('style');css.id='m2-css';css.textContent=[
/* 이름표 인원 시안 */
'.hm-p2{display:none;font-style:normal}',
'html.tg1 .hm-tg .p{display:inline-flex;align-items:center}',
'html.tg1 .hm-p2{display:inline-flex;align-items:center;gap:4px;margin-left:8px;padding-left:8px;border-left:1px solid #CBD5E1;font-size:12px;font-weight:700;color:#475569}',
'html.tg1 .hm-p2 i{width:6px;height:6px;border-radius:50%;background:#1E3A5F}html.tg1 .hm-p2 b{color:#1E3A5F;font-weight:800}',
'html.tg2 .hm-tg .p{display:flex;flex-direction:column;align-items:center;gap:3px;border-radius:10px;padding:5px 8px;min-width:96px;border-color:rgba(30,58,95,.22)}',
'html.tg2 .hm-tg .p:not(:has(.hm-p2)){border-color:#E2E8F0;min-width:0}',
'html.tg2 .hm-p2{display:inline-flex;align-items:center;gap:5px;background:#F0F4F8;border-radius:999px;padding:2px 8px;font-size:11px;font-weight:700;color:#1E3A5F}',
'html.tg2 .hm-p2 i{display:none}html.tg2 .hm-p2 span{color:#475569;font-weight:600}',
'html.tg3 .hm-tg .p{display:inline-flex;align-items:center;border-radius:8px;border-left:3px solid #1E3A5F;padding:3px 6px 3px 8px}',
'html.tg3 .hm-tg .p:not(:has(.hm-p2)){border-left-color:#CBD5E1}',
'html.tg3 .hm-p2{display:inline-flex;align-items:center;gap:4px;margin-left:6px;background:#DCE4EE;color:#1E3A5F;border-radius:999px;padding:2px 7px;font-size:11px;font-weight:800}',
'html.tg3 .hm-p2 i{display:none}html.tg3 .hm-p2 span{font-weight:600}html.tg3 .hm-p2 span::before{content:"· "}',
/* 조작 묶음 공통 */
'#m2c{font-family:Pretendard,sans-serif;z-index:3}#m2c button{font:inherit;border:0;background:none;cursor:pointer;color:#475569}',
'#m2c svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.m2menu{position:absolute;background:#fff;border-radius:14px;box-shadow:0 12px 32px rgba(15,23,42,.16);padding:6px;display:none;min-width:168px;z-index:40}',
'.m2menu.on{display:block}.m2menu button{display:flex;width:100%;align-items:center;gap:8px;height:44px;padding:0 12px;border-radius:10px;font-size:14px;font-weight:600;color:#0F172A!important;white-space:nowrap}.m2menu button:hover{background:#F1F5F9}',
/* ① 세로 슬림 바 */
'html.ui1 #m2c{position:absolute;right:20px;top:50%;transform:translateY(-50%);width:64px;padding:6px;border-radius:32px;background:rgba(255,255,255,.92);backdrop-filter:blur(8px);box-shadow:0 6px 20px rgba(15,23,42,.08);display:flex;flex-direction:column;align-items:center}',
'html.ui1 #m2c .g{display:flex;flex-direction:column;gap:2px;padding:4px 0}html.ui1 #m2c .g+.g{border-top:1px solid #E2E8F0}',
'html.ui1 #m2c .g button{width:52px;height:50px;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:10.5px;font-weight:700}',
'html.ui1 #m2c .g button:hover{background:#F0F4F8}html.ui1 #m2c .g button.on{background:#1E3A5F;color:#fff}',
'html.ui1 #m2c .m2menu{right:72px;bottom:0}',
/* ② 오른쪽 위 카드 */
'html.ui2 #m2c{position:absolute;right:20px;top:84px;width:180px;padding:10px;border-radius:16px;background:rgba(255,255,255,.92);backdrop-filter:blur(8px);box-shadow:0 6px 20px rgba(15,23,42,.08)}',
'html.ui2 #m2c .g{padding:8px 0}html.ui2 #m2c .g+.g{border-top:1px solid #F1F5F9}html.ui2 #m2c .g:first-child{padding-top:0}html.ui2 #m2c .g:last-child{padding-bottom:0}',
'html.ui2 #m2c .lb{font-size:11px;font-weight:700;color:#94A3B8;margin:0 0 6px 2px}',
'html.ui2 #m2c .tr{display:flex;background:#F1F5F9;border-radius:10px;padding:3px;gap:2px}',
'html.ui2 #m2c .tr button{flex:1;height:40px;border-radius:8px;font-size:12.5px;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;white-space:nowrap}',
'html.ui2 #m2c .tr.v button{height:48px}html.ui2 #m2c .tr.v svg{width:17px;height:17px}',
'html.ui2 #m2c .tr button.on{background:#1E3A5F;color:#fff;box-shadow:0 2px 6px rgba(30,58,95,.25)}',
'html.ui2 #m2c .tl{width:100%;height:40px;border-radius:10px;background:#F1F5F9;font-size:13px;font-weight:700;color:#334155!important}',
'html.ui2 #m2c .m2menu{right:0;top:calc(100% + 8px)}',
/* ③ 오른쪽 아래 캡슐 3개 */
'html.ui3 #m2c{position:absolute;right:20px;bottom:96px;display:flex;flex-direction:column;align-items:flex-end;gap:8px;background:none;box-shadow:none;border:0;padding:0;border-radius:0}','html.ui3 #m2c .g.mb3{display:none}',
'html.ui3 #m2c .g{display:flex;gap:2px;padding:4px;border-radius:999px;background:rgba(255,255,255,.92);backdrop-filter:blur(8px);box-shadow:0 6px 20px rgba(15,23,42,.08)}',
'html.ui3 #m2c .g button{height:40px;padding:0 14px;border-radius:999px;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;border:1.5px solid transparent}',
'html.ui3 #m2c .g button svg{width:16px;height:16px}',
'html.ui3 #m2c .g button.on{border-color:#1E3A5F;background:#F0F4F8;color:#1E3A5F;font-weight:800}',
'html.ui3 #m2c .m2menu{right:0;bottom:calc(100% + 8px)}',
/* 동 패널 · 공정관리 화면 */
'#m2F{border:0;background:#fff;display:none}',
'#m2H{display:none;align-items:center;gap:8px;padding:0 10px 0 16px;height:48px;background:#fff;border-bottom:1px solid #F1F5F9;font-family:Pretendard,sans-serif}',
'#m2H b{font-size:16px;font-weight:800}#m2H span{flex:1}#m2H button{min-width:44px;height:44px;border-radius:999px;border:0;background:#F1F5F9;cursor:pointer;font-size:15px;color:#475569}',
'html.m2-panel #m2H{display:flex}html.m2-panel #m2F,html.m2-full #m2F{display:block}',
'@media (min-width:821px){',
' html.m2-panel #m2H{position:absolute;z-index:6;top:84px;width:380px;border-radius:16px 16px 0 0;box-shadow:0 12px 32px rgba(15,23,42,.16)}',
' html.m2-panel #m2F{position:absolute;z-index:6;top:136px;height:calc(100% - 236px);width:380px;border-radius:0 0 16px 16px;box-shadow:0 12px 32px rgba(15,23,42,.16)}',
' html.m2-full #m2F{position:absolute;inset:0;width:100%;height:100%;z-index:6;border-radius:0}',
'}',
'@media (max-width:820px){',
' html.m2-panel #m2H{position:fixed;left:0;right:0;z-index:30;border-radius:18px 18px 0 0;box-shadow:0 -8px 28px rgba(15,23,42,.16)}',
' html.m2-panel #m2F{position:fixed;left:0;right:0;z-index:30;width:100%}',
' html.m2-full #m2F{position:fixed;left:0;right:0;top:0;width:100%;z-index:30}',
/* 모바일 ① 접는 동그라미 */
' html.ui1 #m2c{position:absolute;right:12px;top:8px;transform:none;width:auto;padding:0;border-radius:24px}',
' html.ui1 #m2c .fab{display:flex!important;width:44px;height:44px;align-items:center;justify-content:center;border-radius:22px}',
' html.ui1 #m2c:not(.open) .g{display:none}html.ui1 #m2c.open{padding:6px}html.ui1 #m2c.open .fab{background:#1E3A5F;color:#fff}',
' html.ui1 #m2c .g button{width:48px;height:46px}',
' html.ui1 #m2c .m2menu{right:60px;top:0;bottom:auto}',
/* 모바일 ② 날씨 아래 한 줄 */
' html.ui2 #m2c{position:static;width:auto;margin:0 12px 10px;padding:0;background:none;box-shadow:none;backdrop-filter:none;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}',
' html.ui2 #m2c::-webkit-scrollbar{display:none}html.ui2 #m2c .g{padding:0!important;border:0!important;flex:none}html.ui2 #m2c .lb{display:none}',
' html.ui2 #m2c .tr{background:#fff;box-shadow:0 2px 8px rgba(15,23,42,.06)}html.ui2 #m2c .tr button,html.ui2 #m2c .tr.v button{height:40px;flex-direction:row;gap:4px;padding:0 10px}',
' html.ui2 #m2c .tl{width:auto;padding:0 14px;background:#fff;box-shadow:0 2px 8px rgba(15,23,42,.06)}',
' html.ui2 #m2c .m2menu{position:fixed;left:12px;right:12px;top:auto;bottom:calc(76px + env(safe-area-inset-bottom))}',
/* 모바일 ③ 3D 아래 한 줄 */
' html.ui3 #m2c{position:static;margin:10px 12px 0;flex-direction:row;justify-content:space-between;align-items:center}',
' html.ui3 #m2c .g.vw,html.ui3 #m2c .g.tg{display:none}html.ui3 #m2c .mb3{display:inline-flex!important}',
' html.ui3 #m2c .m2menu{position:fixed;left:12px;right:12px;bottom:calc(76px + env(safe-area-inset-bottom))}',
'}',
'#m2c .fab,#m2c .mb3{display:none}',
/* 시안 고르기 줄 */
'#m2B{position:fixed;left:calc(50% + 116px);top:12px;transform:translateX(-50%);z-index:60;display:flex;flex-direction:column;gap:4px;padding:6px;border-radius:18px;background:#fff;box-shadow:0 8px 24px rgba(15,23,42,.16);font-family:Pretendard,sans-serif}',
'#m2B div{display:flex;align-items:center;gap:4px;white-space:nowrap}#m2B b{width:auto;padding-right:6px;font-size:12px;color:#475569;padding-left:8px}',
'#m2B a{height:36px;padding:0 12px;border-radius:999px;background:#F1F5F9;font-size:12.5px;font-weight:600;color:#334155;display:inline-flex;align-items:center;text-decoration:none}#m2B a.on{background:#1E3A5F;color:#fff}',
'html.m2-full #m2B,html.m2-panel #m2B{display:none}','html.m2-full #m2c,html.m2-full .hm-top,html.m2-full .hm-side{visibility:hidden}',
'@media (max-width:820px){#m2B{position:static;transform:none;margin:10px 12px 0;border-radius:14px;box-shadow:0 2px 8px rgba(15,23,42,.06)}#m2B div{overflow-x:auto;scrollbar-width:none}#m2B a{height:40px;flex:none}#m2B b{width:auto;flex:none}}'
].join('\n');
document.head.appendChild(css);

var IC={eye:'<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
 gantt:'<svg viewBox="0 0 24 24"><path d="M4 6h9M8 12h10M6 18h8"/></svg>',
 cube:'<svg viewBox="0 0 24 24"><path d="M12 3 3 8l9 5 9-5-9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg>',
 grid:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 12h16M12 4v16"/></svg>',
 layers:'<svg viewBox="0 0 24 24"><path d="M3 9h18"/><path d="M5 9v10h14V9"/><path d="M9 13h6M9 16h6"/><path d="M8 9l4-5 4 5"/></svg>',
 dots:'<svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>',
 sl:'<svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>'};
var VW=[['bird','조감','cube'],['plan','평면','grid'],['section','단면','layers']];
var TOOLS=[['editBtn','편집 시작'],['asOf','기준일'],['tradeBtn','공종 관리'],['defBtn','불량 목록'],['csvOut','엑셀'],['png','이미지'],['outBtn','로그아웃']];
var st={mode:'now',view:'bird'};

function start(){
  var hm=document.getElementById('hm'),stg=document.getElementById('hmStage');
  if(!hm||!stg||!window.HM){return setTimeout(start,200)}
  var desk=matchMedia('(min-width:821px)');
  /* 시안 고르기 */
  var B=document.createElement('div');B.id='m2B';
  function lk(k,v){var u=new URL(location.href);u.searchParams.set(k,v);u.hash='#home';return u.toString()}
  B.innerHTML='<div><b>작업 구역</b>'+['없음','숨결','링광','스캔','윤곽'].map(function(t,i){return '<a href="'+lk('glow',i)+'"'+(GL==i?' class="on"':'')+'>'+(i?i+' ':'')+t+'</a>'}).join('')+'</div>'+
   '';
  if(Q.has('pm'))B.innerHTML='<div><b>공정관리 화면</b>'+['오른쪽 패널','아래 판','왼쪽 패널'].map(function(t,i){return '<a href="'+lk('pm',i+1)+'"'+(PM==i+1?' class="on"':'')+'>'+(i+1)+' '+t+'</a>'}).join('')+'</div>';
  if(Q.has('m2')||Q.has('pm')){if(desk.matches){B.className='hm-c';hm.appendChild(B)}else hm.parentNode.insertBefore(B,hm)}
  /* 조작 묶음 */
  var C=document.createElement('div');C.id='m2c';C.className='hm-c';
  var md='<button type="button" data-m="now">'+IC.eye+'<span>현황</span></button><button type="button" data-m="pm">'+IC.gantt+'<span>공정관리</span></button>';
  var vw=VW.map(function(v){return '<button type="button" data-v="'+v[0]+'" title="'+v[1]+' 시점">'+IC[v[2]]+'<span>'+v[1]+(UI==3?' 시점':'')+'</span></button>'}).join('');
  var mn='<div class="m2menu" id="m2M">'+TOOLS.map(function(t){return '<button type="button" data-t="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div>';
  if(UI==1)C.innerHTML='<button type="button" class="fab" title="보기 · 도구">'+IC.sl+'</button><div class="g">'+md+'</div><div class="g">'+vw+'</div><div class="g"><button type="button" class="tb">'+IC.dots+'<span>도구</span></button></div>'+mn;
  if(UI==2)C.innerHTML='<div class="g"><div class="lb">모드</div><div class="tr">'+md+'</div></div><div class="g"><div class="lb">시점</div><div class="tr v">'+vw+'</div></div><div class="g"><button type="button" class="tl tb">도구 ▾</button></div>'+mn;
  if(UI==3)C.innerHTML='<div class="g">'+md+'</div><div class="g vw">'+vw+'</div><div class="g tg"><button type="button" class="tb">'+IC.dots+'도구 ▾</button></div><div class="g mb3"><button type="button" class="m3">'+IC.cube+'시점 · 도구</button></div>'+mn;
  if(UI==2&&!desk.matches){C.querySelectorAll('.g .tr svg').forEach(function(s){if(s.closest('[data-m]'))s.remove()})}
  if(UI==2&&desk.matches)C.querySelectorAll('[data-m] svg').forEach(function(s){s.remove()});
  if(UI==3)C.querySelectorAll('[data-m] svg').forEach(function(s){s.remove()});
  if(desk.matches)hm.appendChild(C);
  else if(UI==1)stg.appendChild(C);
  else if(UI==2)hm.insertBefore(C,stg);
  else stg.after(C);
  var M=C.querySelector('#m2M');
  if(UI==3){var vs=document.createElement('div');vs.style.cssText='display:flex;gap:4px;padding:4px 4px 8px;border-bottom:1px solid #F1F5F9;margin-bottom:4px';vs.className='m3v';
    vs.innerHTML=VW.map(function(v){return '<button type="button" data-v="'+v[0]+'" style="flex:1;justify-content:center;height:44px">'+v[1]+'</button>'}).join('');M.insertBefore(vs,M.firstChild)}
  function paint(){C.querySelectorAll('[data-m]').forEach(function(b){b.classList.toggle('on',b.dataset.m===st.mode)});
    C.querySelectorAll('[data-v]').forEach(function(b){var on=b.dataset.v===st.view;b.classList.toggle('on',on);if(b.closest('.m3v')){b.style.background=on?'#1E3A5F':'';b.style.color=on?'#fff':''}})}
  paint();
  C.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;e.stopPropagation();
    if(b.classList.contains('fab')){C.classList.toggle('open');return}
    if(b.dataset.m){setMode(b.dataset.m);return}
    if(b.dataset.v){st.view=b.dataset.v;HM.view(st.view);paint();if(st.mode!=='now')setMode('now');M.classList.remove('on');return}
    if(b.classList.contains('tb')||b.classList.contains('m3')){M.classList.toggle('on');return}
    if(b.dataset.t){M.classList.remove('on');tool(b.dataset.t)}});
  document.addEventListener('click',function(e){if(!e.target.closest('#m2c'))M.classList.remove('on')});
  /* 창 너비가 바뀌어 PC ↔ 휴대폰 배치가 될 때 조작 버튼 자리도 옮김 */
  if(UI==1)desk.addEventListener('change',function(){C.classList.remove('open');(desk.matches?hm:stg).appendChild(C);HM.refit()});
  HM.refit();if(HM.glow)HM.glow(GL);
  /* 공정 화면(3D 공정 현황) — 동 패널 · 공정관리 */
  var F=null,H=null,ready=null,pend=null;
  function frame(){if(F)return ready;
    H=document.createElement('div');H.id='m2H';H.innerHTML='<b id="m2T"></b><span></span><button type="button" title="닫기">✕</button>';
    F=document.createElement('iframe');F.id='m2F';F.title='3D 공정 현황';F.src='progress/index.html?embed=1';
    hm.appendChild(H);hm.appendChild(F);H.querySelector('button').onclick=closePanel;
    ready=new Promise(function(res){F.addEventListener('load',function(){try{inner(F.contentDocument)}catch(x){}res()})});return ready}
  function inner(d){var s=d.createElement('style');s.textContent=
    'html.p{background:#fff}html.p body{overflow:auto}html.p .app{display:block!important;height:auto!important}html.p header,html.p .stage,html.p #mBot{display:none!important}html.p aside{display:flex!important;border:0!important;min-height:100vh}'+
    'header h1{display:none!important}header{overflow-x:auto!important;scrollbar-width:none}html.p #mTop{display:block!important}.m2back{flex:none;display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:#F1F5F9}.m2back button{height:36px;padding:0 14px;border-radius:999px;border:0;background:none;font:600 13px Pretendard,sans-serif;color:#475569;cursor:pointer}.m2back button.on{background:#1E3A5F;color:#fff}';
    d.head.appendChild(s);var h=d.querySelector('header');if(h){var bk=d.createElement('div');bk.className='m2back';bk.innerHTML='<button type="button">현황</button><button type="button" class="on">공정관리</button>';bk.firstChild.onclick=function(){setMode('now')};h.insertBefore(bk,h.firstChild)}}
  function place(){if(!F)return;var desk2=desk.matches;
    if(R.classList.contains('m2-panel')){
      if(desk2){var w=C.offsetWidth||0,r=20+(UI==3?0:w+12);H.style.right=F.style.right=r+'px';H.style.left=F.style.left='auto';F.style.height=UI==3?'calc(100% - '+(236+C.offsetHeight+16)+'px)':''}
      else{var tb=document.getElementById('tabbar'),th=tb?tb.offsetHeight:0,hh=Math.round(innerHeight*.72);F.style.bottom=th+'px';F.style.height=(hh-48)+'px';H.style.bottom=(th+hh-48)+'px';F.style.top='auto'}}
    if(R.classList.contains('m2-full')&&!desk2){var tb2=document.getElementById('tabbar');var h2=tb2?tb2.offsetHeight:0;F.style.top='0';F.style.bottom=h2+'px';F.style.height=(innerHeight-h2)+'px'}if(R.classList.contains('m2-full')&&desk2){F.style.height='';F.style.left=F.style.right=F.style.bottom=F.style.top=''}}
  addEventListener('resize',place);
  function openPanel(id){frame().then(function(){var d=F.contentDocument;d.documentElement.classList.add('p');var b=d.querySelector('#dongs [data-d="'+id+'"]');if(b)b.click();d.scrollingElement.scrollTop=0});
    document.getElementById('m2T').textContent=id+'동';R.classList.remove('m2-full');R.classList.add('m2-panel');st.mode='now';paint();place()}
  function closePanel(){R.classList.remove('m2-panel')}
  function setMode(m){st.mode=m;paint();
    if(m==='pm'){frame().then(function(){F.contentDocument.documentElement.classList.remove('p');F.contentWindow.dispatchEvent(new Event('resize'));if(pend){var x=pend;pend=null;x()}});R.classList.remove('m2-panel');R.classList.add('m2-full');place()}
    else{R.classList.remove('m2-full');if(F&&F.contentDocument)F.contentDocument.documentElement.classList.add('p');HM.refit()}}
  function tool(t){setMode('pm');place();pend=function(){setTimeout(function(){var d=F.contentDocument,el=d.getElementById(t);if(!el)return;if(t==='asOf'){el.focus();try{el.showPicker()}catch(x){}}else el.click()},400)};if(F&&F.contentDocument&&F.contentDocument.readyState==='complete'){var x=pend;pend=null;x()}}
  /* 공정관리 화면 시안 (?pm=1 오른쪽 패널 · 2 아래 판 · 3 왼쪽 패널) — 홈 3D와 세로 바는 그대로 두고 공정 패널만 붙임 */
  if(PM){
    var cs=document.createElement('style');cs.textContent=[
     'html.m2-pm #m2H{display:flex}html.m2-pm #m2F{display:block}',
     '@media (min-width:821px){',
     ' html.m2-pm .hm-side{visibility:hidden}',
     ' html.m2-pm #m2H,html.m2-pm #m2F{position:absolute;z-index:6;box-shadow:0 12px 32px rgba(15,23,42,.14)}',
     ' html.m2-pm #m2H{border-radius:16px 16px 0 0}html.m2-pm #m2F{border-radius:0 0 16px 16px;height:auto}',
     ' html.pm1.m2-pm #m2H{right:108px;top:120px;width:400px}html.pm1.m2-pm #m2F{right:108px;top:172px;height:calc(100% - 192px);width:400px}',
     ' html.pm2.m2-pm #m2H{left:24px;width:calc(100% - 132px);box-sizing:border-box;bottom:calc(42% - 32px)}html.pm2.m2-pm #m2F{left:24px;bottom:20px;height:calc(42% - 52px);width:calc(100% - 132px)}',
     ' html.pm3.m2-pm #m2H{left:24px;top:176px;width:400px}html.pm3.m2-pm #m2F{left:24px;top:228px;height:calc(100% - 248px);width:400px}',
     '}',
     '@media (max-width:820px){',
     ' html.m2-pm .hm-tg,html.m2-pm .hm-p2{display:none!important}',
     ' html.m2-pm #m2H{position:fixed;left:0;right:0;z-index:30;border-radius:18px 18px 0 0;box-shadow:0 -8px 28px rgba(15,23,42,.16)}',
     ' html.m2-pm #m2F{position:fixed;left:0;right:0;z-index:30;width:100%}',
     '}'].join('\n');document.head.appendChild(cs);
    var curD=null;
    var pmTitle=function(){var e=document.getElementById('m2T');if(e)e.textContent='공정관리'+(curD?' · '+curD+'동':'')};
    var pmIns=function(){if(!desk.matches){HM.inset({m:1});return}HM.inset(PM==1?{r:496,l:110}:PM==3?{l:412}:{r:84,b:Math.round(hm.clientHeight*.42)+30})};
    var placePm=function(){if(!F)return;if(desk.matches){F.style.cssText='';H.style.cssText='';return}
      var tb=document.getElementById('tabbar'),th=tb?tb.offsetHeight:0,hh=Math.round(innerHeight*.46);F.style.cssText='';H.style.cssText='';F.style.bottom=th+'px';F.style.height=(hh-48)+'px';F.style.top='auto';H.style.bottom=(th+hh-48)+'px'};
    var hooked=false;
    setMode=function(m){st.mode=m;paint();
      if(m==='pm'){frame().then(function(){var d=F.contentDocument;d.documentElement.classList.add('p');
          if(!hooked){hooked=true;var ds=d.getElementById('dongs');if(ds)ds.addEventListener('click',function(e){var b=e.target.closest('[data-d]');if(b){curD=b.dataset.d;pmTitle()}})}
          if(!curD){var b=d.querySelector('#dongs [data-d]');if(b){curD=b.dataset.d;b.click()}}else{var c=d.querySelector('#dongs [data-d="'+curD+'"]');if(c)c.click()}
          d.scrollingElement.scrollTop=0;pmTitle();if(pend){var x=pend;pend=null;x()}});
        R.classList.remove('m2-panel','m2-full');R.classList.add('m2-pm');H.classList.add('hm-c');F.classList.add('hm-c');pmTitle();placePm();pmIns()}
      else{R.classList.remove('m2-pm','m2-full','m2-panel');HM.inset(HM.base||{});HM.refit()}};
    closePanel=function(){if(R.classList.contains('m2-pm'))setMode('now');else R.classList.remove('m2-panel')};
    openPanel=function(id){curD=id;if(st.mode!=='pm')setMode('pm');else frame().then(function(){var b=F.contentDocument.querySelector('#dongs [data-d="'+id+'"]');if(b)b.click();pmTitle()})};
    tool=function(t){pend=function(){setTimeout(function(){var d=F.contentDocument,el=d.getElementById(t);if(!el)return;if(t==='asOf'){el.focus();try{el.showPicker()}catch(x){}}else el.click()},300)};
      if(st.mode!=='pm')setMode('pm');else if(F&&F.contentDocument&&F.contentDocument.getElementById('dongs')){var x=pend;pend=null;x()}};
    addEventListener('resize',function(){if(R.classList.contains('m2-pm')){placePm();pmIns()}});
    if(Q.has('pm'))setTimeout(function(){setMode('pm')},400);
  }
  HM.onTag=openPanel;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
