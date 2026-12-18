/* 홈 + 3D 공정 현황 합치기 시안 (?merge=1~3) — 시안 확인용, 고르면 지움 */
(function(){
if(innerWidth<821)return;var N=+(new URLSearchParams(location.search).get('merge'))||1;if(N<1||N>3)N=1;
var R=document.documentElement;R.classList.add('mg');
var NM=['모드전환','드로어형','포커스형'];
var hs=document.createElement('style');hs.id='mg-hub';hs.textContent=
'html.mg #hm3,html.mg #hmTags,html.mg .hm-lg,html.mg #hmNote{display:none!important}'+
'#mgF{position:absolute;inset:0;width:100%;height:100%;border:0;z-index:1;background:transparent}'+
'html.mg .hm-top,html.mg .hm-side{transition:opacity .2s}'+
'html.mg.mg-full .hm-top,html.mg.mg-full .hm-side,html.mg.mg-full #mgBar{opacity:0;pointer-events:none!important}'+
'#mgBar{position:fixed;left:calc(50% + 116px);top:14px;transform:translateX(-50%);z-index:60;display:flex;align-items:center;gap:4px;padding:5px;border-radius:999px;background:#fff;box-shadow:0 8px 24px rgba(15,23,42,.16);white-space:nowrap;font-family:Pretendard,sans-serif}'+
'#mgBar b{font-size:13px;color:#334155;padding:0 10px 0 12px}'+
'#mgBar button{height:44px;padding:0 16px;border:0;border-radius:999px;background:#F1F5F9;font:600 13.5px Pretendard,sans-serif;color:#334155;cursor:pointer}'+
'#mgBar button.on{background:#0F766E;color:#fff}'+
'@media (max-width:820px){#mgBar{left:50%;top:auto;bottom:12px}#mgBar b{display:none}}';
document.head.appendChild(hs);

function start(){
  var st=document.getElementById('hmStage');if(!st){return setTimeout(start,200)}
  var bar=document.createElement('div');bar.id='mgBar';bar.innerHTML='<b>홈 + 3D 공정 합치기 시안</b>'+NM.map(function(t,i){return '<button type="button" data-n="'+(i+1)+'"'+(i+1==N?' class="on"':'')+'>'+(i+1)+' '+t+'</button>'}).join('');
  bar.onclick=function(e){var b=e.target.closest('button');if(!b)return;var u=new URL(location.href);u.searchParams.set('merge',b.dataset.n);u.hash='#home';location.href=u.toString()};
  document.body.appendChild(bar);
  var f=document.createElement('iframe');f.id='mgF';f.title='3D 공정 현황';f.src='progress/index.html?embed=1&mg='+N;
  st.appendChild(f);
  f.addEventListener('load',function(){try{setup(f.contentWindow,f.contentDocument)}catch(e){console.warn('mg',e)}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();

function setup(w,d){
  var $=function(id){return d.getElementById(id)};
  var H=d.documentElement;H.classList.add('mg','mg'+N);
  var s=d.createElement('style');s.textContent=
  'html.mg .kpi{display:none!important}'+
  'html.mg:not(.full) .app{display:block;height:100vh}'+
  'html.mg:not(.full) header{display:none}'+
  'html.mg:not(.full) .stage{position:fixed;inset:0;background:transparent}'+
  'html.mg:not(.full) aside{display:none}'+
  'html.mg.full header h1{display:none}html.mg.full header{overflow-x:auto;scrollbar-width:none}html.mg.full body{overflow-x:hidden}'+
  'html.mg:not(.full) .views{top:64px;left:24px;right:auto;border-radius:999px;padding:5px}'+
  'html.mg:not(.full) .views button{border-radius:999px;height:34px;padding:0 12px}'+
  'html.mg:not(.full) .dock{display:none}'+
  'html.mg2:not(.full) .dock{display:flex;left:24px;right:auto;bottom:100px;max-width:min(560px,calc(100% - 470px))}'+
  'html.mg.open:not(.full) aside{display:flex;position:fixed;z-index:30;right:16px;top:84px;bottom:100px;width:400px;border-radius:16px;border:0;box-shadow:0 12px 32px rgba(15,23,42,.16);overflow:hidden;animation:mgIn .22s ease-out}'+
  'html.mg3.open:not(.full) aside{top:50%;bottom:auto;height:min(520px,62vh);width:380px;right:32px;transform:translateY(-50%);animation:mgPop .22s ease-out}'+
  'html.mg3:not(.full) aside .p-head,html.mg3:not(.full) #aTop{display:none!important}'+
  '@keyframes mgIn{from{transform:translateX(28px);opacity:0}}'+
  '@keyframes mgPop{from{transform:translateY(-50%) scale(.96);opacity:0}}'+
  '#mgTL{position:fixed;top:64px;z-index:25;display:flex;gap:8px;align-items:center}'+
  'html.mg.full #mgTL{display:none}'+
  '.mgc{display:flex;gap:4px;padding:5px;background:#fff;border-radius:999px;box-shadow:0 6px 18px rgba(15,23,42,.10)}'+
  '.mgc button{height:36px;padding:0 14px;border-radius:999px;font:600 13.5px Pretendard,sans-serif;color:#475569;background:none;border:0;cursor:pointer;white-space:nowrap}'+
  '.mgc button.on{background:#0F766E;color:#fff}.mgc button.ol{box-shadow:inset 0 0 0 1.5px #0F766E;color:#0F766E}'+
  'header .mgc{box-shadow:none;background:#F1F5F9;padding:3px}header .mgc button{height:32px}'+
  '#mgPH{display:none;align-items:center;gap:8px;padding:12px 14px 10px;border-bottom:1px solid #F1F5F9;flex:none}'+
  'html.mg.open:not(.full) #mgPH{display:flex}'+
  '#mgPH>b{font-size:16px;font-weight:800;white-space:nowrap}#mgPH .sp{flex:1}'+
  '#mgPH .btn{height:36px}'+
  '.mgx{width:36px;height:36px;border-radius:999px;background:#F1F5F9;border:0;cursor:pointer;font-size:14px;color:#64748B;flex:none}'+
  '#mgTools{position:fixed;top:112px;z-index:40;background:#fff;border-radius:16px;box-shadow:0 12px 32px rgba(15,23,42,.16);padding:10px;display:none;flex-direction:column;gap:6px;align-items:stretch;min-width:220px}'+
  '#mgTools.on{display:flex}#mgTools>*{justify-content:flex-start;display:flex!important;align-items:center;gap:6px}';
  d.head.appendChild(s);

  var tl=d.createElement('div');tl.id='mgTL';d.body.appendChild(tl);
  function placeTL(){var v=d.querySelector('.views');if(v){var r=v.getBoundingClientRect();tl.style.left=(r.right+8)+'px';var t=$('mgTools');if(t)t.style.left=(r.right+8)+'px'}}
  w.addEventListener('resize',placeTL);setTimeout(placeTL,300);setTimeout(placeTL,1500);

  var aside=d.querySelector('aside');
  var ph=d.createElement('div');ph.id='mgPH';ph.innerHTML='<b id="mgPT"></b><span class="sp"></span>';
  aside.insertBefore(ph,aside.firstChild);
  var x=d.createElement('button');x.className='mgx';x.type='button';x.textContent='✕';x.title='닫기';

  function cur(){var b=d.querySelector('#dongs .on');return b?(b.dataset.d||''):''}
  function full(on){H.classList.toggle('full',on);R.classList.toggle('mg-full',on);if(on)close();setTimeout(function(){w.dispatchEvent(new Event('resize'))},30)}
  function open(){var id=cur();$('mgPT').textContent=id?(N==3?id+'동 · 층별 세대':id+'동'):'';H.classList.add('open');if(N==3&&id){var b=d.querySelector('#dongs [data-d="'+id+'"]');if(b)b.click()}}
  function close(){if(!H.classList.contains('open'))return;H.classList.remove('open');var v=$('vAll');if(v)v.click()}

  if(N==1){
    var sw=d.createElement('div');sw.className='mgc';sw.innerHTML='<button type="button" data-v="0" class="on">현황</button><button type="button" data-v="1">공정관리</button>';
    sw.onclick=function(e){var b=e.target.closest('button');if(!b)return;var on=b.dataset.v=='1';[].forEach.call(sw.children,function(c){c.classList.toggle('on',c===b)});
      if(on){var h=d.querySelector('header');h.insertBefore(sw,h.firstChild)}else{tl.appendChild(sw)}full(on)};
    tl.appendChild(sw);ph.appendChild(x);x.onclick=close;
  }
  if(N==2){
    var tb=d.createElement('div');tb.className='mgc';tb.innerHTML='<button type="button">도구 ▾</button>';tl.appendChild(tb);
    var box=d.createElement('div');box.id='mgTools';d.body.appendChild(box);
    var asOf=$('asOf');[asOf&&asOf.closest('label'),$('syncPill'),$('tradeBtn'),$('csvOut'),$('png'),$('outBtn')].forEach(function(n){if(n)box.appendChild(n)});
    tb.onclick=function(e){e.stopPropagation();box.classList.toggle('on')};
    d.addEventListener('click',function(e){if(!e.target.closest('#mgTools'))box.classList.remove('on')});
    [$('editBtn'),$('defBtn')].forEach(function(n){if(n)ph.appendChild(n)});ph.appendChild(x);x.onclick=close;
  }
  if(N==3){
    var c3=d.createElement('div');c3.className='mgc';c3.innerHTML='<button type="button" data-a="w">작업 보기</button><button type="button" data-a="e" class="ol">편집 시작</button>';tl.appendChild(c3);
    c3.onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.a=='w'){var m=$('wkMore');if(m)m.click()}else{full(true)}};
    var back=d.createElement('div');back.className='mgc';back.innerHTML='<button type="button" class="on">홈 보기로</button>';
    var h=d.querySelector('header');h.insertBefore(back,h.firstChild);back.onclick=function(){full(false);$('vAll').click()};
    var all=d.createElement('button');all.type='button';all.className='btn';all.textContent='전체 보기';ph.appendChild(all);
    all.onclick=function(){close()};
  }

  setTimeout(function(){var v=$('vAll');if(v)v.click()},900);
  /* 3D에서 동(이름표·건물·작업 표시)을 누르면 열기 */
  var before='',ub='';
  d.addEventListener('pointerdown',function(e){before=cur();ub=($('unit')||{}).innerHTML||''},true);
  d.addEventListener('click',function(e){
    if(H.classList.contains('full'))return;
    var t=e.target;
    if(t.closest('.lbl')||t.closest('.wkm')){setTimeout(open,60);return}
    if(t.closest('#c3')&&t.tagName==='CANVAS'){setTimeout(function(){if(cur()!==before||((($('unit')||{}).innerHTML||'')!==ub))open()},80)}
  },true);
}
})();
