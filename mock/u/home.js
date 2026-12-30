/* I-SITE 홈: 3D 현장(투명 건물) · 오늘 숫자 · 부서. 자료는 3D 서버의 home (이름 없음, 권한은 서버가 확인) */
import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const $=s=>document.querySelector(s);
if($('#hx')){

const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const C={bg:'#A0B119',ink:'#A0B113',sub:'#A0B115',main:'#A0B1FD',tower:'#A0B120',slab:'#A0B121',ground:'#A0B122',vul:'#A0B11D'};
const DEPT=[['health','보건'],['safe','안전'],['quality','품질'],['gongmu','공무'],['build','건축'],['cash','출납'],['manage','관리'],['partner','협력회사']];
const progs=n=>{const g=GROUPS.find(x=>x.name===n);return g?g.ids:[]};
/* ---------- 3D : 동 배치 ---------- */
const BASE={101:3,102:3,103:3,104:3,201:4,202:4,203:4,204:4};   /* 지하 층수 */
const R=(a,b,c,d,u,x)=>({cx:(a+c)/2,cy:(b+d)/2,w:c-a,d:d-b,rot:0,u,x:x||((c-a)>=(d-b)?'w':'d')}),RR=(cx,cy,w,d,rot,u)=>({cx,cy,w,d,rot,u,x:'w'}),RV=(...a)=>Object.assign(R(...a),{rev:1}),U=(top,bot,skip)=>({top,bot,skip:skip||[]}),S5=[18,19];
const DG=[['101',[R(235,505,272,612,[U(28,2),U(28,2),U(25,2)]),RV(165,615,272,680,[U(25,2),U(25,2),U(24,2)],'w')]],['102',[RR(241,189,94,47,50,[U(27,3),U(27,3)]),R(217,246,243,315,[U(27,4)]),R(200,315,245,480,[U(20,4),U(20,4)])]],['103',[R(390,160,540,210,[U(27,2),U(27,2)])]],['104',[RV(400,637,540,697,[U(29,2),U(29,1),U(29,1),U(29,2)])]],['201',[R(655,522,705,655,[U(27,2),U(27,2),U(27,2),U(27,2)]),RV(590,655,660,700,[U(27,2),U(27,2)],'w')]],['202',[R(589,174,730,212,[U(35,4,S5),U(35,4,S5)]),RR(790,182,105,52,44,[U(35,4,S5),U(35,4,S5)]),R(751,240,793,312,[U(35,4,S5)])]],['203',[R(945,400,995,565,[U(28,4),U(28,4)])]],['204',[R(935,625,995,700,[U(28,4)]),RV(852,700,1000,750,[U(28,4),U(26,3)],'w')]]];
const PX=.1847,FH=2.9,inst=[],DM={};
DG.forEach(([id,bl])=>{const d=DM[id]={id,un:[],top:0};bl.forEach(b=>{const th=b.rot*Math.PI/180,cs=Math.cos(th),sn=Math.sin(th),L=b.x==='w'?b.w:b.d,n=b.u.length;b.u.forEach((u,i)=>{const o=-L/2+L/n*((b.rev?n-1-i:i)+.5),ox=b.x==='w'?o:0,oy=b.x==='w'?0:o,x=(b.cx+ox*cs-oy*sn-600)*PX,z=(b.cy+ox*sn+oy*cs-440)*PX,w=(b.x==='w'?L/n:b.w)*PX,dp=(b.x==='w'?b.d:L/n)*PX;
 d.un.push({x,z,w,d:dp,r:-th,top:u.top});d.top=Math.max(d.top,u.top);for(let f=1;f<=BASE[id];f++)inst.push({id,f:-f,vd:false,x,z,w:w-.4,d:dp-.4,r:-th,y:(.5-f)*FH-1.2});for(let f=1;f<=u.top;f++)inst.push({id,f,vd:f<u.bot||u.skip.includes(f),x,z,w:w-.4,d:dp-.4,r:-th,y:(f-.5)*FH})})});
 d.x=d.un.reduce((s,u)=>s+u.x,0)/d.un.length;d.z=d.un.reduce((s,u)=>s+u.z,0)/d.un.length});
const host=$('#hxGl'),rn=new T.WebGLRenderer({antialias:true,alpha:true});rn.setPixelRatio(Math.min(devicePixelRatio,2));rn.shadowMap.enabled=true;rn.shadowMap.type=T.PCFSoftShadowMap;host.append(rn.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(28,1,1,3000);sc.add(new T.HemisphereLight(0xffffff,0xf2f2f2,2.7));const sun=new T.DirectionalLight(0xffffff,1.15);sun.position.set(-120,220,90);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-160,right:160,top:160,bottom:-160,near:10,far:600});sun.shadow.bias=-.0004;sun.shadow.normalBias=.4;sc.add(sun);
const box=new T.BoxGeometry(1,1,1),YA=new T.Vector3(0,1,0),M4=new T.Matrix4(),Q=new T.Quaternion(),P=new T.Vector3(),S=new T.Vector3(),mt=(o)=>new T.MeshStandardMaterial({roughness:.85,...o});
const plate=new T.Mesh(new T.BoxGeometry(1020*PX,1,675*PX),mt({}));plate.position.set((520-600)*PX,-.5,(432.5-440)*PX);plate.receiveShadow=true;sc.add(plate);
const mx=(o,gw,h,y)=>M4.compose(P.set(o.x,y??o.y,o.z),Q.setFromAxisAngle(YA,o.r),S.set(o.w+gw,h,o.d+gw));
const solid=new T.InstancedMesh(box,mt({}),inst.length);solid.castShadow=solid.receiveShadow=true;solid.frustumCulled=false;sc.add(solid);
const ghost=new T.InstancedMesh(box,mt({transparent:true,opacity:.13,depthWrite:false}),inst.length);ghost.frustumCulled=false;sc.add(ghost);
const G=new T.Group();sc.add(G);let face=[];
const GE={leg:new T.CapsuleGeometry(.95,3.6,4,10),body:new T.CapsuleGeometry(2.15,3.1,6,16),arm:new T.CapsuleGeometry(.75,3.4,4,10),head:new T.SphereGeometry(1.65,16,12),hat:new T.SphereGeometry(2.1,20,10,0,Math.PI*2,0,Math.PI/2),brim:new T.CylinderGeometry(2.6,2.6,.35,24),ball:new T.SphereGeometry(1.7,20,14)};
const PARTS=[['leg',-1.15,2.75,0,'d'],['leg',1.15,2.75,0,'d'],['body',0,8.1,0,'b'],['arm',-2.95,8.3,-.22,'b'],['arm',2.95,8.3,.22,'b'],['head',0,13,0,'s'],['hat',0,13.5,0,'h'],['brim',0,13.5,0,'h']];
/* 사람 모형 여러 명을 한꺼번에. list = [x,y,z,크기] */
function crowd(list,b,h){const c={d:'#3A4048',b,s:'#F0C6A4',h},ob=new T.Object3D();PARTS.forEach(p=>{const m=new T.InstancedMesh(GE[p[0]],mt({color:c[p[4]],roughness:.6}),list.length);m.castShadow=true;m.frustumCulled=false;m.userData.sp=[p,list];G.add(m)});
 face.push(yaw=>G.children.forEach(m=>{const s=m.userData.sp;if(!s||s[1]!==list)return;const p=s[0];list.forEach((f,i)=>{const k=f[3];ob.position.set(f[0]+Math.cos(yaw)*p[1]*k,f[1]+p[2]*k,f[2]-Math.sin(yaw)*p[1]*k);ob.rotation.set(0,yaw,0);ob.rotateZ(p[3]);ob.scale.setScalar(k);ob.updateMatrix();m.setMatrixAt(i,ob.matrix)});m.instanceMatrix.needsUpdate=true}))}
