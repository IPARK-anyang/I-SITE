function qs(k){return new URLSearchParams(location.search).get(k)}
var S=/^[1-4]$/.test(qs('s'))?+qs('s'):1,t=TH[qs('t')]?qs('t'):'3';
if(S===3)TH[t].sh='0 0 0 1px '+TH[t].m['#A0B110']+'33';
var VC=qs('v')==='2'?2:1;
function vul(h,root){return h.split('#A8432F').join(VC===2?'#84466A':'#A8432F').split('mock/m/vul.webp').join('mock/u/v'+VC+'.webp').replace("mode='ppl',sel",qs('m')==='vul'?"mode='vul',sel":"mode='ppl',sel")}
function ico(root){return root+'u/k'+t+'.webp'}
function ico2(root){return root+'u/kh'+t+'.webp'}
