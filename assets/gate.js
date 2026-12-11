/* ذا بروفيسور — بوابة الدخول
   كل صفحة بتحمّل الملف ده في الـhead قبل أي محتوى.
   مفيش جلسة صالحة = الصفحة تتحول على auth.html?next=الصفحة الأصلية.
   فيه جلسة = المحتوى يظهر + شارة الحساب وزرار خروج في الهيدر. */
(function(){
  try{ main(); }catch(err){ failSafe(); }

  function failSafe(){
    try{
      var host = document.body || document.documentElement;
      var d = document.createElement("div");
      d.setAttribute("style", "position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;"
        + "align-items:center;justify-content:center;gap:14px;background:#f6f8fa;color:#16232e;"
        + "font-family:'Cairo',Tahoma,sans-serif;text-align:center;padding:26px;font-size:15px;line-height:1.9");
      d.innerHTML = '<b style="font-size:17px">تعذر فتح الصفحة</b>'
        + '<span>في مشكلة في تحميل بوابة الدخول. حدّث الصفحة، ولو المشكلة فضلت كلّم الأستاذ.</span>'
        + '<a href="auth.html" style="color:#0a5f68;font-weight:700;text-decoration:none">صفحة الدخول</a>';
      host.appendChild(d);
    }catch(e){}
  }

  function main(){
    var SB_URL = "https://hmqutpjuuzpgbzuazgvy.supabase.co";
    var SB_KEY = "sb_publishable_l6Dj7KRZJzJRgCl_3eaClA_qm7RtkyR";
    var LOGIN  = "auth.html";

    var doc = document, root = doc.documentElement;
    root.className = (root.className ? root.className + " " : "") + "pb-check";

    var CSS = [
      "html.pb-check body{visibility:hidden}",
      "#pb-splash{visibility:visible;position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#f6f8fa;color:#16232e;text-align:center;padding:26px;font-family:'Cairo','Noto Kufi Arabic','Segoe UI',Tahoma,sans-serif}",
      "#pb-splash .sp{width:42px;height:42px;border-radius:50%;border:3px solid #dbe6ea;border-top-color:#0e7c86;animation:pbspin .85s linear infinite}",
      "@keyframes pbspin{to{transform:rotate(360deg)}}",
      "#pb-splash b{font-size:17px;font-weight:700;line-height:1.6}",
      "#pb-splash span{font-size:14px;color:#5c6b78;line-height:1.85;max-width:26em}",
      "#pb-splash a{color:#0a5f68;font-weight:700;text-decoration:none;border-bottom:1px solid #b9d7da}",
      ".pb-user{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #e0e7ec;border-radius:999px;padding:3px 5px 3px 11px;font-size:13.5px;font-weight:700;color:#16232e;flex:0 0 auto;line-height:1.5}",
      ".pb-user .av{width:26px;height:26px;border-radius:50%;background:#e7f4f5;color:#0a5f68;display:grid;place-items:center;font-size:13px;font-weight:800;flex:0 0 auto}",
      ".pb-user .nm{max-width:9em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".pb-settings{position:relative;isolation:auto}",
      ".pb-settings [hidden],.pb-pass [hidden]{display:none!important}",
      ".pb-settings button,.pb-pass button{font-family:inherit;cursor:pointer}",
      ".pb-settings button:focus-visible,.pb-pass button:focus-visible,.pb-pass input:focus-visible{outline:2px solid #0e7c86;outline-offset:2px}",
      ".pb-settings .pb-toggle{display:grid;place-items:center;width:44px;height:44px;padding:0;border-radius:12px;border:1px solid #dbe6ea;background:#fff;color:#0a5f68}",
      ".pb-settings .pb-toggle[aria-expanded=true]{background:#e7f4f5;border-color:#b6d8da}",
      ".pb-panel{position:absolute;inset-inline-end:0;top:calc(100% + 8px);width:252px;max-width:calc(100vw - 28px);border:1px solid #e0e7ec;border-radius:16px;padding:8px;background:#fff;color:#16232e;box-shadow:0 12px 40px #16232e26;line-height:1.6;z-index:90}",
      ".pb-panel .pb-heading{display:block;padding:7px 10px 8px;font-size:13px;color:#526170;border-bottom:1px solid #edf2f4;margin-bottom:4px}",
      ".pb-panel button{width:100%;text-align:start;display:block;border:0;background:transparent;color:#16232e;padding:10px;border-radius:10px;min-height:44px;font-weight:700;font-size:14px;line-height:1.45}",
      ".pb-panel button:not(:disabled):hover{background:#e7f4f5}",
      ".pb-panel button:disabled,.pb-pass button:disabled{opacity:.58;cursor:default}",
      ".pb-panel .out{color:#a33226}",
      ".pb-panel .pb-bio-hint{padding:0 10px 5px;margin:0;font-size:12px;color:#526170;overflow-wrap:anywhere}",
      ".pb-pass{box-sizing:border-box;width:min(420px,calc(100vw - 32px));max-height:calc(100% - 32px);overflow:auto;border:1px solid #dbe6ea;border-radius:22px;background:#fff;color:#16232e;padding:22px;font-family:inherit;font-size:15px;line-height:1.65;box-shadow:0 20px 70px #16232e2b}",
      ".pb-pass:not([open]){display:none}",
      ".pb-pass::backdrop{background:#14263b80}",
      ".pb-pass h2{margin:0;font-size:23px}.pb-pass p{margin:5px 0 12px;color:#526170}",
      ".pb-pass label{display:block;font-weight:700;margin:12px 0 4px}",
      ".pb-pass input:not([type=hidden]){box-sizing:border-box;width:100%;font:inherit;font-size:16px;border:1px solid #ccdbe2;border-radius:11px;padding:9px 12px;background:#f8fafb;color:#16232e}",
      ".pb-pass .pb-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}",
      ".pb-pass button{border:0;border-radius:10px;padding:9px 13px;background:#0a5f68;color:#fff;font-size:14px;font-weight:700;min-height:44px}",
      ".pb-pass .pb-cancel{background:#eef2f5;color:#24384a}",
      ".pb-pass .pb-pw-result{font-weight:700;margin:10px 0 0;color:#0a5f68}",
      ".pb-pass .pb-pw-result[data-error]{color:#a33226}",
      ".pb-greet{background:#eef7f7;border-bottom:1px solid #dbe6ea;color:#0a5f68;font-size:15px;font-weight:700;line-height:1.6;padding:9px 0;text-align:center}",
      ".pb-greet .wrap{display:flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap}",
      ".pb-greet .who{color:#16232e;font-weight:800;max-width:14em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      "@media(min-width:760px){.pb-greet{text-align:start}.pb-greet .wrap{justify-content:flex-start}}",
      "@media(max-width:900px){.pb-user{padding:0;border:0;background:transparent}.pb-user .nm,.pb-user .av{display:none}}"

    ].join("\n");

    var st = doc.createElement("style");
    st.appendChild(doc.createTextNode(CSS));
    (doc.head || root).appendChild(st);

    var sb = window.PB || (window.supabase ? (window.PB = window.supabase.createClient(SB_URL, SB_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false,
              storage: (function(){ try { return window.localStorage } catch(e){ return undefined } })() }
    })) : null);
    var splash = null, settled = false;

    function esc(s){
      return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){
        return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
      });
    }

    function showSplash(title, sub, withLink){
      if(settled) return;
      if(!doc.body){ doc.addEventListener("DOMContentLoaded", function(){ showSplash(title, sub, withLink) }); return; }
      if(!splash){ splash = doc.createElement("div"); splash.id = "pb-splash"; doc.body.appendChild(splash); }
      splash.innerHTML = '<div class="sp"></div><b>' + esc(title) + '</b>'
        + (sub ? '<span>' + esc(sub) + '</span>' : '')
        + (withLink ? '<span><a href="' + LOGIN + '">افتح صفحة الدخول</a></span>' : '');
    }

    function clearSplash(){
      if(splash && splash.parentNode) splash.parentNode.removeChild(splash);
      splash = null;
    }

    function nextFile(){
      var p = location.pathname, f = p.substring(p.lastIndexOf("/") + 1) || "index.html";
      return f + location.search + location.hash;
    }

    function toLogin(){
      settled = true; clearSplash();
      var n = nextFile();
      if(/^auth\.html/i.test(n)) n = "home.html";
      location.replace(LOGIN + "?next=" + encodeURIComponent(n));
    }

    function unlock(session){
      settled = true; clearSplash();
      root.className = root.className.replace(/\bpb-check\b/, "").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
      window.PB_SESSION = session;
      addChip(session);
      addGreeting(session);
      try { doc.dispatchEvent(new CustomEvent("pb-auth", {detail: session})); } catch(e) {}
    }

    // Android exposes an origin- and main-frame-scoped message listener. Browsers do not.
    var appBridge = null, pending = {}, requestId = 0;
    function appCall(action, enabled){
      return new Promise(function(resolve){
        var bridge = window.TheProfessorApp;
        if(!bridge || typeof bridge.postMessage !== "function"){ resolve(null); return; }
        try{
          if(appBridge !== bridge){
            bridge.onmessage = function(event){
              try{
                var r = JSON.parse(event.data);
                if(r && Object.prototype.hasOwnProperty.call(pending, r.id)) pending[r.id](r);
              }catch(e){}
            };
            appBridge = bridge;
          }
          var id = "pb-" + (++requestId), timeout;
          pending[id] = function(r){ clearTimeout(timeout); delete pending[id]; resolve(r); };
          timeout = setTimeout(function(){ if(pending[id]) pending[id](null); }, action === "setBiometricEnabled" ? 60000 : 2500);
          try{ bridge.postMessage(JSON.stringify({id:id, action:action, enabled:enabled})); }
          catch(e){ pending[id](null); }
        }catch(e){ resolve(null); }
      });
    }

    function addGreeting(session){
      var hdr = doc.querySelector("header.top") || doc.querySelector("header");
      if(!hdr){
        if(doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", function(){ addGreeting(session); });
        return;
      }
      if(doc.querySelector(".pb-greet")) return;
      var u = session.user || {}, meta = u.user_metadata || {};
      var name = meta.username || (u.email || "").split("@")[0];
      if(!name) return;
      var en = root.lang === "en" || new URLSearchParams(location.search).get("t") === "lang";
      var t = function(ar, eng){ return en ? eng : ar; };
      var bar = doc.createElement("div");
      bar.className = "pb-greet";
      bar.setAttribute("role", "status");
      bar.innerHTML = '<div class="wrap"><span class="hi">' + t("أهلاً يا", "Welcome,") + '</span>'
        + '<bdi class="who">' + esc(name) + '</bdi></div>';
      var anchor = hdr;
      if(anchor.nextElementSibling && anchor.nextElementSibling.className.indexOf("trackbar") > -1) anchor = anchor.nextElementSibling;
      anchor.parentNode.insertBefore(bar, anchor.nextSibling);
    }

    function addChip(session){
      var host = doc.querySelector("header.top .wrap") || doc.querySelector("header");
      if(!host){
        if(doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", function(){ addChip(session); });
        return;
      }
      if(host.querySelector(".pb-user")) return;
      var u = session.user || {}, meta = u.user_metadata || {};
      var name = meta.username || (u.email || "").split("@")[0] || "حسابي";
      var en = root.lang === "en" || new URLSearchParams(location.search).get("t") === "lang";
      var t = function(ar, eng){ return en ? eng : ar; };
      var el = doc.createElement("div");
      el.className = "pb-user";
      el.innerHTML = '<span class="av" aria-hidden="true">' + esc(name.charAt(0)) + '</span><bdi class="nm">' + esc(name) + '</bdi>'
        + '<div class="pb-settings"><button type="button" class="pb-toggle" aria-expanded="false" aria-controls="pb-settings-panel" aria-label="' + t('الإعدادات','Settings') + '">'
        + '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>'
        + '<div class="pb-panel" id="pb-settings-panel" hidden><strong class="pb-heading">' + t('إعدادات الحساب','Account settings') + '</strong>'
        + '<button class="pb-change" type="button">' + t('تغيير كلمة المرور','Change password') + '</button>'
        + '<button class="pb-bio" type="button" role="switch" aria-checked="false" hidden>' + t('فتح بالبصمة','Fingerprint unlock') + '</button>'
        + '<p class="pb-bio-hint" role="status" hidden></p>'
        + '<button class="out" type="button">' + t('تسجيل الخروج','Sign out') + '</button></div></div>';
      var toggle = el.querySelector(".pb-toggle"), panel = el.querySelector(".pb-panel"),
          change = el.querySelector(".pb-change"), out = el.querySelector(".out"),
          bio = el.querySelector(".pb-bio"), hint = el.querySelector(".pb-bio-hint"), bioState = null, bioBusy = false;
      var modal = createPasswordDialog(u, toggle, t, en);
      function closeMenu(focus){ panel.hidden = true; toggle.setAttribute("aria-expanded", "false"); if(focus) toggle.focus(); }
      function showBioHint(text){ hint.textContent = text; hint.hidden = !text; }
      function renderBio(state){
        if(!state || state.ok !== true) return;
        bioState = state;
        bio.hidden = false;
        bio.setAttribute("aria-checked", state.enabled === true ? "true" : "false");
        bio.disabled = bioBusy || (!state.enabled && (!state.available || !state.enrolled));
        if(!state.available) showBioHint(t('البصمة مش متاحة على الجهاز ده.', 'Fingerprint unlock is not available on this device.'));
        else if(!state.enrolled) showBioHint(t('سجّل بصمتك في إعدادات أندرويد الأول.', 'Add a fingerprint in Android settings first.'));
        else showBioHint(state.enabled ? t('مفعّلة على الجهاز ده', 'On for this device') : t('متوقفة على الجهاز ده', 'Off for this device'));
      }
      async function refreshBio(){
        if(!window.TheProfessorApp || bioBusy) return;
        var info = await appCall("getAppInfo");
        if(info && info.ok === true && info.bridgeVersion >= 1 && info.platform === "android") renderBio(await appCall("getBiometricState"));
      }
      toggle.onclick = function(){
        if(!panel.hidden){ closeMenu(false); return; }
        panel.hidden = false; toggle.setAttribute("aria-expanded", "true");
        change.focus(); refreshBio();
      };
      doc.addEventListener("click", function(e){ if(!panel.hidden && !el.contains(e.target)) closeMenu(false); });
      el.addEventListener("focusout", function(e){ if(!panel.hidden && e.relatedTarget && !el.contains(e.relatedTarget)) closeMenu(false); });
      doc.addEventListener("keydown", function(e){ if(e.key === "Escape" && !panel.hidden){ e.preventDefault(); closeMenu(true); } });
      change.onclick = function(){ closeMenu(false); modal.open(); };
      bio.onclick = async function(){
        if(!bioState || bioBusy) return;
        bioBusy = true;
        var desired = !bioState.enabled;
        bio.disabled = true;
        showBioHint(t('بنحدّث إعداد البصمة…', 'Updating fingerprint setting…'));
        var r = await appCall("setBiometricEnabled", desired);
        bioBusy = false;
        var current = await appCall("getBiometricState");
        renderBio(current && current.ok === true ? current : bioState);
        if(!r || r.ok !== true){
          showBioHint(r && r.error === "declined" ? t('الإعداد ما اتغيرش.', 'Fingerprint setting was not changed.')
             : t('مش قادرين نغيّر إعداد البصمة دلوقتي. جرّب تاني.', 'Could not change the fingerprint setting. Try again.'));
        }
      };
      out.onclick = function(){
        out.disabled = true; out.textContent = t('بنخرج…', 'Signing out…');
        logout().then(function(ok){ if(!ok){out.disabled=false; out.textContent=t('الخروج ما تمش. جرّب تاني.', 'Sign-out failed. Try again.');} });
      };
      host.appendChild(el);
      if(window.TheProfessorApp) appCall("setSessionState", true);
    }

    function createPasswordDialog(u, toggle, t, en){
      var d = doc.createElement("dialog");
      d.className = "pb-pass";
      d.lang = en ? "en" : "ar";
      d.dir = en ? "ltr" : "rtl";
      d.setAttribute("aria-labelledby","pb-pw-title");
      d.innerHTML = '<form novalidate><h2 id="pb-pw-title">' + t('تغيير كلمة المرور','Change password') + '</h2>'
        + '<p>' + t('اكتب كلمة المرور الحالية واختار كلمة جديدة.','Enter your current password and choose a new one.') + '</p>'
        + '<input type="text" autocomplete="username" name="username" hidden tabindex="-1">'
        + '<label for="pb-current">' + t('كلمة المرور الحالية','Current password') + '</label><input id="pb-current" name="current" type="password" autocomplete="current-password" dir="ltr" required>'
        + '<label for="pb-new">' + t('كلمة المرور الجديدة','New password') + '</label><input id="pb-new" name="new" type="password" autocomplete="new-password" dir="ltr" minlength="6" required aria-describedby="pb-pw-hint">'
        + '<p id="pb-pw-hint">' + t('٦ حروف أو أرقام على الأقل.','At least 6 characters.') + '</p>'
        + '<label for="pb-confirm">' + t('تأكيد كلمة المرور الجديدة','Confirm new password') + '</label><input id="pb-confirm" name="confirm" type="password" autocomplete="new-password" dir="ltr" required>'
        + '<div class="pb-pw-result" role="status" aria-live="polite"></div><div class="pb-acts"><button class="pb-save" type="submit">' + t('حفظ كلمة المرور','Save password') + '</button>'
        + '<button class="pb-cancel" type="button">' + t('إلغاء','Cancel') + '</button></div></form>';
      var f = d.querySelector("form"), c = d.querySelector("#pb-current"), n = d.querySelector("#pb-new"), v = d.querySelector("#pb-confirm"),
          result = d.querySelector(".pb-pw-result"), save = d.querySelector(".pb-save"), cancel = d.querySelector(".pb-cancel"), busy = false, saved = false;
      var fields = [c,n,v], username = (u.user_metadata || {}).username || (u.email || "").split("@")[0];
      f.elements.namedItem("username").value = username;
      function message(text, err){ result.textContent = text; if(err) result.setAttribute("data-error", ""); else result.removeAttribute("data-error"); }
      function setBusy(on){
        busy = on; save.disabled = on || saved; cancel.disabled = on;
        fields.forEach(function(i){ i.disabled = on || saved; });
        save.textContent = on ? t('بنحفظ…','Saving…') : t('حفظ كلمة المرور','Save password');
      }
      function reset(){
        f.reset(); f.elements.namedItem("username").value = username;
        saved=false; setBusy(false); message(''); cancel.textContent=t('إلغاء','Cancel');
      }
      d.addEventListener("cancel",function(e){ if(busy) e.preventDefault(); });
      d.addEventListener("close",function(){reset();toggle.focus();});
      cancel.onclick = function(){ if(!busy) d.close(); };
      function fail(text, field){ message(text,true); if(field) field.focus(); }
      f.onsubmit = async function(e){
        e.preventDefault(); if(busy || saved) return;
        if(!c.value) return fail(t('اكتب كلمة المرور الحالية.','Enter your current password.'),c);
        if(n.value.length < 6) return fail(t('كلمة المرور الجديدة لازم تكون ٦ حروف أو أرقام على الأقل.','Use at least 6 characters for the new password.'),n);
        if(c.value === n.value) return fail(t('اختار كلمة مرور غير الحالية.','Choose a different password.'),n);
        if(n.value !== v.value) return fail(t('كلمتا المرور الجديدتان مش متطابقتين.','The new passwords do not match.'),v);
        if(!u.email || !u.id || !sb) return fail(t('ادخل حسابك مرة تانية وبعدين جرّب.','Sign in again and then try again.'));
        setBusy(true); message('');
        var currentPassword = c.value, newPassword = n.value, stage = "verify";
        c.value = n.value = v.value = "";
        try{
          // An isolated in-memory client checks the password without replacing the browser's session.
          var check = window.supabase.createClient(SB_URL, SB_KEY, {auth:{storageKey:"pb-password-check",persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
          var verified = await check.auth.signInWithPassword({email:u.email,password:currentPassword});
          if(verified.error) throw verified.error;
          if(!verified.data || !verified.data.user || verified.data.user.id !== u.id) throw {code:"session_not_found"};
          stage = "update";
          var live = await sb.auth.getUser();
          if(live.error) throw live.error;
          if(!live.data || !live.data.user || live.data.user.id !== u.id) throw {code:"session_not_found"};
          var updated = await sb.auth.updateUser({password:newPassword});
          if(updated.error) throw updated.error;
          if(!updated.data || !updated.data.user || updated.data.user.id !== u.id) throw {code:"session_not_found"};
          saved = true;
          message(t('كلمة المرور اتغيّرت. استخدم الجديدة في الدخول الجاي.','Password changed. Use the new password next time you sign in.'));
          cancel.textContent = t('تم','Done');
        }catch(error){
          var code=error && error.code, status=error && error.status;
          if(stage === "verify" && (code === "invalid_credentials" || /invalid login credentials/i.test(error && error.message || ""))) fail(t('كلمة المرور الحالية مش صحيحة.','The current password is incorrect.'));
          else if(code === "weak_password" || code === "same_password") fail(t('اختار كلمة مرور جديدة مختلفة وأقوى.','Choose a different, stronger password.'));
          else if(code === "session_not_found" || status === 401 || status === 403) fail(t('ادخل حسابك مرة تانية وبعدين جرّب.','Sign in again and then try again.'));
          else if(code === "reauthentication_needed" || code === "reauthentication_not_valid") fail(t('سجّل خروج وادخل تاني، وبعدين غيّر كلمة المرور.','Sign out and sign back in, then try changing your password.'));
          else if(status === 429) fail(t('محاولات كتير. استنى شوية وجرّب تاني.','Too many attempts. Wait a bit and try again.'));
          else fail(t('ما قدرناش نأكد التغيير. اتأكد من النت وجرّب تاني.','We could not confirm the change. Check your connection and try again.'));
        }finally{
          currentPassword = newPassword = "";
          setBusy(false);
          if(saved) cancel.focus(); else c.focus();
        }
      };
      doc.body.appendChild(d);
      return {open:function(){
        if(typeof d.showModal === "function"){ reset(); d.showModal(); c.focus(); }
        else window.alert(t('حدّث المتصفح أو Android System WebView عشان تفتح الإعدادات.','Update your browser or Android System WebView to open settings.'));
      }};
    }

    async function logout(){
      try{
        if(!sb) return false;
        var signedOut = await sb.auth.signOut({scope:"local"});
        if(signedOut.error) return false;
        root.classList.add("pb-check");
        await appCall("setSessionState", false);
        location.replace(LOGIN);
        return true;
      }catch(e){ return false; }
    }
    window.PBLogout = logout;

    setTimeout(function(){ if(!settled) showSplash("بنتحقق من حسابك…", "ثانية واحدة."); }, 350);

    if(!sb){
      showSplash("مش قادرين نفتح صفحة الدخول", "اتأكد إن فيه نت، وبعدين حدّث الصفحة.", true);
      return;
    }

    var timer = setTimeout(function(){
      if(!settled) showSplash("التحقق واخد وقت أطول من المتوقع", "اتأكد من الاتصال وحدّث الصفحة.", true);
    }, 12000);

    sb.auth.getSession().then(function(r){
      clearTimeout(timer);
      var s = r && r.data && r.data.session;
      if(s) unlock(s); else toLogin();
    }, function(){
      clearTimeout(timer);
      showSplash("تعذر التحقق من حسابك", "في مشكلة في الاتصال. حدّث الصفحة وحاول تاني.", true);
    });
  }
})();