const midRoof=d=>{const u=d.un.slice().sort((a,b)=>b.top-a.top||Math.hypot(a.x-d.x,a.z-d.z)-Math.hypot(b.x-d.x,b.z-d.z))[0];return[u.x,u.top*FH,u.z]};
/* ---------- 자료 정리 ---------- */

const ST=+document.documentElement.dataset.s||0,LK={1:{v:'#FFFDF8',o:.8,e:'#8D857A',eo:.5,f:.13,sh:0,b:.12},2:{v:C.tower,o:.2,e:C.main,eo:.6,f:.1,sh:0,b:.08},3:{v:C.bg,o:.86,e:C.ink,eo:.85,f:.2,sh:0,b:.12},4:{v:'#E9E5DD',o:.84,e:'#FFFFFF',eo:.9,f:.55,sh:0,b:.15}}[ST],VO=[];
if(LK)Object.values(DM).forEach(d=>[0,1].forEach(low=>{const n=d.un.length,y=u=>low?[-BASE[d.id]*FH-1.2,-1.2]:[0,u.top*FH],po={polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1,transparent:true};
 const pre=new T.InstancedMesh(box,new T.MeshBasicMaterial({colorWrite:false,...po}),n),col=new T.InstancedMesh(box,mt({color:LK.v,opacity:low?LK.b:LK.o,...po}),n);
 const L=[[],[]];d.un.forEach((u,i)=>{const[a,b]=y(u);M4.compose(P.set(u.x,(a+b)/2,u.z),Q.setFromAxisAngle(YA,u.r),S.set(u.w,b-a,u.d));pre.setMatrixAt(i,M4);col.setMatrixAt(i,M4);
  const c=Math.cos(u.r),s=Math.sin(u.r),q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p,r])=>{const x=p*u.w/2,z=r*u.d/2;return[u.x+x*c+z*s,u.z-x*s+z*c]});
  q.forEach((p,k)=>{const r=q[(k+1)%4];L[0].push(p[0],a,p[1],p[0],b,p[1],p[0],b,p[1],r[0],b,r[1],p[0],a,p[1],r[0],a,r[1]);for(let h=a+FH;h<b-.1;h+=FH)L[1].push(p[0],h,p[1],r[0],h,r[1])})});
 const ls=L.map((v,i)=>{const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(v,3));return new T.LineSegments(ge,new T.LineBasicMaterial({color:LK.e,transparent:true,opacity:(i?LK.f:LK.eo)*(low?.6:1),depthWrite:false}))});
 col.castShadow=!!(LK.sh&&!low);[pre,col,...ls].forEach(m=>{m.frustumCulled=false;sc.add(m)});VO.push({d,low,m:[pre,col,...ls]})}));
