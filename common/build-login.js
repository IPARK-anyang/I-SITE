/* © 2026 정희선 · 안양역 센트럴 아이파크 수자인 · 무단 복제·배포 금지
   건축 앱 공통 로그인 (3D 공정 현황 · 세대별 옵션 현황 · 도면 분석)
   - 철근 계근 · 배근도와 같은 아이디 · 비밀번호 (건강관리 「사용자」 명단, 관리자 승인 필요)
   - 로그인 창구는 3D 공정 현황 앱스 스크립트. 한 번 로그인하면 건축 앱이 30일 동안 같이 열려요.
   쓰는 법:  BuildLogin.start({ app:'도면 분석', onEnter:function(me){ ... } });
             BuildLogin.token()  → 다른 서버에 보낼 열쇠,  BuildLogin.logout() */
(function () {
  var AUTH_API = 'https://script.google.com/macros/s/AKfycbx0d1rZZiEHLFc05T1YC1nVt3gAEJ3eFDjJKP4n9ufYfgINZP8nyUi7BGvyQgu-sjgwhA/exec';
  var KEY = 'build.token';
  var CSS = '.ulg{position:fixed;inset:0;background:#F5F6F8;display:none;place-items:center;z-index:99999;padding:16px;font-family:Pretendard,"Pretendard Variable",-apple-system,"Malgun Gothic",sans-serif;color:#111;word-break:keep-all;-webkit-font-smoothing:antialiased;overflow:auto}' +
    'body.bl-locked .ulg{display:grid}body.bl-locked>*:not(.ulg){visibility:hidden!important}' +
    '.ulg *{box-sizing:border-box}.ulg{grid-template-columns:minmax(0,1fr)}.ulg-box{justify-self:center;width:min(400px,100%);max-width:100%;background:#fff;border:1px solid #E5E7EB;border-radius:16px;padding:28px 28px 22px;box-shadow:0 8px 30px rgba(17,20,24,.06)}' +
    '.ulg-head{display:flex;align-items:center;gap:10px;margin-bottom:20px;font-size:13.5px;color:#6B7280;white-space:nowrap}.ulg-head img{height:15px;display:block}.ulg-head i{width:1px;height:13px;background:#D1D5DB}' +
    '.ulg-box h2{margin:0;font-size:22px;font-weight:800;letter-spacing:-.4px;color:#111;line-height:1.35}.ulg-sub{margin:6px 0 20px;color:#6B7280;font-size:13.5px;line-height:1.6}.ulg-sub b{color:#111}' +
    '.ulg-tabs{display:grid;grid-template-columns:1fr 1fr;background:#F5F6F8;border-radius:10px;padding:4px;margin-bottom:16px}.ulg-tabs button{border:0;background:none;border-radius:8px;padding:8px;font:inherit;font-size:14px;font-weight:600;color:#6B7280;cursor:pointer;min-height:40px}.ulg-tabs button.on{background:#fff;color:#111;box-shadow:0 1px 3px rgba(0,0,0,.08)}' +
    '.ulg-f{display:block;margin:0 0 12px;font-size:12.5px;font-weight:600;color:#374151}.ulg-f input{display:block;width:100%;margin-top:6px;border:1px solid #E5E7EB;border-radius:10px;padding:10px 12px;font:inherit;font-size:16px;font-weight:400;color:#111;background:#fff}.ulg-f input:focus{outline:2px solid #01463E;outline-offset:-1px}.ulg-f small{font-size:12px;font-weight:500;color:#9CA3AF}' +
    '.ulg-2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ulg-go{display:block;width:100%;border:0;border-radius:10px;background:#01463E;color:#fff;font:inherit;font-weight:700;padding:12px;font-size:14px;cursor:pointer;margin-top:4px;min-height:44px}.ulg-go:disabled{opacity:.5}' +
    '.ulg-msg{min-height:20px;margin:12px 0 0;font-size:13px;line-height:1.5}.ulg-msg.err{color:#D92D20}.ulg-msg.ok{color:#16A34A}.ulg-wait{position:fixed!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;margin:0!important;display:flex;align-items:center;justify-content:center;width:max-content;height:44px;padding:0 26px;border-radius:999px;font-size:13.5px;font-weight:600;color:#475569;white-space:nowrap;border:1px solid rgba(15,23,42,.06);box-shadow:0 1px 2px rgba(15,23,42,.06),0 8px 24px rgba(15,23,42,.06);background:linear-gradient(#01463E,#01463E) no-repeat,linear-gradient(#C8E1DC,#C8E1DC) no-repeat,rgba(255,255,255,.92);background-size:40% 3px,100% 3px,auto;background-position:0 100%,0 100%;background-origin:content-box,content-box,padding-box;animation:isiteld3 1.4s ease-in-out infinite alternate}.ulg-box:has(.ulg-wait){background:none;border:0;box-shadow:none;padding:0}.ulg-box:has(.ulg-wait) .ulg-sub,.ulg-box:has(.ulg-wait) .ulg-credit,.ulg-box:has(.ulg-wait) .ulg-head,.ulg-box:has(.ulg-wait) h2{display:none!important}@keyframes isiteld3{to{background-position:100% 100%,0 100%}}' +
    '.ulg-credit{margin:16px 0 0;padding-top:14px;border-top:1px solid #E5E7EB;font-size:14px;color:#6B7280;text-align:center}.ulg-credit b{color:#111}.ulg-credit small{display:block;margin-top:4px;font-size:11.5px;color:#9CA3AF;font-weight:400}' +
    'html.embed .ulg-head,html.embed .ulg-box h2,html.embed .ulg-credit{display:none!important}@media print{.ulg{display:none!important}}';
  var base = (document.currentScript && document.currentScript.src || '').replace(/common\/build-login\.js.*$/, '');
  var opt = {}, tab = 'in', box, entered = false;

  function tok() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function setTok(t) { try { t ? localStorage.setItem(KEY, t) : localStorage.removeItem(KEY); } catch (e) {} }
  function post(b) {
    b.app = opt.app || '';   // 서버가 어느 프로그램인지 알게 (협력회사는 호이스트 양중예약만)
    return fetch(AUTH_API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b) })
      .then(function (r) { return r.json(); });
  }
  function say(t, ok) { var m = document.getElementById('blMsg'); if (m) { m.textContent = t || ''; m.className = 'ulg-msg ' + (ok ? 'ok' : 'err'); } }
  function build() {
    if (box) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    if (new URLSearchParams(location.search).get('embed')) document.documentElement.classList.add('embed');
    box = document.createElement('div'); box.className = 'ulg';
    box.innerHTML = '<div class="ulg-box"><div class="ulg-head"><img src="' + base + 'option/img/logo.png" alt="HDC 현대산업개발"><i></i><span>안양역 센트럴 아이파크 수자인</span></div>' +
      '<h2></h2><p class="ulg-sub"><b>관리자가 승인한 사람</b>만 볼 수 있어요.</p><div id="blBody"><p class="ulg-wait">불러오는 중</p></div>' +
      '<p class="ulg-credit">문의 <b>정희선 M</b><small>© 2026 · 무단 복제·배포 금지</small></p></div>';
    box.querySelector('h2').textContent = opt.app || '건축';
    document.body.appendChild(box);
  }
  function draw() {
    var b = document.getElementById('blBody');
    b.innerHTML = '<div class="ulg-tabs"><button type="button" data-t="in">로그인</button><button type="button" data-t="up">사용 신청</button></div><form id="blForm" autocomplete="on"></form><p class="ulg-msg" id="blMsg"></p>';
    b.querySelectorAll('[data-t]').forEach(function (x) { x.classList.toggle('on', x.dataset.t === tab); x.onclick = function () { tab = x.dataset.t; draw(); }; });
    var f = document.getElementById('blForm');
    f.innerHTML = tab === 'in'
      ? '<label class="ulg-f">아이디<input name="loginId" autocomplete="username" required></label><label class="ulg-f">비밀번호<input name="pw" type="password" autocomplete="current-password" required></label><button class="ulg-go" type="submit">로그인</button>'
      : '<div class="ulg-2"><label class="ulg-f">이름<input name="name" required></label><label class="ulg-f">소속<input name="org" placeholder="예: 공무팀"></label></div>' +
        '<label class="ulg-f">아이디 <small>· 영문·숫자 3~20자</small><input name="loginId" autocomplete="username" required></label>' +
        '<div class="ulg-2"><label class="ulg-f">비밀번호 <small>· 8자 이상</small><input name="pw" type="password" autocomplete="new-password" required></label><label class="ulg-f">비밀번호 확인<input name="pw2" type="password" autocomplete="new-password" required></label></div>' +
        '<button class="ulg-go" type="submit">사용 신청</button>';
    f.onsubmit = function (ev) {
      ev.preventDefault();
      var d = {}; new FormData(f).forEach(function (v, k) { d[k] = v; });
      var btn = f.querySelector('.ulg-go'); btn.disabled = true; say('');
      var pr = tab === 'in'
        ? post({ action: 'login', loginId: d.loginId, pw: d.pw }).then(function (j) { if (!j.ok) throw new Error(j.error); setTok(j.me.token); enter(j.me); })
        : (d.pw !== d.pw2 ? Promise.reject(new Error('비밀번호 확인이 달라요'))
          : post({ action: 'signup', name: d.name, org: d.org, loginId: d.loginId, pw: d.pw }).then(function (j) { if (!j.ok) throw new Error(j.error); tab = 'in'; draw(); say('신청했어요. 관리자가 승인하면 로그인할 수 있어요', true); }));
      pr.catch(function (e) { say(e && e.message ? e.message : '연결이 안 돼요. 인터넷을 확인해 주세요.'); }).then(function () { if (btn.isConnected) btn.disabled = false; });
    };
  }
  function lock(msg) { build(); document.body.classList.add('bl-locked'); draw(); if (msg) say(msg); }
  function enter(me) {
    document.body.classList.remove('bl-locked');
    if (!entered) { entered = true; try { opt.onEnter && opt.onEnter(me); } catch (e) { console.error(e); } }
  }
  window.BuildLogin = {
    token: tok,
    start: function (o) {
      opt = o || {}; build(); document.body.classList.add('bl-locked');
      if (!tok()) { draw(); return; }
      post({ action: 'me', token: tok() }).then(function (j) {
        if (j.ok) enter(j.me); else { if (j.needLogin) setTok(''); lock(j.needLogin ? '' : j.error); }
      }).catch(function () { lock('연결이 안 돼요. 인터넷을 확인해 주세요.'); });
    },
    expired: function () { setTok(''); entered = false; lock('다시 로그인해 주세요.'); },
    logout: function () { setTok(''); location.reload(); }
  };
})();
