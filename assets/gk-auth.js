/* =====================================================================
   GKAuth — 귀칼 놀이터 공용 로그인·데이터 모듈 (2026-11-27)
   ---------------------------------------------------------------------
   파이어베이스 프로젝트 kimetsu-play. SDK(10.12.2)는 처음 부를 때만 gstatic 에서 동적 import 한다.
   - 처음엔 익명 로그인(기기마다 자동 계정, uid 하나). 기록은 uid 기준으로 둔다.
   - '구글로 기록 지키기' = 익명 계정에 구글을 연결(linkWithPopup). 다른 폰에서 같은 구글로 들어오면 같은 uid.
   - 구글 프로필(이메일·이름·사진)은 읽지도, 저장하지도, 화면에 쓰지도 않는다. uid 만 쓴다.
   - popup 방식만 쓴다(블로그와 authDomain 이 달라 redirect 는 저장소 분리로 깨짐).
   - 카카오톡·인스타·페이스북 등 앱 안 브라우저는 구글이 로그인을 막는다 → GKAuth.inApp() 이 참이면
     버튼 대신 '크롬/사파리로 열기' 안내와 GKAuth.copyUrl() 버튼을 보여 줄 것.

   공개 함수 (window.GKAuth)
     ready()            → Promise<user|null>  초기화 + (없으면) 익명 로그인. 실패하면 null (혼자 하기로 넘어가면 됨)
     user()             → {uid, anon, google} | null   (동기, ready 뒤에 의미 있음)
     onChange(fn)       → 로그인 상태가 바뀔 때마다 fn(user). 해제 함수를 돌려준다
     linkGoogle()       → Promise<{ok, linked?, switched?, fromUid?, reason?}>
                           ok+linked   : 지금 익명 계정에 구글이 붙음(uid 그대로)
                           ok+switched : 그 구글이 이미 다른 기기에서 쓰던 계정 → 그 계정으로 바뀜(uid 바뀜, fromUid=예전 익명 uid)
                                         → 부르는 쪽이 '이 기기 기록 / 구글 계정 기록' 중 고르게 해야 한다
                           ok:false    : reason = 'inapp' | 'popup-blocked' | 'cancelled' | 'offline' | 파이어베이스 오류 코드
     signOut()          → Promise  구글 연결을 끊는 게 아니라 이 기기에서 로그아웃 후 새 익명 계정으로
     db()               → Promise<{get(path), set(path, data), now()}>  Firestore(lite) 간단 읽기·쓰기. path 예: "rpgSaves/<uid>"
     app()              → Promise<FirebaseApp>   (RTDB 등 다른 SDK 를 같은 앱으로 쓸 때)
     sdk(name)          → Promise<module>  예: sdk("firebase-database") — 같은 버전으로 동적 import
     inApp()            → 앱 안 브라우저인지(boolean)
     copyUrl()          → Promise<boolean>  지금 주소를 클립보드에 복사

   쓰는 법 (글/페이지에서)
     <script src="assets/gk-auth.js"></script>   ← 블로그는 외부 파일을 못 올리므로 테마 head 나 글 안 <script> 에 내용을 넣는다
     GKAuth.ready().then(u => { if (!u) return;  ... u.uid ... });
     btn.onclick = async () => { const r = await GKAuth.linkGoogle(); ... };
   ===================================================================== */