if(LK)plate.renderOrder=100;
function order(){if(!LK)return;const cx=cam.position.x,cz=cam.position.z;[1,0].forEach(low=>VO.filter(v=>v.low===low).sort((a,b)=>Math.hypot(b.d.x-cx,b.d.z-cz)-Math.hypot(a.d.x-cx,a.d.z-cz)).forEach((v,i)=>v.m.forEach((m,k)=>m.renderOrder=(low?0:110)+i*4+k+1)))}
let UNDER=false,mode='ppl',sel=null,state='load',J=null,INF={};
const MODE={ppl:'출역',pour:'타설',hoist:'호이스트',def:'불량',vul:'취약근로자'};
const sum=L=>(L||[]).reduce((s,a)=>s+a.n,0);
function run(L,p){if(!L.length)return'';L.sort((a,b)=>a-b);const o=[];L.forEach(v=>{const r=o[o.length-1];if(r&&v-r[1]===1)r[1]=v;else o.push([v,v])});return o.map(r=>r[0]===r[1]?p+r[0]:p+r[0]+'~'+p+r[1]).join('·')+'층'}
const fls=a=>[run(a.filter(v=>v<0).map(v=>-v),'B'),run(a.filter(v=>v>0),'')].filter(Boolean).join('·');
function loc(s){const m=String(s||'').replace(/\s/g,'').match(/^(\d{3})동(?:(B)?(\d+)F|(PH|RF|옥탑))?/i);if(!m||!DM[m[1]])return null;const d=DM[m[1]];let f=null;if(m[3]){f=m[2]?-m[3]:+m[3];if(f>d.top||!f||-f>BASE[m[1]])f=null}else if(m[4])f=d.top;return[m[1],f]}
/* 여러 동에서 일하는 팀은 고르게 나눔. 남는 사람은 사람이 적은 동부터 */
function share(list){const by={},tot={};list.forEach(g=>{const at={};g.at.forEach(([id,fs])=>{at[id]=[...new Set([...(at[id]||[]),...fs])]});const ids=Object.keys(at);if(!ids.length||!(g.n>0))return;const q=Math.floor(g.n/ids.length),left=g.n%ids.length,ord=ids.slice().sort((a,b)=>(tot[a]||0)-(tot[b]||0));
 ids.forEach(id=>{const n=q+(ord.indexOf(id)<left?1:0);if(!n)return;tot[id]=(tot[id]||0)+n;(by[id]=by[id]||[]).push({t:g.t,org:g.org,fs:at[id],n})})});return by}
const all=by=>Object.values(by).reduce((s,L)=>s+sum(L),0);
function digest(){
 const w=J.work||{},rows=w.rows||[],at=r=>(r.locs||[]).map(loc).filter(Boolean).map(p=>[p[0],p[1]==null?[]:[p[1]]]);
 const ppl=share(rows.map(r=>({t:r.work||r.trade,n:r.n||0,at:at(r)}))),n=w.att!=null?w.att:rows.length?rows.reduce((s,r)=>s+(r.n||0),0):null;
 const wait=n==null;
 const pour={},seen={},pl=[];rows.filter(r=>/타설|콘크리트|레미콘/.test([r.work,r.trade,r.unit||''].join(' '))).forEach(r=>(r.locs||[]).map(loc).filter(Boolean).forEach(p=>{const k=p.join('|');if(seen[k])return;seen[k]=1;const nm=p[0]+'동'+(p[1]==null?'':' '+fls([p[1]]));pl.push(nm);(pour[p[0]]=pour[p[0]]||[]).push({t:'',fs:p[1]==null?[]:[p[1]],n:1})}));
 const def={},dk={};(J.defects||[]).forEach(x=>{const[id,f]=String(x.k).split('|');if(!DM[id])return;const k=id+'|'+f;if(!dk[k]){dk[k]={t:'',fs:[+f],n:0};(def[id]=def[id]||[]).push(dk[k])}dk[k].n++});
 const V=Array.isArray(w.vul)?w.vul:null,vb=V?share(V.map(g=>({t:g.t,org:g.org,n:g.n,at:(g.at||[]).filter(a=>DM[a[0]])}))):{},vn=V?V.reduce((s,g)=>s+g.n,0):null;
 const dn=(J.defects||[]).length,hn=J.hoist||0,late='아직 집계 전이에요';
 INF={ppl:{n,u:'명',h:'오늘 출역',c:wait?late:'',by:ppl},
  pour:{n:pl.length,u:'곳',h:'콘크리트 타설',c:pl.length?pl.slice(0,3).join(', ')+(pl.length>3?' 외 '+(pl.length-3)+'곳':''):'오늘 타설이 없어요',by:pour,go:['타설현황 열기','#pour']},
  hoist:{n:hn,u:'건',h:'호이스트 예약',c:hn?'':'오늘 예약이 없어요',by:{},go:['예약 열기','#hoist']},
  def:{n:dn,u:'건',h:'미조치 불량',c:dn?'':'미조치 불량이 없어요',by:def,go:['3D 공정 열기','#progress']},
  vul:{n:vn,u:'명',h:'오늘 나온 취약근로자',c:V?'':late,by:vb}};
 UNDER=Object.values(INF).some(i=>Object.values(i.by).flat().some(x=>x.fs.some(f=>f<0)));}
