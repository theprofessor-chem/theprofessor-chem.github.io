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
      ".pb-user .out{border:0;background:#eef2f5;color:#22333f;font-size:12.5px;font-weight:700;border-radius:999px;padding:5px 12px;cursor:pointer;font-family:inherit;line-height:1.6}",
      ".pb-user .out:hover{background:#e1e9ee}",
      ".pb-user .out:disabled{opacity:.6;cursor:default}",
      "@media(max-width:430px){.pb-user{padding:3px 4px}.pb-user .nm{display:none}}"
    ].join("\n");

    var st = doc.createElement("style");
    st.appendChild(doc.createTextNode(CSS));
    (doc.head || root).appendChild(st);

    var sb = window.PB || (window.supabase ? (window.PB = window.supabase.createClient(SB_URL, SB_KEY)) : null);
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
      try { doc.dispatchEvent(new CustomEvent("pb-auth", {detail: session})); } catch(e) {}
    }

    function addChip(session){
      var host = doc.querySelector("header.top .wrap") || doc.querySelector("header");
      if(!host){
        if(doc.readyState === "loading"){
          doc.addEventListener("DOMContentLoaded", function(){ addChip(session); });
        }
        return;
      }
      if(host.querySelector(".pb-user")) return;
      var u = session.user || {}, meta = u.user_metadata || {};
      var name = meta.username || (u.email || "").split("@")[0] || "حسابي";
      var el = doc.createElement("div");
      el.className = "pb-user";
      el.innerHTML = '<span class="av">' + esc(name.charAt(0)) + '</span><span class="nm">' + esc(name)
        + '</span><button type="button" class="out">خروج</button>';
      var btn = el.querySelector(".out");
      btn.onclick = function(){
        btn.disabled = true; btn.textContent = "بنخرج…";
        if(!sb){ location.replace(LOGIN); return; }
        sb.auth.signOut().then(function(){ location.replace(LOGIN); }, function(){ location.replace(LOGIN); });
      };
      host.appendChild(el);
    }

    /* أي زرار خروج تاني في الصفحات يقدر ينادي الدالة دي */
    window.PBLogout = function(){
      if(sb) sb.auth.signOut().then(function(){ location.replace(LOGIN); }, function(){ location.replace(LOGIN); });
      else location.replace(LOGIN);
    };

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
