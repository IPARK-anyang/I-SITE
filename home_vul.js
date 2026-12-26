/* 홈 취약근로자: 동마다 작업자 모형 한 명 + 인원, 오른쪽 위 버튼을 누르면 명단.
   자료는 3D 서버 home 의 work.vul = [{t:직종, org:회사, n:인원, at:[[동,[층]]]}] (이름 없음). null 이면 아직 출역 집계 전.
   동별 인원 = 한 직종 인원을 그날 작업하는 동에 고르게 나눈 수. 남는 사람은 작업 인원이 많은 동부터 */
(function(){
var G=[],DATA,PPL={},go=null;
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var nm=function(o){return esc(String(o||'').replace(/\(주\)|㈜|주식회사/g,'').trim())},jb=function(t){return esc(t).replace(/시스템(?=서포트)/,'시스템<wbr>').replace(/-/,'-<wbr>')};
function fls(a){var f=function(L,p){if(!L.length)return '';L.sort(function(x,y){return x-y});var run=L.every(function(v,i){return !i||v-L[i-1]===1});return p+(L.length>2&&run||L.length===2&&run?L[0]+'~'+p+L[L.length-1]:L.join('·'+p))+'층'};
 return [f(a.filter(function(v){return v<0}).map(function(v){return -v}),'B'),f(a.filter(function(v){return v>0}),'')].filter(Boolean).join('·')}
var pc=function(a){return '<i>'+a[0]+'동</i> <i>'+fls(a[1])+'</i>'};
function split(list){var tot={};return(list||[]).map(function(g){
  var at=(g.at||[]).filter(function(a){return HX.DMAP[a[0]]}),sp=at.map(function(){return Math.floor(g.n/at.length)}),left=at.length?g.n%at.length:0;
  at.map(function(a,i){return i}).sort(function(i,j){return (tot[at[i][0]]||0)/Math.max(1,PPL[at[i][0]]||0)-(tot[at[j][0]]||0)/Math.max(1,PPL[at[j][0]]||0)||(PPL[at[j][0]]||0)-(PPL[at[i][0]]||0)}).slice(0,left).forEach(function(i){sp[i]++});
  at.forEach(function(a,i){tot[a[0]]=(tot[a[0]]||0)+sp[i]});return{t:g.t,org:g.org,n:g.n,at:at,sp:sp}})}
function rowsOf(id){return G.map(function(g){var n=0,at=[];g.at.forEach(function(a,i){if(a[0]===id){n+=g.sp[i];at.push(a)}});return{t:g.t,org:g.org,n:n,at:at}}).filter(function(g){return g.n})}
function num(id){return rowsOf(id).reduce(function(s,g){return s+g.n},0)}
window.HVUL=function(v,ppl){DATA=v;PPL=ppl||{};if(go)go()};
/* 자료가 이 파일보다 먼저 왔을 때 */
if(window.__vul){DATA=__vul[0];PPL=__vul[1]||{}}
function start(){
 if(!window.HX||!window.HM||!document.getElementById('m2c'))return setTimeout(start,80);
 var R=document.documentElement,hm=document.getElementById('hm'),tags=document.getElementById('hmTags'),stg=document.getElementById('hmStage'),side=hm.querySelector('.hm-side'),wxb=hm.querySelector('.hm-wx'),lg=hm.querySelector('.hm-lg'),X=HX,T=X.THREE,MQ=matchMedia('(min-width:821px)');
 var el=function(t,id,c,h){var e=document.createElement(t);if(id)e.id=id;if(c)e.className=c;e.innerHTML=h||'';return e};
 var S=el('button','vP','hm-c','<svg viewBox="0 0 16 24" aria-hidden="true"><path class="d" d="M4 23v-6h3.4v6zM8.6 23v-6H12v6z"/><rect x="2" y="10" width="12" height="9" rx="4" class="a"/><rect x="2" y="14" width="12" height="2" class="w"/><circle cx="8" cy="6.6" r="3" class="s"/><path d="M3.6 6a4.4 4.4 0 0 1 8.8 0h1v1.4H2.6V6z" class="a"/></svg><span>취약근로자</span><b>-</b>');
 S.type='button';S.disabled=true;hm.querySelector('.hm-tr').appendChild(S);
 S.onclick=function(){pop('취약근로자 '+S.lastChild.textContent,G)};
 var H=el('div','vH');stg.insertBefore(H,tags);H.onclick=function(e){var b=e.target.closest('button');if(b)pop(b.dataset.id+'동 취약근로자 '+num(b.dataset.id)+'명',rowsOf(b.dataset.id))};
 /* 명단 */
 var M=el('div','vM','hm-modal','<div class="in" role="dialog" aria-modal="true"></div>'),shut=function(){M.hidden=true};M.hidden=true;document.body.appendChild(M);
 function pop(h,L){M.firstChild.innerHTML='<div class="v-hd"><h3>'+h+'</h3><button type="button" class="v-x" aria-label="닫기">✕</button></div><div class="v-sc"><table class="v-t"><thead><tr><th>직종</th><th>회사</th><th>위치</th><th>인원</th></tr></thead><tbody>'+
   L.map(function(g){return '<tr><td>'+jb(g.t)+'</td><td>'+nm(g.org)+'</td><td>'+(g.at.length?g.at.map(pc).join('<br>'):'위치 미정')+'</td><td>'+g.n+'명</td></tr>'}).join('')+'</tbody></table></div><a class="v-go" href="#health">근로자 건강관리 열기</a>';
  M.hidden=false;M.querySelector('.v-x').onclick=M.querySelector('.v-go').onclick=shut;
  M.querySelectorAll('td').forEach(function(d){for(var f=13;f>10&&d.scrollWidth>d.clientWidth;)d.style.fontSize=--f+'px'})}
 M.onclick=function(e){if(e.target===M)shut()};addEventListener('keydown',function(e){if(e.key==='Escape')shut()});
 /* 작업자 모형 */
 var OB=new T.Group(),SP=[],KEY='',NEXT=0;X.scene.add(OB);
 function mat(c){return new T.ShaderMaterial({transparent:true,uniforms:{c:{value:new T.Color(c)}},vertexShader:'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader:'uniform vec3 c;varying vec3 n;void main(){vec3 m=normalize(n);float d=max(dot(m,normalize(vec3(-.45,.75,.55))),0.0);vec3 k=c*(.62+.46*d)+vec3(.10)*pow(d,12.0);gl_FragColor=vec4(k,1.0);\n#include <colorspace_fragment>\n}'})}
 var GE={leg:new T.CapsuleGeometry(.95,3.6,6,14),body:new T.CapsuleGeometry(2.15,3.1,8,20),arm:new T.CapsuleGeometry(.75,3.4,6,12),head:new T.SphereGeometry(1.65,20,16),hat:new T.SphereGeometry(2.05,24,12,0,Math.PI*2,0,Math.PI/2),brim:new T.CylinderGeometry(2.55,2.55,.35,28),belt:new T.CylinderGeometry(2.24,2.24,.75,24),disc:new T.CircleGeometry(1,48)};
 var MT={c:mat('#E9765A'),d:mat('#33435A'),w:mat('#FFFFFF'),g:mat('#DCE3EC'),s:mat('#F1C7A3'),sh:new T.MeshBasicMaterial({color:'#0F172A',transparent:true,opacity:.16,depthWrite:false,depthTest:false})};
 /* 건물에 가리지 않게: 작업자를 그리기 직전에 깊이를 비움 */
 var CLR=new T.Mesh(GE.head,new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,transparent:true}));CLR.renderOrder=50;CLR.frustumCulled=false;CLR.onBeforeRender=function(r){r.state.buffers.depth.setMask(true);r.clearDepth()};
 function put(g,ge,m,x,y,z,rz){var o=new T.Mesh(ge,m);o.position.set(x,y,z||0);if(rz)o.rotation.z=rz;o.renderOrder=52;o.frustumCulled=false;g.add(o)}
 function worker(){var g=new T.Group();put(g,GE.leg,MT.d,-1.15,2.75);put(g,GE.leg,MT.d,1.15,2.75);put(g,GE.body,MT.c,0,8.1);put(g,GE.belt,MT.w,0,7.7);put(g,GE.arm,MT.g,-2.95,8.3,0,-.22);put(g,GE.arm,MT.g,2.95,8.3,0,.22);put(g,GE.head,MT.s,0,13);put(g,GE.hat,MT.c,0,13.5);put(g,GE.brim,MT.c,0,13.5,.35);
  var sh=new T.Mesh(GE.disc,MT.sh);sh.rotation.x=-Math.PI/2;sh.position.y=.2;sh.scale.set(6.8,4.2,1);sh.renderOrder=51;g.add(sh);g.userData.sh=sh;return g}
 go=function(){var ok=DATA&&typeof DATA==='object',all=ok?DATA.reduce(function(s,g){return s+g.n},0):0,b=S.lastChild;G=ok?split(DATA):[];
  b.textContent=ok?all+'명':DATA===null?'집계 전':'-';b.className=ok?'':'t';S.disabled=!all;
  OB.clear();SP=[];H.innerHTML='';KEY='';
  Object.keys(X.DMAP).forEach(function(id){var n=num(id);if(!n)return;var h=worker(),e=document.createElement('button');e.type='button';e.dataset.id=id;e.setAttribute('aria-label',id+'동 취약근로자 '+n+'명');e.innerHTML='<span>'+n+'명</span>';H.appendChild(e);OB.add(h);SP.push([h,id,X.vUnits(id,1),e])});
  if(SP.length)OB.add(CLR);lay();step()};
 /* 보는 쪽으로 건물 앞에 세움(위에서 볼 때는 눕힘). 시점이 멈추면 이름표 · 옆 사람과 안 겹치는 자리와 숫자 방향을 고름 */
 var DV=new T.Vector3(),V3=new T.Vector3();
 function at(h,x,y,z){V3.set(x,y,z).applyMatrix4(h.matrixWorld);return X.proj(V3.x,V3.y,V3.z)}
 function step(){
  if(!SP.length)return;var E=X.cam.matrixWorld.elements,P=X.cam.projectionMatrix.elements,k=[E[0],E[5],E[12],E[13],E[14],stg.clientWidth,stg.clientHeight,P[0],P[5]].map(function(v){return v.toFixed(2)}).join()+P[8].toFixed(3)+P[9].toFixed(3),now=performance.now();
  var mv=k!==KEY;if(!mv&&now<NEXT)return;KEY=k;NEXT=now+300;
  X.cam.getWorldDirection(DV);var top=DV.y<-.8,q=top?new T.Vector2(-E[4],-E[6]):new T.Vector2(-DV.x,-DV.z);if(q.length()<.01)q.set(0,1);q.normalize();
  var u=[q.x,q.y],v=[-q.y,q.x],PC=MQ.matches,o=PC?[6,-24]:[4,-22],USED=[];
  if(!mv){var sr=stg.getBoundingClientRect();tags.querySelectorAll('.hm-tg').forEach(function(t){if(t.style.opacity==='0')return;var r=t.firstChild.getBoundingClientRect();USED.push([r.left-sr.left-3,r.top-sr.top-3,r.right-sr.left+3,r.bottom-sr.top+3])})}
  var cost=function(b){var s=0;USED.forEach(function(t){s+=Math.max(0,Math.min(b[2],t[2])-Math.max(b[0],t[0]))*Math.max(0,Math.min(b[3],t[3])-Math.max(b[1],t[1]))});if(b[0]<4)s+=(4-b[0])*20;if(b[2]>stg.clientWidth-4)s+=(b[2]-stg.clientWidth+4)*20;return s};
  /* 자리 후보: [앞쪽 거리, 옆쪽 거리] */
  var C=top?[[16,0],[0,16],[0,-16],[24,0],[0,24],[0,-24],[13,13],[13,-13],[-26,0],[34,0],[0,34],[0,-34],[24,20],[24,-20],[-18,18],[-18,-18],[-36,0],[0,0]]:[[0,0],[0,5],[0,-5],[0,10],[0,-10],[0,16],[0,-16],[6,8],[6,-8],[0,22],[0,-22],[0,28],[0,-28]];
  if(top&&!PC)[20,28,36,44].forEach(function(r){for(var i=0;i<12;i++){var g=i*Math.PI/6;C.push([Math.cos(g)*r,Math.sin(g)*r])}});
  SP.forEach(function(p){var h=p[0],c=X.DMAP[p[1]].c,m=0,w=p[3].firstChild.offsetWidth||30,top0=p[6]!==top;if(top0){p[6]=top;p[4]=0}
   h.scale.setScalar(PC?1:top?1.1:1.35);h.userData.sh.visible=!top;
   if(top)h.quaternion.copy(X.cam.quaternion);else{h.rotation.set(0,Math.atan2(q.x,q.y),0);m=-1e9;p[2].forEach(function(b){m=Math.max(m,(b.x-c.x)*q.x+(b.z-c.z)*q.y+Math.max(b.w,b.d)/2)});m+=5}
   var set=function(i){var a=C[i][0]+m,b=C[i][1];h.position.set(c.x+u[0]*a+v[0]*b,0,c.z+u[1]*a+v[1]*b);h.updateMatrixWorld()};
   if(!mv){var best=null,L=[p[4]||0];C.forEach(function(_,i){L.push(i)});L.forEach(function(i){if(best&&best[0]===0)return;set(i);var r=at(h,0,8,0),a=at(h,0,16,0),f=at(h,0,0,0),B=[r[0]-9,Math.min(a[1],f[1]),r[0]+9,Math.max(a[1],f[1])],R1=[r[0]+o[0],r[1]+o[1],r[0]+o[0]+w,r[1]+o[1]+20],L1=[r[0]-o[0]-w,R1[1],r[0]-o[0],R1[3]],cr=cost(R1),cl=cr?cost(L1):1e9,s=cost(B)+Math.min(cr,cl);if(!best||s<best[0])best=[s,i,cl<cr,B,cl<cr?L1:R1]});
    p[4]=best[1];p[3].classList.toggle('l',best[2]);USED.push(best[3],best[4])}
   set(p[4]||0);var r=at(h,0,8,0);p[3].style.left=r[0]+'px';p[3].style.top=r[1]+'px'})}
 /* 칸 너비를 16의 배수로 */
 function snap(){var PC=MQ.matches;[wxb,lg,side].forEach(function(e){e.style.minWidth='';if(e===side)e.style.width=e.style.transform=e.style.left='';if(!e.offsetWidth||(e===side&&!PC))return;
   if(e===side){e.style.transform='none';e.style.left='0'}var w=Math.ceil(e.getBoundingClientRect().width/16-.01)*16;if(e===side){var W=hm.clientWidth;w=Math.min(w,Math.floor((W-32)/16)*16);e.style.width=w+'px';e.style.left='calc(50% - '+(W/2-Math.round((W-w)/32)*16)+'px)'}else e.style.minWidth=w+'px'})}
 function lay(){snap();HM.base=MQ.matches?{b:128}:{};if(R.classList.contains('m2-pm'))HM.refit();else HM.inset(HM.base);KEY=''}window.HVLAY=lay;
 new MutationObserver(lay).observe(document.getElementById('hmWv'),{childList:true});new MutationObserver(lay).observe(document.getElementById('hmAtt'),{childList:true});
 addEventListener('resize',lay);if(document.fonts)document.fonts.ready.then(lay);setTimeout(lay,1500);addEventListener('hashchange',function(){setTimeout(lay,60)});
 /* 매 화면마다: 작업자 자리 · 이름표가 양옆으로 잘리지 않게 */
 window.VTICK=function(){step();var sw=stg.clientWidth;tags.querySelectorAll('.hm-tg').forEach(function(g){var p=g.firstChild,x=parseFloat(g.style.left)||0,w=p.offsetWidth/2,dx=Math.round(Math.max(0,8-(x-w))+Math.min(0,sw-8-(x+w))),t=dx?'translateX('+dx+'px)':'';if(p.style.transform!==t)p.style.transform=t})};
 go();
}
start();
})();