/* ---------- 그리기 ---------- */
const tags=$('#hxTg');let TG=[];
function build(){
 G.children.slice().forEach(m=>{G.remove(m);if(m.isInstancedMesh)m.dispose();m.material.dispose()});face=[];
 const V=mode==='vul',I=INF[mode]||{by:{}},data=I.by,hue=V?'#A8432F':C.main,F={};Object.keys(data).forEach(id=>F[id]=new Set(data[id].flatMap(x=>x.fs)));
 const under=UNDER;
 plate.material.color.set(under?'#A0B122':C.ground);plate.material.transparent=under;plate.material.opacity=under?.36:1;plate.material.depthWrite=!under;plate.material.needsUpdate=true;ghost.material.color.set(C.slab);ghost.material.opacity=.2;ghost.visible=!LK;if(LK){VO.forEach(v=>{if(v.low)v.m.forEach(m=>m.visible=under)});if(ST===3)plate.material.opacity=.12;if(ST===2)plate.material.opacity=.22;if(ST===1)plate.material.color.set('#D9D4C9'),plate.material.opacity=.28;if(ST===4)plate.material.color.set('#CFC9BD'),plate.material.opacity=.3}
 let a=0,b=0;const hc=new T.Color(hue),gr=new T.Color(C.ground),k=new T.Color();
 inst.forEach(o=>{const g=F[o.id]&&F[o.id].has(o.f),dim=sel&&sel!==o.id;if(o.f<0&&!under)return;k.copy(hc);if(dim)k.lerp(gr,.75);
  mx(o,g?.5:0,FH-(o.vd?0:.25));if(g){solid.setMatrixAt(a,M4);solid.setColorAt(a++,k)}else ghost.setMatrixAt(b++,M4)});
 solid.count=a;ghost.count=b;solid.instanceMatrix.needsUpdate=ghost.instanceMatrix.needsUpdate=true;if(solid.instanceColor)solid.instanceColor.needsUpdate=true;
 const act=Object.keys(data).filter(id=>sum(data[id])&&(!sel||sel===id));
 tags.innerHTML='<svg>'+Object.keys(DM).map(()=>'<line/>').join('')+'</svg>';const ln=tags.querySelectorAll('line');
 TG=Object.values(DM).map((d,i)=>{const n=sum(data[d.id]),e=document.createElement('button');e.type='button';e.dataset.id=d.id;const pin=!!(V&&n&&(!sel||sel===d.id));e.className='t'+(V?' v':'')+(pin?' pin':'')+(sel===d.id?' sel':sel||(!n&&state==='ok')?' off':'');e.innerHTML='<span>'+d.id+'동'+(n?`<b>${n}${I.u}</b>`:'')+'</span>'+(pin?'<i></i>':'');tags.append(e);
  const p=midRoof(d);return{e,ln:ln[i],x:p[0],pin,y:p[1]+(pin?0:3),z:p[2],w:0,h:0}});
 left();dirty=3}
const day=()=>{const d=new Date();return d.getMonth()+1+'월 '+d.getDate()+'일 '+'일월화수목금토'[d.getDay()]+'요일'};let WT='',WN='';
function top(){$('#hxWx').innerHTML='<i style="font-style:normal">'+day()+(WT?' · ':'')+'</i>'+WT+WN;const m=$('#hxBig .wm');if(m)m.innerHTML=day()+(WT?' · ':'')+WT+WN}
function left(){const b=$('#hxBig'),I=INF[mode],ok=state==='ok';b.classList.toggle('v',ok&&mode==='vul');b.classList.toggle('s',!!(ok&&sel));let h='<p class="wm"></p>';
 if(ok&&sel){const L=I.by[sel]||[],m={};L.forEach(x=>{const k=[fls(x.fs.slice()),esc(x.t)].filter(Boolean).join(' ')||'–';m[k]=(m[k]||0)+x.n});
  h+=`<div class="n">${sum(L)}<small>${I.u}</small></div><h1>${sel}동 ${mode==='vul'?'취약근로자':I.h}</h1>`+(L.length?`<ul>${Object.entries(m).sort((x,y)=>y[1]-x[1]).map(([k,n])=>`<li><span>${k}</span>${mode==='pour'?'':`<b>${n}${I.u}</b>`}</li>`).join('')}</ul>`:'')+`<div class="bt"><button type="button" data-all>전체 동 보기</button>${mode==='vul'&&L.length?'<button type="button" data-list>명단 보기</button>':''}</div>`}
 else if(ok){h+=`<div class="n">${I.n==null?'–':I.n.toLocaleString()+`<small>${I.u}</small>`}</div><h1>${I.h}</h1><p class="c">${I.c}</p>`+(mode==='vul'&&I.n?'<div class="bt"><button type="button" data-list>명단 보기</button></div>':I.go?`<div class="bt"><a href="${I.go[1]}">${I.go[0]}</a></div>`:'<div class="bt"></div>');const nt=J.conf&&J.conf.notice;if(nt)h+=`<p class="nt"><b>현장 공지</b>${esc(nt)}</p>`}
 else if(state==='load')h+='<h1>불러오는 중</h1>';else if(state==='login')h+='<h1>로그인하면 오늘 현황을 볼 수 있어요</h1><div class="bt"><a href="#progress">로그인</a></div>';else if(state==='err')h+='<h1>불러오지 못했어요</h1><div class="bt"><button type="button" data-re>다시 시도</button></div>';
 b.innerHTML=h;top();$('#hxPick').innerHTML=ok?Object.keys(MODE).map(k=>`<button type="button" data-m="${k}" class="${k===mode?'on':''}">${MODE[k]}</button>`).join(''):''}
