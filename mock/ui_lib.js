/* © 2026 정희선 · I-SITE 공통 화면 부품 — 탭바 · 입력 검사 · 저장 잠금 · 오류 · 오프라인 · 사진 자리 · 터치 영역 */
(function(){
if(window.ISUI)return;
var D=document,R=D.documentElement;
/* 스프링 곡선 (감쇠 진동을 점으로 찍음) */
var SP='linear('+(function(){var a=[],z=.62,w=13,wd=w*Math.sqrt(1-z*z);for(var i=0;i<=32;i++){var t=i/32*.7;a.push(i===32?1:+(1-Math.exp(-z*w*t)*(Math.cos(wd*t)+z*w/wd*Math.sin(wd*t))).toFixed(3))}return a.join(',')})()+')';
var css=`
/* 탭바 */
.is-tb{--tbs:.55s cubic-bezier(.34,1.4,.64,1);display:flex!important;align-items:flex-start;position:fixed;left:0;right:0;bottom:0;box-sizing:border-box;height:calc(64px + env(safe-area-inset-bottom,0px))!important;padding:8px 8px env(safe-area-inset-bottom,0px)!important;overflow:hidden}
@supports (transition-timing-function:linear(0,1)){.is-tb{--tbs:.7s ${SP}}}
@media (min-width:821px){.is-tb.is-m{display:none!important}}
.is-tb a{position:relative;z-index:1;flex:none!important;display:flex!important;flex-direction:row!important;align-items:center;justify-content:center;gap:0!important;height:48px;min-width:0;padding:0!important;color:#64748B;text-decoration:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:width var(--tbs),color .2s}
.is-tb a[hidden]{display:none!important}
.is-tb a.on{color:#64748B}
.is-tb a.is-on{color:#1E3A5F}
.is-tb .tb-in{display:flex;align-items:center;justify-content:center;min-width:0;max-width:100%;transition:transform .18s ease-out}
.is-tb a.is-press .tb-in{transform:scale(.95);transition-duration:.08s}
.is-tb .tb-ic{position:relative;flex:none;width:24px;height:24px}
.is-tb .tb-ic svg{position:absolute;inset:0;width:24px;height:24px;margin:0;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.is-tb .tb-ic .f{clip-path:inset(100% 0 0 0);transition:clip-path .32s ease-out}
.is-tb .is-on .tb-ic .f{clip-path:inset(0 0 0 0)}
.is-tb .f .s{fill:currentColor}.is-tb .f .w{fill:none;stroke:#fff}
.is-tb .is-on .tb-ic{animation:tbpop .45s ease-out}@keyframes tbpop{40%{transform:scale(1.14) rotate(-4deg)}}
.is-tb .tb-lb{display:block;max-width:0;margin-left:0;opacity:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:14px;line-height:24px;font-weight:700;transition:max-width var(--tbs),margin var(--tbs),opacity .2s}
.is-tb .is-on .tb-lb{margin-left:8px;opacity:1;transition:max-width var(--tbs),margin var(--tbs),opacity .25s .1s}
.is-tb .tb-id{position:absolute;z-index:0;left:0;top:8px;height:48px;width:0;border-radius:24px;background:rgba(30,58,95,.1);box-shadow:0 0 16px rgba(30,58,95,.26);transition:transform var(--tbs),width var(--tbs);will-change:transform}
.is-tb a:focus-visible{outline:2px solid #1E3A5F;outline-offset:-2px;border-radius:24px}
/* 말줄임 (휴대폰만) · 누르면 전체 글 */
@media (max-width:640px){.is-el{overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;min-width:0;max-width:100%}}
.is-full{position:fixed;z-index:99990;max-width:calc(100vw - 32px);padding:16px;border-radius:16px;background:#0F172A;color:#fff;font:600 14px/24px Pretendard,sans-serif;word-break:keep-all;overflow-wrap:anywhere;box-shadow:0 8px 24px rgba(15,23,42,.24)}
/* 입력 검사 */
.is-bad{border-color:#DC2626!important;box-shadow:0 0 0 1px #DC2626!important}
.is-msg{display:block;margin-top:8px;font-size:13px;line-height:16px;font-weight:600;color:#B91C1C}.is-msg:empty{display:none}
/* 저장 중 */
.is-busy{position:relative;cursor:progress!important;pointer-events:none}
.is-busy,.is-busy>*{color:transparent!important}
.is-busy::after{content:attr(data-busy);position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding-left:24px;color:var(--bc,#fff);white-space:nowrap}
.is-busy::before{content:"";position:absolute;left:calc(50% - 40px);top:calc(50% - 8px);width:16px;height:16px;box-sizing:border-box;border-radius:50%;border:2px solid var(--bc,#fff);border-top-color:transparent;animation:isspin .8s linear infinite}
@keyframes isspin{to{transform:rotate(1turn)}}
/* 잠긴 이유 */
.is-why{display:block;min-height:16px;margin-top:8px;font-size:13px;line-height:16px;font-weight:600;color:#475569;text-align:center}
/* 사진 자리 */
.is-ph{position:relative;display:block;overflow:hidden;border-radius:8px;background:#E8EDF3;aspect-ratio:var(--ar,4/3)}
.is-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .25s}.is-ph.is-ok img{opacity:1}
.is-ph:not(.is-ok):not(.is-no)::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.6),transparent);animation:isph 1.4s infinite}
@keyframes isph{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
/* 터치 영역 */
.is-hit{position:relative}.is-hit::before{content:"";position:absolute;left:50%;top:50%;width:max(100%,44px);height:max(100%,44px);transform:translate(-50%,-50%)}
/* 오류 */
.is-err{display:flex;align-items:center;gap:16px;padding:16px;border-radius:16px;background:#FEF2F2;font-family:Pretendard,sans-serif;text-align:left}
.is-err div{flex:1;min-width:0}.is-err b{display:block;font-size:15px;line-height:24px;font-weight:800;color:#0F172A}.is-err span{display:block;font-size:13px;line-height:16px;font-weight:600;color:#475569;word-break:keep-all}
.is-err button,.is-net button{flex:none;height:48px;padding:0 16px;border:0;border-radius:24px;background:#1E3A5F;color:#fff;font:700 14px/16px Pretendard,sans-serif;white-space:nowrap;cursor:pointer}
/* 오프라인: 끊긴 곳만 */
.is-off{position:relative}
.is-off>*:not(.is-net){filter:grayscale(1);opacity:.45;pointer-events:none;transition:opacity .2s}
.is-net{display:flex;align-items:center;justify-content:space-between;gap:8px;max-width:360px;margin:16px auto 0;padding:8px 8px 8px 16px;border-radius:32px;background:#fff;box-shadow:0 0 0 1px rgba(15,23,42,.08),0 8px 24px rgba(15,23,42,.16);font:700 14px/16px Pretendard,sans-serif;color:#0F172A;white-space:nowrap}
.is-net.over{position:absolute;z-index:4;left:16px;right:16px;bottom:16px;margin:0 auto}:isno .3s}@keyframes isno{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.is-net.mini{position:absolute;z-index:4;inset:0;margin:0;max-width:none;padding:0 16px;justify-content:center;border-radius:inherit;font-size:13px;box-shadow:none;background:rgba(255,255,255,.92)}.is-net.mini button{display:none}
@media (prefers-reduced-motion:reduce){.is-tb,.is-tb *,.is-net,.is-ph::after{transition-duration:.01s!important;animation-duration:.01s!important}}
`;
var st=D.createElement('style');st.id='isite-ui';st.textContent=css;(D.head||R).appendChild(st);
var mob=function(){return innerWidth<=640};

/* ---------- 탭바 ---------- */
/* 채운 아이콘에서 흰 선으로 남길 안쪽 획 */
var INNER=/^(M7 11\.5|M12 7v5|M7\.2 15|M9 14h6|M12 16v|M9\.5 13\.5|M4 7\.5|M12 12v|M8 8h|M8 12h|M8 16h|M4 9\.3|M4 14\.7|M9\.3 4|M14\.7 4|m9 14|M14 3v|M14\.5 1|M6\.3 16)/;
function tabbar(nav,o){o=o||{};if(nav._tb)return nav._tb;
 var L=[].slice.call(nav.children);
 L.forEach(function(a){var s=a.querySelector('svg'),t=a.textContent.trim(),f=s.cloneNode(true);f.setAttribute('class','f');
  [].forEach.call(f.children,function(e){var d=e.getAttribute('d')||'',w=INNER.test(d)||(e.tagName==='circle'&&e.getAttribute('r')==='2');e.setAttribute('class',w?'w':(e.tagName!=='path'||/z/i.test(d))?'s':'')});
  var n=D.createElement('span'),i=D.createElement('span'),l=D.createElement('span');n.className='tb-in';i.className='tb-ic';l.className='tb-lb';l.textContent=t;i.appendChild(s);i.appendChild(f);n.appendChild(i);n.appendChild(l);a.innerHTML='';a.appendChild(n);a.setAttribute('aria-label',t);
  a.addEventListener('pointerdown',function(){a.classList.add('is-press')});
  ['pointerup','pointercancel','pointerleave'].forEach(function(k){a.addEventListener(k,function(){setTimeout(function(){a.classList.remove('is-press')},90)})})});
 var id=D.createElement('span');id.className='tb-id';nav.insertBefore(id,nav.firstChild);nav.classList.add('is-tb','is-m');
 var first=true;
 function lay(){if(!nav.offsetWidth)return;
  var more=L[L.length-1],cur=L.filter(function(a){return a.classList.contains('on')&&a!==more})[0]||L[0],vis=L.slice(0,4);if(vis.indexOf(cur)<0)vis[3]=cur;vis.push(more);
  L.forEach(function(a){a.hidden=vis.indexOf(a)<0;a.style.order=vis.indexOf(a)});
  var sel=o.open&&o.open()?more:cur,W=nav.clientWidth-16,k=vis.length,lb=sel.querySelector('.tb-lb'),c=D.createElement('span');
  c.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;font:700 14px/24px '+getComputedStyle(lb).fontFamily+';letter-spacing:'+getComputedStyle(lb).letterSpacing;c.textContent=lb.textContent;nav.appendChild(c);var tw=Math.ceil(c.getBoundingClientRect().width)+1;c.remove();
  var sw=Math.min(24+8+tw+32,W-48*(k-1)),ow=(W-sw)/(k-1);
  if(first)nav.style.setProperty('--tbs','0s');
  L.forEach(function(a){var s=a===sel;a.classList.toggle('is-on',s);if(s)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');a.style.width=(s?sw:ow)+'px';a.querySelector('.tb-lb').style.maxWidth=s?(sw-64)+'px':'0px'});
  id.style.width=sw+'px';id.style.transform='translateX('+(8+vis.indexOf(sel)*ow)+'px)';
  if(first){first=false;void nav.offsetWidth;setTimeout(function(){nav.style.removeProperty('--tbs')},60)}}
 nav._tb={lay:lay};addEventListener('resize',lay);if(D.fonts)D.fonts.ready.then(lay);lay();return nav._tb}

/* ---------- 입력 검사: 다음 칸으로 넘어갈 때만 ---------- */
var telRe=/전화|연락처|휴대폰|핸드폰/;
function labelOf(e){var l=e.labels&&e.labels[0];return[e.placeholder,e.name,e.getAttribute('aria-label'),l?l.textContent:''].join(' ')}
function isTel(e){return e.tagName==='INPUT'&&(e.type==='tel'||(e.type==='text'&&telRe.test(labelOf(e))))}
function fmtTel(v){var n=v.replace(/\D/g,''),m=/^(02)(\d{3,4})(\d{4})$/.exec(n)||/^(0\d{2})(\d{3,4})(\d{4})$/.exec(n);return m?m[1]+'-'+m[2]+'-'+m[3]:v}
function check(e){var v=(e.value||'').trim();if(e.required&&!v)return e.dataset.need||'필수 항목 미입력';
 if(v&&isTel(e)&&!/^0\d{8,10}$/.test(v.replace(/[\s-]/g,'')))return'연락처 형식 오류';
 if(v&&e.pattern&&!new RegExp('^(?:'+e.pattern+')$').test(v))return e.dataset.bad||'형식 오류';return''}
function mark(e,m){e.classList.toggle('is-bad',!!m);if(m)e.setAttribute('aria-invalid','true');else e.removeAttribute('aria-invalid');
 var s=e.nextElementSibling;if(!s||!s.classList.contains('is-msg')){if(!m)return;s=D.createElement('span');s.className='is-msg';s.setAttribute('role','alert');e.after(s)}s.textContent=m}
D.addEventListener('focusout',function(ev){var e=ev.target;if(!e.matches||!e.matches('input,select,textarea')||e.type==='file'||!(e.required||e.pattern||isTel(e)))return;
 if(isTel(e)&&e.value){var f=fmtTel(e.value);if(f!==e.value)e.value=f}mark(e,check(e));e.dispatchEvent(new CustomEvent('is-checked',{bubbles:true}))});

/* ---------- 저장 중: 방금 누른 버튼을 끝날 때까지 잠금 ---------- */
var last=null,lastT=0,WR=/저장|등록|제출|올리기|확정|승인|삭제|반영|판독/;
D.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button,.btn');if(b){last=b;lastT=Date.now()}},true);
function busy(b,p){if(!b||b.classList.contains('is-busy'))return p;var was=b.disabled;b.style.setProperty('--bc',getComputedStyle(b).color);b.style.minWidth=b.offsetWidth+'px';if(!b.dataset.busy)b.dataset.busy='저장 중';
 b.classList.add('is-busy');b.disabled=true;b.setAttribute('aria-busy','true');var end=function(){b.classList.remove('is-busy');b.disabled=was;b.style.minWidth='';b.removeAttribute('aria-busy')};p.then(end,end);return p}
function track(p){if(last&&Date.now()-lastT<400&&WR.test(last.textContent))busy(last,p);return p}

/* ---------- 버튼이 잠긴 이유 ---------- */
function why(b,t){var s=b._why;if(!s){s=b._why=D.createElement('span');s.className='is-why';s.id='why'+Math.random().toString(36).slice(2,8);b.after(s);b.setAttribute('aria-describedby',s.id)}s.textContent=t||'';b.disabled=!!t}

/* ---------- 오류: 원인 + 다시 시도 ---------- */
function cause(e){var m=String(e&&e.message||e||'').replace(/^(Exception|Error):\s*/,'');
 if(!online()||/Failed to fetch|NetworkError|Load failed/i.test(m))return'인터넷 연결 끊김';
 if(/time.?out|시간.*초과|deadline/i.test(m))return'서버 응답 지연';
 if(/permission|권한|denied|not authorized/i.test(m))return'접근 권한 없음';
 return m.replace(/claude|클로드|anthropic/gi,'AI')||'서버 응답 지연'}
function error(box,o){var e=box.querySelector(':scope>.is-err');if(e)e.remove();if(!o)return;e=D.createElement('div');e.className='is-err';e.setAttribute('role','alert');
 var t=D.createElement('div'),b=D.createElement('b'),s=D.createElement('span'),g=D.createElement('button');b.textContent=o.title;s.textContent=o.why||cause(o.err);g.type='button';g.textContent='다시 시도';g.onclick=function(){e.remove();o.retry()};
 t.appendChild(b);t.appendChild(s);e.appendChild(t);e.appendChild(g);box.appendChild(e);return e}

/* ---------- 오프라인: 끊긴 곳만 ---------- */
var sim=null,RG=[];function online(){return sim===null?navigator.onLine:!sim}
function region(el,o){var r={el:el,o:o||{}};RG.push(r);paint(r);return r}
function paint(r){var n=r.el.querySelector(':scope>.is-net');
 if(online()){if(n){n.remove();r.el.classList.remove('is-off');if(r.o.retry)r.o.retry()}return}
 if(n)return;r.el.classList.add('is-off');n=D.createElement('div');n.className='is-net'+(r.o.mini?' mini':r.o.over?' over':'');n.setAttribute('role','status');
 n.innerHTML='<span>'+(r.o.mini?'오프라인':'오프라인 · 갱신 불가')+'</span><button type="button">다시 시도</button>';
 n.lastChild.onclick=function(){if(online())return paint(r);n.classList.remove('no');void n.offsetWidth;n.classList.add('no')};r.el.appendChild(n)}
function net(){RG=RG.filter(function(r){return r.el.isConnected});RG.forEach(paint)}
addEventListener('online',net);addEventListener('offline',net);

/* ---------- 저절로 붙는 것 ---------- */
function photo(i){if(i._ph)return;i._ph=1;var b=i.closest('.is-ph'),ok=function(){b.classList.add('is-ok');b.classList.remove('is-no')};if(i.complete&&i.naturalWidth)ok();else{i.addEventListener('load',ok);i.addEventListener('error',function(){b.classList.add('is-no')})}}
function scan(){var q=function(s,f){[].forEach.call(D.querySelectorAll(s),f)};
 q('input',function(e){if(isTel(e)&&e.inputMode!=='numeric'){e.type='tel';e.inputMode='numeric'}});
 q('.is-ph img',photo);
 q('button[data-why]',function(b){if(!b._why)why(b,b.dataset.why)});
 q('button,a.btn,[role=button]',function(b){if(b._hit!==undefined||b.closest('.is-tb'))return;var r=b.getBoundingClientRect();if(!r.width)return;
  b._hit=(r.width<44||r.height<44)&&(!!b.querySelector('svg')||b.textContent.trim().length<=2)&&getComputedStyle(b).position==='static';if(b._hit)b.classList.add('is-hit')})}
var tm;function later(){clearTimeout(tm);tm=setTimeout(scan,120)}
function unfull(){var o=D.querySelector('.is-full');if(o)o.remove()}
D.addEventListener('click',function(e){unfull();var t=e.target.closest&&e.target.closest('.is-el');if(!t||!mob()||t.scrollWidth<=t.clientWidth+1||e.target.closest('button,a,input'))return;
 var f=D.createElement('div');f.className='is-full';f.textContent=t.textContent.trim();D.body.appendChild(f);var r=t.getBoundingClientRect(),y=r.top-f.offsetHeight-8;
 f.style.left=Math.max(16,Math.min(r.left,innerWidth-f.offsetWidth-16))+'px';f.style.top=(y<8?r.bottom+8:y)+'px'});
addEventListener('scroll',unfull,true);
function boot(){scan();new MutationObserver(later).observe(D.body,{childList:true,subtree:true})}
if(D.body)boot();else D.addEventListener('DOMContentLoaded',boot);
window.ISUI={tabbar:tabbar,busy:busy,track:track,why:why,error:error,cause:cause,region:region,online:online,check:check,mark:mark,sim:function(v){sim=v;net()}};
})();