(function () {
  "use strict";
  if (window.GKAuth) return;
  var V = "https://www.gstatic.com/firebasejs/10.12.2/";
  var CFG = {
    apiKey: "AIzaSyCkiJJUz-sc6XjPWu5AU4zPsHBeeaHPzWo",
    authDomain: "kimetsu-play.firebaseapp.com",
    databaseURL: "https://kimetsu-play-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "kimetsu-play",
    appId: "1:874874505012:web:9d88e685ab76f3d9cb8761"
  };
  var APPCHECK_KEY = "6LciuzYuAAAAAEHbdachdeDyeZYDmaPhgul5676J"; /* reCAPTCHA v3 사이트 키(공개) */
  var core = null, cur = null, fns = [], fsP = null;
  var mods = {};
  function sdk(name) { return mods[name] || (mods[name] = import(V + name + ".js").catch(function (e) { delete mods[name]; throw e; })); }
  function view(u) { if (!u) return null; var g = (u.providerData || []).some(function (p) { return p.providerId === "google.com"; }); return { uid: u.uid, anon: !!u.isAnonymous, google: g }; }
  function emit() { var v = view(cur); fns.slice().forEach(function (f) { try { f(v); } catch (e) {} }); }

  function init() {
    if (core) return core;
    core = Promise.all([sdk("firebase-app"), sdk("firebase-auth"), sdk("firebase-app-check").catch(function () { return null; })]).then(function (m) {
      var A = m[0], U = m[1], AC = m[2];
      var app = A.getApps().filter(function (a) { return a.name === "gk"; })[0] || A.initializeApp(CFG, "gk");
      /* 11-28 App Check(Fraud Defense = reCAPTCHA Enterprise). 사이트 키는 공개용. 실패해도 로그인은 계속(강제 전 모니터링 단계) */
      if (AC && !app._gkAC) { try { AC.initializeAppCheck(app, { provider: new AC.ReCaptchaEnterpriseProvider(APPCHECK_KEY), isTokenAutoRefreshEnabled: true }); app._gkAC = 1; } catch (e) {} }
      var auth;
      try { auth = U.initializeAuth(app, { persistence: [U.indexedDBLocalPersistence, U.browserLocalPersistence], popupRedirectResolver: U.browserPopupRedirectResolver }); }
      catch (e) { auth = U.getAuth(app); }
      U.onAuthStateChanged(auth, function (u) { cur = u; emit(); });
      return auth.authStateReady().then(function () {
        if (!auth.currentUser) return U.signInAnonymously(auth);
      }).then(function () { cur = auth.currentUser; return { A: A, U: U, app: app, auth: auth }; });
    });
    core.catch(function () { core = null; });
    return core;
  }

  function inApp() {
    var ua = navigator.userAgent || "";
    return /KAKAOTALK|Instagram|FBAN|FBAV|FB_IAB|NAVER\(inapp|Line\/|DaumApps|everytimeApp|BAND\/|Twitter|Snapchat|TikTok|; wv\)/i.test(ua);
  }

  window.GKAuth = {
    ready: function () { return init().then(function () { return view(cur); }, function () { return null; }); },
    user: function () { return view(cur); },
    onChange: function (fn) { fns.push(fn); return function () { fns = fns.filter(function (f) { return f !== fn; }); }; },
    app: function () { return init().then(function (c) { return c.app; }); },
    sdk: sdk,
    inApp: inApp,
    copyUrl: function () {
      var u = location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(u).then(function () { return true; }, function () { return false; });
      try { var t = document.createElement("textarea"); t.value = u; document.body.appendChild(t); t.select(); var ok = document.execCommand("copy"); t.remove(); return Promise.resolve(ok); } catch (e) { return Promise.resolve(false); }
    },
    linkGoogle: function () {
      if (inApp()) return Promise.resolve({ ok: false, reason: "inapp" });
      if (navigator.onLine === false) return Promise.resolve({ ok: false, reason: "offline" });
      return init().then(function (c) {
        var U = c.U, auth = c.auth, prov = new U.GoogleAuthProvider();
        prov.setCustomParameters({ prompt: "select_account" });
        var me = auth.currentUser;
        if (me && !me.isAnonymous && view(me).google) return { ok: true, linked: true };
        var job = me ? U.linkWithPopup(me, prov) : U.signInWithPopup(auth, prov);
        return job.then(function () { cur = auth.currentUser; emit(); return { ok: true, linked: true }; }, function (e) {
          var code = (e && e.code) || "";
          if (code === "auth/credential-already-in-use" || code === "auth/email-already-in-use") {
            var cred = U.GoogleAuthProvider.credentialFromError(e), from = me && me.uid;
            if (!cred) return { ok: false, reason: code };
            return U.signInWithCredential(auth, cred).then(function () { cur = auth.currentUser; emit(); return { ok: true, switched: true, fromUid: from }; });
          }
          if (code === "auth/popup-blocked") return { ok: false, reason: "popup-blocked" };
          if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") return { ok: false, reason: "cancelled" };
          return { ok: false, reason: code || "error" };
        });
      }, function () { return { ok: false, reason: "offline" }; });
    },
    signOut: function () {
      return init().then(function (c) { return c.U.signOut(c.auth).then(function () { return c.U.signInAnonymously(c.auth); }); });
    },
    db: function () {
      if (fsP) return fsP;
      fsP = Promise.all([init(), sdk("firebase-firestore-lite")]).then(function (m) {
        var F = m[1], fs = F.getFirestore(m[0].app);
        return {
          get: function (path) { return F.getDoc(F.doc(fs, path)).then(function (s) { return s.exists() ? s.data() : null; }); },
          set: function (path, data) { return F.setDoc(F.doc(fs, path), data); },
          now: function () { return F.serverTimestamp(); }
        };
      });
      fsP.catch(function () { fsP = null; });
      return fsP;
    }
  };
})();