/* ---------- 움직이기 ---------- */
const SC0=[-15,38,-2],SC=new T.Vector3(...SC0),to=new T.Vector3(...SC0);let ang=-.75,el=.5,zf=1,aG=ang,eG=el,zG=1,rad=600,dirty=3,PT=new Map(),dr=null,moved=0;
const pc=()=>innerWidth>820;
/* 건물이 차지하는 자리를 재서 늘 가운데로. 회전·확대해도 따라감 (직접 옮긴 만큼은 그대로 둠) */
const CN=[];Object.values(DM).forEach(d=>d.un.forEach(u=>{const c=Math.cos(u.r),s=Math.sin(u.r);[[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,b])=>{const x=a*u.w/2,z=b*u.d/2;[u.top*FH+18,-BASE[d.id]*FH].forEach(y=>CN.push([u.x+x*c+z*s,y,u.z-x*s+z*c]))})}));
const area=(w,h)=>pc()?[Math.min(Math.max(w*.27,260),520),34,w-32,h-34]:[10,76,w-10,h-70];
function span(a,e,r,h){const ca=Math.cos(a),sa=Math.sin(a),ce=Math.cos(e),se=Math.sin(e),k=h/2/Math.tan(cam.fov*Math.PI/360),b=[1e9,1e9,-1e9,-1e9];CN.forEach(p=>{const x=p[0]-SC0[0],y=p[1]-SC0[1],z=p[2]-SC0[2],q=Math.max(30,r-(x*ca*ce+y*se+z*sa*ce)),X=k*(x*sa-z*ca)/q,Y=-k*(y*ce-(x*ca+z*sa)*se)/q;b[0]=Math.min(b[0],X);b[1]=Math.min(b[1],Y);b[2]=Math.max(b[2],X);b[3]=Math.max(b[3],Y)});return b}
let CX=0;
function size(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;rn.setSize(w,h,false);cam.aspect=w/h;const A=area(w,h);let lo=200,hi=4000;for(let i=0;i<24;i++){const m=(lo+hi)/2,b=span(-.75,.5,m,h);if(b[2]-b[0]<=A[2]-A[0]&&b[3]-b[1]<=A[3]-A[1])hi=m;else lo=m}rad=hi;const b=span(-.75,.5,rad,h);CX=(A[0]+A[2])/2;cam.far=hi*3+500;dirty=3}
function center(){const w=host.clientWidth,h=host.clientHeight,A=area(w,h),b=span(ang,el,rad*zf,h);cam.setViewOffset(w,h,w/2+(b[0]+b[2])/2-CX,h/2+(b[1]+b[3])/2-(A[1]+A[3])/2,w,h)}
new ResizeObserver(size).observe(host);
const cv=rn.domElement,zc=v=>Math.min(1.6,Math.max(.3,v)),hyp=()=>{const[a,b]=[...PT.values()];return[Math.hypot(a[0]-b[0],a[1]-b[1]),(a[0]+b[0])/2,(a[1]+b[1])/2]};
function pan(dx,dy){const k=rad*zf*.5/host.clientHeight;to.x+=(-Math.sin(ang)*dx-Math.cos(ang)*dy)*k;to.z+=(Math.cos(ang)*dx-Math.sin(ang)*dy)*k;to.x=Math.max(-110,Math.min(90,to.x));to.z=Math.max(-70,Math.min(70,to.z));dirty=3}
cv.addEventListener('wheel',e=>{e.preventDefault();zG=zc(zG*Math.pow(1.08,Math.sign(e.deltaY)));dirty=3},{passive:false});cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{PT.set(e.pointerId,[e.clientX,e.clientY]);try{cv.setPointerCapture(e.pointerId)}catch(x){}moved=0;dr=PT.size===2?{t:2,h:hyp(),z:zG}:{t:e.button===2||e.shiftKey?1:0,x:e.clientX,y:e.clientY}});
cv.addEventListener('pointermove',e=>{if(!PT.has(e.pointerId)||!dr)return;PT.set(e.pointerId,[e.clientX,e.clientY]);if(dr.t===2){if(PT.size<2)return;const h=hyp();zG=zc(dr.z*dr.h[0]/Math.max(1,h[0]));pan(h[1]-dr.h[1],h[2]-dr.h[2]);dr.h[1]=h[1];dr.h[2]=h[2];moved=9;return}
 const dx=e.clientX-dr.x,dy=e.clientY-dr.y;moved+=Math.abs(dx)+Math.abs(dy);dr.x=e.clientX;dr.y=e.clientY;if(dr.t)pan(dx,dy);else{aG-=dx*.006;eG=Math.min(1.5,Math.max(.12,eG+dy*.005))}dirty=3});
const rc=new T.Raycaster();
const up=e=>{const tap=PT.size===1&&moved<6&&e.type==='pointerup';PT.delete(e.pointerId);dr=null;if(!tap)return;const r=cv.getBoundingClientRect();rc.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);let id=null,m=new T.Vector3(),best=1e9;Object.values(DM).forEach(d=>d.un.forEach(u=>{const inv=new T.Matrix4().compose(new T.Vector3(u.x,u.top*FH/2,u.z),new T.Quaternion().setFromAxisAngle(YA,u.r),new T.Vector3(u.w,u.top*FH,u.d)).invert(),ry=rc.ray.clone().applyMatrix4(inv);if(ry.intersectBox(new T.Box3(new T.Vector3(-.5,-.5,-.5),new T.Vector3(.5,.5,.5)),m)){m.applyMatrix4(inv.clone().invert());const l=m.distanceTo(cam.position);if(l<best){best=l;id=d.id}}}));pickDong(id)};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
function pickDong(id){sel=id&&id!==sel&&state==='ok'?id:null;build()}
const V3=new T.Vector3();function proj(x,y,z){V3.set(x,y,z).project(cam);return[(V3.x+1)/2*host.clientWidth,(1-V3.y)/2*host.clientHeight]}
function frame(){const mv=Math.abs(aG-ang)+Math.abs(eG-el)+Math.abs(zG-zf)+SC.distanceTo(to)*.05>.0008;if(!mv&&dirty<=0)return;dirty--;ang+=(aG-ang)*.2;el+=(eG-el)*.2;zf+=(zG-zf)*.2;SC.lerp(to,.2);
 const r=rad*zf;center();cam.position.set(SC.x+Math.cos(ang)*Math.cos(el)*r,SC.y+Math.sin(el)*r,SC.z+Math.sin(ang)*Math.cos(el)*r);cam.lookAt(SC);cam.updateMatrixWorld();
 const dx=Math.cos(ang),dz=Math.sin(ang),yaw=Math.atan2(dx,dz);face.forEach(f=>f(yaw,dx,dz));order();rn.render(sc,cam);
 const hr=host.getBoundingClientRect(),nr=pc()?[...document.querySelectorAll('#hxBig .n,#hxBig h1,#hxBig .c,#hxBig .nt,#hxBig ul,#hxBig .bt')].map(e=>e.getBoundingClientRect()):[],W0=host.clientWidth,L=TG.map(t=>{if(!t.w){t.w=t.e.offsetWidth;t.h=t.e.offsetHeight;t.k=t.pin?t.e.firstChild.offsetHeight:t.h;t.pw=t.pin?t.e.lastChild.offsetWidth:0}const[x,y]=proj(t.x,t.y,t.z);return{t,ax:x,ay:y,x:Math.min(W0-4-t.w,Math.max(4,x-t.w/2)),y:y-t.h-(t.pin?0:6)}}).sort((a,b)=>b.y-a.y);
 const box=(t,x,y)=>{const c=x+t.w/2,o=[[x,y,x+t.w,y+t.k]];if(t.pin)o.push([c-t.pw/2,y+t.k,c+t.pw/2,y+t.h]);return o},cut=(A,B)=>A.some(p=>B.some(q=>p[0]<q[2]+3&&p[2]+3>q[0]&&p[1]<q[3]+3&&p[3]+3>q[1]));
 const AX=L.map(a=>a.ax),bl=Math.min(...AX)-8,br=Math.max(...AX)+8,HH=host.clientHeight-(pc()?130:60);
 L.forEach((a,i)=>{const t=a.t,ok=(x,y)=>x>=4&&x+t.w<=W0-4&&y>=2&&!L.some((b,j)=>j<i&&cut(box(t,x,y),box(b.t,b.x,b.y)));
  if(!ok(a.x,a.y)){let best=null,bc=1e9;for(let u=0;u<=(t.pin?110:60);u+=4)for(let s=-14;s<=14;s++){const x=a.x+s*6,y=a.y-u,c=u+Math.abs(s*6)*2.2;if(c<bc&&ok(x,y)){bc=c;best=[x,y]}}if(t.pin&&(!best||bc>90))for(let x=Math.max(4,Math.round(bl-170));x+t.w<=W0-4;x+=4){if(x+t.w>bl&&x<br)continue;for(let y=2;y+t.h<=HH;y+=4){const c=Math.hypot(x+t.w/2-a.ax,(y+t.h/2-a.ay)*.8);if(c<bc&&ok(x,y)){bc=c;best=[x,y]}}}if(best)[a.x,a.y]=best;else for(let k=0;k<40&&!ok(a.x,a.y);k++)a.y-=4}
  nr.forEach(b=>{const r=b.right-hr.left+6;if(a.x<r&&a.x+a.t.w>b.left-hr.left&&a.y<b.bottom-hr.top&&a.y+a.t.h>b.top-hr.top&&r-a.x<90)a.x=r});a.t.e.style.transform=`translate(${a.x.toFixed(1)}px,${a.y.toFixed(1)}px)`;const l=a.t.ln,hid=nr.some(b=>a.x<b.right-hr.left+4&&a.x+a.t.w>b.left-hr.left&&a.y<b.bottom-hr.top&&a.y+a.t.h>b.top-hr.top)||a.y<0;a.t.e.style.visibility=l.style.visibility=hid?'hidden':'';l.setAttribute('x1',a.t.pin?a.x+a.t.w/2:Math.min(a.x+a.t.w-6,Math.max(a.ax,a.x+6)));l.setAttribute('x2',a.ax);l.setAttribute('y1',a.y+a.t.h);l.setAttribute('y2',a.ay);if(a.t.pin&&a.y+a.t.h>a.ay+3){const c=a.x+a.t.w/2;l.setAttribute('x1',c+(a.ax>c?1:-1)*a.t.pw/2);l.setAttribute('y1',a.y+a.t.k+(a.t.h-a.t.k)*.4)}})}
const homeOn=()=>$('#v-home').classList.contains('on')&&!$('#hxHome').hidden&&!document.hidden;
(function loop(){requestAnimationFrame(loop);if(homeOn())frame()})();
/* ---------- 자료 받기 ---------- */
const tok=()=>'mock',post=async b=>Object.assign({},J,{ok:true,conf:{notice:b.notice||''}});
function put(j){J=j;state='ok';digest();$('#hxSet').hidden=!(j.me&&j.me.role==='최고관리자');build()}
function off(s){state=s;J=null;INF={};sel=null;$('#hxSet').hidden=true;build()}
let busy=false,last=0;
async function load(){put({ok:true,today:'2026-12-30',trades:[],cells:{},defects:[{k:'101|22|1'},{k:'101|22|2'},{k:'204|3|1'}],hoist:3,conf:{notice:''},me:{role:'최고관리자'},work:{att:223,rows:[['안전시설물',3,''],['배관공사',6,'201동 B1F'],['배수배제 지하공사',3,'102동 B2F/103동 B1F'],['거푸집',18,'201동 B1F'],['거푸집',9,'104동 B1F'],['거푸집',13,'204동 B1F'],['할석/미장',2,'202동 B2F'],['거푸집',10,'102동 B2F'],['거푸집',10,'101동 B2F'],['거푸집',14,'103동 B1F'],['시스템서포트',8,'201동 B1F'],['철근',20,'103동 B1F'],['해체/정리',19,'201동 B2F/201동 B3F/201동 B4F/202동 B2F/202동 B3F/202동 B4F/203동 B2F/203동 B3F/203동 B4F/204동 B2F/204동 B3F/204동 B4F'],['거푸집',13,'203동 B1F'],['해체/정리',11,'101동 B3F/104동 B1F'],['배관공사',2,'201동 B1F'],['데크 설치',4,'204동 1F'],['기타작업',45,'']].map(a=>({work:a[0],trade:'골조공사',n:a[1],locs:a[2]?a[2].split('/'):[]})),vul:[{t:'형틀목공',org:'(주)가나건설',n:9,at:[['201',[-1]],['103',[-1]],['204',[-1,1]]]},{t:'철근공',org:'다라산업',n:6,at:[['103',[-1]],['101',[-2]]]},{t:'시스템서포트공',org:'마바이엔씨주식회사',n:4,at:[['202',[-2,-3,-4]],['203',[-1]],['102',[-2]],['104',[-1]]]},{t:'보통인부',org:'사아건설',n:7,at:[]}]}});last=Date.now()}
/* ---------- 날씨 · 특보 ---------- */
const WX=[[[0],'맑음'],[[1,2],'구름 조금'],[[3],'흐림'],[[45,48],'안개'],[[51,53,55,56,57,61,63,65,66,67],'비'],[[80,81,82],'소나기'],[[71,73,75,77,85,86],'눈'],[[95,96,99],'뇌우']];
async function wx(){try{const c=(await(await fetch('https://api.open-meteo.com/v1/forecast?latitude=37.4017&longitude=126.9227&current=temperature_2m,weather_code,wind_speed_10m,wind_gusts_10m,precipitation&wind_speed_unit=ms&timezone=Asia%2FSeoul')).json()).current,t=Math.round(c.temperature_2m),w=WX.find(x=>x[0].includes(c.weather_code))||WX[2],g=Math.max(c.wind_speed_10m||0,c.wind_gusts_10m||0),s='풍속 '+(c.wind_speed_10m||0).toFixed(1)+'m/s';
 WT=(t<0?'영하 '+-t:t)+'도 '+w[1]+' · '+(g>=10?'<b style="color:var(--vul)">'+s+'</b>':s);top()}catch(_){}}
async function wrn(){WN='';top()}
/* ---------- 창 ---------- */
const M=document.createElement('div');M.className='hx-m';M.hidden=true;document.body.append(M);const shut=()=>{M.hidden=true};
function win(h,b){M.innerHTML=`<div class="in" role="dialog" aria-modal="true" aria-label="${h}"><div class="hd"><h3>${h}</h3><button type="button" class="x" aria-label="닫기">✕</button></div>${b}</div>`;M.hidden=false;M.querySelector('.x').onclick=shut}
M.addEventListener('click',e=>{if(e.target===M)shut()});addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
const firm=o=>esc(String(o||'').replace(/\(주\)|㈜|주식회사/g,'').trim()),job=t=>esc(t).replace(/시스템(?=서포트)/,'시스템<wbr>').replace(/-/,'-<wbr>');
function list(){const L=sel?(INF.vul.by[sel]||[]).map(g=>({...g,at:[[sel,g.fs]]})):J.work.vul;
 win((sel?sel+'동 ':'')+'취약근로자 '+(sel?sum(L):INF.vul.n)+'명','<div class="sc"><table><thead><tr><th>직종</th><th>회사</th><th>위치</th><th>인원</th></tr></thead><tbody>'+L.map(g=>`<tr><td>${job(g.t)}</td><td>${firm(g.org)}</td><td>${(g.at||[]).length?g.at.map(a=>`<i>${esc(a[0])}동</i> <i>${fls((a[1]||[]).slice())}</i>`).join('<br>'):'–'}</td><td>${g.n}명</td></tr>`).join('')+'</tbody></table></div><a class="go" href="#health">근로자 건강관리 열기</a>');
 M.querySelector('.go').onclick=shut;M.querySelectorAll('td').forEach(d=>{for(let f=13;f>10&&d.scrollWidth>d.clientWidth;)d.style.fontSize=--f+'px'})}
function setup(){const c=J.conf||{};win('홈 설정','<label>현장 공지<textarea rows="2" maxlength="80" placeholder="현장 공지 입력"></textarea></label><p class="er"></p><button type="button" class="go">저장</button>');const x=M.querySelector('textarea'),b=M.querySelector('.go'),er=M.querySelector('.er');x.value=c.notice||'';x.focus();
 b.onclick=async()=>{b.disabled=true;er.textContent='';try{const j=await post({action:'homeSet',token:tok(),end:c.end||'',safe:c.safe||'',notice:x.value});if(!j.ok)throw new Error(j.error||'');put(j);shut()}catch(e){er.textContent=e.message||'저장하지 못했어요'}finally{b.disabled=false}}}
/* ---------- 부서 화면 ---------- */
const ob=i=>`<span class="ob" style="background-position:${i/7*100}% 0"></span>`;
$('#hxDock').innerHTML=DEPT.map((d,i)=>`<a href="#dept-${d[0]}">${ob(i)}${d[1]}</a>`).join('');$('#hxLogo').src=$('.side-head img').src;
function page(){const i=DEPT.findIndex(d=>'#dept-'+d[0]===location.hash),s=$('#hxSub');$('#hxHome').hidden=i>=0;s.hidden=i<0;if(i<0){dirty=3;return}const d=DEPT[i],L=progs(d[1]);scrollTo(0,0);
 s.innerHTML=`<div class="dept">${ob(i)}<div><a class="back" href="#home">← 홈</a><h1>${d[1]}</h1>${L.length?L.map(k=>`<a class="p" href="#${k}"><b>${APPS[k].nm}</b><span>${APPS[k].desc}</span></a>`).join(''):'<p class="none">프로그램을 준비하고 있어요</p>'}</div></div>`}
$('#hx').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset;
 if(s.m){mode=s.m;sel=null;build()}else if('all'in s)pickDong(null);else if('list'in s)list();else if('re'in s){off('load');load()}else if(b.id==='hxSet')setup();else if(s.id)pickDong(s.id);
 else if(s.z){if(+s.z)zG=zc(zG*s.z);else{aG=-.75;eG=.5;zG=1;to.set(...SC0)}dirty=3}});
/* 휴대폰: 관리자 버튼은 맨 아래로 */
const MQ=matchMedia('(max-width:820px)'),ut=()=>{(MQ.matches?$('#hxHome'):$('#hx .top')).append($('#hxUt'))};MQ.addEventListener('change',ut);ut();
build();size();page();load();wx();wrn();document.fonts&&document.fonts.ready.then(()=>{TG.forEach(t=>t.w=0);size()});
addEventListener('hashchange',()=>{page();if(homeOn()&&Date.now()-last>60000)load()});addEventListener('storage',e=>{if(e.key==='build.token')load()});
setInterval(()=>{if(homeOn())load()},5*60000);setInterval(()=>{if(homeOn())wx()},15*60000);setInterval(()=>{if(homeOn())wrn()},5*60000);
window.HX={frame,span:()=>{const w=host.clientWidth,h=host.clientHeight,b=span(ang,el,rad*zf,h),v=cam.view;return[b[0]+w/2-v.offsetX,b[2]+w/2-v.offsetX,b[1]+h/2-v.offsetY,b[3]+h/2-v.offsetY,w,h].map(Math.round)},put,off,list,get s(){return{mode,sel,state,INF}}};
}
