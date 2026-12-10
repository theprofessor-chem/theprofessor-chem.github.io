/* ذا بروفيسور — shell renderer (redesign, Dec 2026)
   Reads window.PROF from assets/data.js and fills the shell pages.
   Tracks: "ar" (كيمياء عربي) and "lang" (كيمياء لغات). */
(function(){
  var D=window.PROF;
  var $=function(i){return document.getElementById(i)};
  var params=new URLSearchParams(location.search);
  var chooser=document.body.hasAttribute('data-chooser');
  var T=params.get('t'),ST=null;
  try{ST=localStorage.getItem('prof_t')}catch(e){}
  if(!D.tracks[T]&&D.tracks[ST]&&!chooser){T=ST;params.set('t',T);history.replaceState(null,'',location.pathname+'?'+params.toString())}
  if(D.tracks[T]){try{localStorage.setItem('prof_t',T)}catch(e){}}
  if(!chooser&&!D.tracks[T]){location.replace('index.html');return}
  var L=T==='lang';
  function t(ar,en){return L?en:ar}
  function esc(s){var d=document.createElement('div');d.textContent=s==null?'':s;return d.innerHTML}
  var ARD=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function num(n){return String(n)}
  function fmtDate(d){var p=d.split('-');var m=L?['January','February','March','April','May','June','July','August','September','October','November','December']:['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];return num(+p[2])+' '+m[+p[1]-1]+' '+num(p[0])}

  var ICONS={
    videos:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/></svg>',
    notes:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/></svg>',
    homework:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/></svg>',
    exams:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6M10 4v6l-5 9a1.5 1.5 0 0 0 1.3 2.2h11.4A1.5 1.5 0 0 0 19 19l-5-9V4"/></svg>',
    reports:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>',
    folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>'
  };
  var NAMES=L?{videos:'Videos',notes:'Notes & Summaries',homework:'Homework',exams:'Exams',reports:'Results & Reports'}
                 :{videos:'فيديوهات',notes:'مذكرات وملخصات',homework:'واجبات',exams:'امتحانات',reports:'نتائج وتقارير'};

  function items(s,c){return (D[s]||[]).filter(function(x){return x.chapter===c&&x.track===T})}
  function all(s){return (D[s]||[]).filter(function(x){return x.track===T})}
  function count(s,c){var n=items(s,c).length;return n===0?t('لا توجد عناصر بعد','No items yet'):n===1?t('عنصر واحد','1 item'):num(n)+t(' عناصر',' items')}
  function ct(c){return L&&c.en?c.en:c.title}
  function empty(){return '<div class="empty">'+t('لا يوجد محتوى هنا بعد. سيُضاف قريبًا.','Nothing here yet. Coming soon.')+'</div>'}
  function btn(url,on,off){
    if(url)return '<a class="btn" href="'+esc(url)+'"'+(/^https?:/.test(url)?' target="_blank" rel="noopener"':'')+'>'+on+'</a>';
    return '<span class="btn off">'+(off||t('قريبًا','Coming soon'))+'</span>';
  }
  function note(x){return x?'<p class="note">'+esc(x)+'</p>':''}
  function head(s,x){
    return '<div class="item-h"><span class="iic">'+(ICONS[s]||ICONS.folder)+'</span><div class="ib"><h3 dir="auto">'+esc(x.title)+'</h3><div class="meta">'+lvl(x.level)+(x.topic?'<span class="en pill grey">'+esc(x.topic)+'</span>':'')+'</div></div></div>';
  }
  function lvl(l){return l?'<span class="pill gold">'+esc(l)+'</span>':''}
  var R={
    videos:function(x){
      var media=x.youtube?'<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(x.youtube)+'" title="'+esc(x.title)+'" allowfullscreen loading="lazy"></iframe></div>':'<div class="ph"><span>'+t('الفيديو قريبًا','Video coming soon')+'</span></div>';
      return '<article class="item">'+media+head('videos',x)+'</article>'},
    notes:function(x){return '<article class="item">'+head('notes',x)+note(x.note)+'<div class="item-a">'+btn(x.link,t('فتح الملف','Open file'))+'</div></article>'},
    homework:function(x){return '<article class="item">'+head('homework',x)+(x.due?'<div class="meta"><span class="pill">'+t('موعد التسليم: ','Due: ')+fmtDate(x.due)+'</span></div>':'')+note(x.note)+'<div class="item-a">'+btn(x.link,t('فتح الواجب','Open homework'))+'</div></article>'},
    exams:function(x){return '<article class="item">'+head('exams',x)+note(x.note)+'<div class="item-a">'+btn(x.url,t('ابدأ الامتحان','Start exam'))+'</div></article>'},
    reports:function(x){return '<article class="item">'+head('reports',x)+(x.date?'<div class="meta"><span class="pill">'+fmtDate(x.date)+'</span></div>':'')+note(x.note)+'<div class="item-a">'+btn(x.link,t('فتح التقرير','Open report'))+'</div></article>'}
  };

  /* section page: chapter folders */
  var f=$('folders');
  if(f){
    var s=f.getAttribute('data-section');
    f.innerHTML=D.chapters.map(function(c,i){
      return '<a class="card folder" href="chapter.html?s='+s+'&c='+encodeURIComponent(c.id)+'"><span class="fnum">'+num(i+1)+'</span><div class="body"><h3>'+esc(ct(c))+'</h3><p>'+count(s,c.id)+'</p></div><span class="go">'+(L?'›':'‹')+'</span></a>';
    }).join('');
  }

  /* chapter page: items */
  var ce=$('chapter');
  if(ce){
    var q=new URLSearchParams(location.search),s2=q.get('s'),id=q.get('c');
    var c=D.chapters.filter(function(x){return x.id===id})[0];
    if(!c||!R[s2]){ce.innerHTML=empty()}
    else{
      var tt=$('ch-title'),ss=$('ch-sec');
      if(tt)tt.textContent=ct(c);
      if(ss)ss.textContent=NAMES[s2];
      document.title=ct(c)+' | '+NAMES[s2]+' | '+t('ذا بروفيسور','The Professor');
      var bk=$('ch-back');if(bk){bk.setAttribute('href',s2+'.html');bk.textContent=(L?'← All chapters':'← كل الأبواب')}
      var cr=$('ch-crumb');if(cr)cr.textContent=NAMES[s2];
      var list=items(s2,id);
      ce.innerHTML=list.length?list.map(R[s2]).join(''):empty();
      var a=document.querySelector('nav a[href="'+s2+'.html"]');if(a)a.classList.add('on');
    }
  }

  /* counts + stats */
  function countAll(s){return (D[s]||[]).length}
  var statMap=chooser
    ? {exams:countAll('exams'),homework:countAll('homework'),videos:countAll('videos'),notes:countAll('notes'),reports:countAll('reports')}
    : {exams:all('exams').length,homework:all('homework').length,videos:all('videos').length,notes:all('notes').length,reports:all('reports').length};
  Array.prototype.forEach.call(document.querySelectorAll('[data-count]'),function(el){
    var k=el.getAttribute('data-count'),n=statMap[k];
    if(n===undefined)return;
    el.textContent=n===1?t('عنصر واحد','1 item'):num(n)+t(' عنصر',' items');
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-stat]'),function(el){
    var k=el.getAttribute('data-stat'),n;
    if(k==='chapters')n=D.chapters.length;else n=statMap[k]||0;
    var b=el.querySelector('b');if(b)b.textContent=num(n);
  });

  /* English branch: translate the shell */
  var DICT={
    'ذا بروفيسور':'The Professor','ذا بروفيسور · أحمد جمال':'The Professor · Ahmed Gamal','أحمد جمال':'Ahmed Gamal',
    'كيمياء الثانوية العامة':'Secondary Chemistry','كيمياء · الثانوية العامة':'Chemistry · Secondary',
    'فيديوهات':'Videos','مذكرات':'Notes','واجبات':'Homework','امتحانات':'Exams','نتائج':'Results',
    'مذكرات وملخصات':'Notes & Summaries','نتائج وتقارير':'Results & Reports',
    'شرح الدروس خطوة بخطوة.':'Lessons explained step by step.',
    'مذكرات وملخصات جاهزة للمراجعة.':'Notes and summaries ready for revision.',
    'المطلوب ومواعيد التسليم.':'What to do, and when it is due.',
    'امتحانات للتدريب والمراجعة.':'Exams for practice and revision.',
    'متابعة مستوى الطلاب.':"Tracking students' progress.",
    'اختر الباب لعرض محتواه.':'Choose a chapter to see its content.',
    '← كل الأبواب':'← All chapters',
    'اختر مسارك':'Choose your track',
    'اختر مسارك لتبدأ.':'Choose your track to begin.',
    'ابدأ من هنا':'Start here','كل الأقسام':'All sections','الأقسام':'Sections',
    'شرح كيمياء الثانوية العامة بطريقة مرتبة وواضحة: فيديوهات ومذكرات وواجبات وامتحانات في مكان واحد.':'Secondary chemistry explained clearly and in order: videos, notes, homework and exams in one place.',
    'ذا بروفيسور · أحمد جمال · كيمياء الثانوية العامة':'The Professor · Ahmed Gamal · Secondary Chemistry',
    'أبواب':'Chapters','عناصر':'items','أقسام':'sections',
    'ابدأ من الامتحانات':'Start with the exams','الواجبات':'Homework','الرئيسية':'Home',
    'خمسة أقسام · خمسة أبواب':'Five sections · five chapters','نفس المحتوى · نفس الترتيب':'Same content · same order',
    'جاهز تبدأ؟':'Ready to start?','كل الامتحانات':'All exams','امتحانات':'Exams','واجبات':'Homework','نتائج':'Results',
    'امتحانات الباب الأول والتاني شغالة الآن بدرجة فورية.':'Chapter One and Two exams are live now, with an instant score.',
    'متابعة مستوى الطلاب.':'Tracking students\' progress.'
  };
  function translate(){
    document.documentElement.setAttribute('lang','en');document.documentElement.setAttribute('dir','ltr');
    document.body.classList.add('lang');
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,nodes=[];
    while(n=w.nextNode())nodes.push(n);
    nodes.forEach(function(x){var k=x.nodeValue.trim();if(DICT[k])x.nodeValue=DICT[k]});
    Array.prototype.forEach.call(document.querySelectorAll('[data-en]'),function(el){el.textContent=el.getAttribute('data-en')});
    document.title=document.title.replace(/ذا بروفيسور/g,'The Professor');
  }

  if(D.tracks[T]){
    var other=T==='ar'?'lang':'ar',q2=new URLSearchParams(location.search);q2.set('t',other);
    var bar=document.createElement('div');bar.className='trackbar';
    bar.innerHTML='<div class="wrap"><span>'+t('المسار: ','Track: ')+'<b>'+esc(L?(D.tracks[T].en||D.tracks[T].title):D.tracks[T].title)+'</b></span><a href="'+location.pathname.split('/').pop()+'?'+q2.toString()+'" data-keep="1">'+t('تبديل إلى '+D.tracks[other].title,'Switch to Arabic')+'</a></div>';
    var hd=document.querySelector('header.top');
    if(hd)hd.parentNode.insertBefore(bar,hd.nextSibling);
    var tg=document.querySelector('.hero .tag');
    if(tg)tg.innerHTML='<i></i>'+(L?'Chemistry · Languages':'كيمياء · '+D.tracks[T].title.replace('كيمياء ',''));
    if(L)translate();
    Array.prototype.forEach.call(document.querySelectorAll('a[href]'),function(l){
      var h=l.getAttribute('href');
      if(!h||l.hasAttribute('data-keep')||/^(https?:|#|mailto:|tel:)/.test(h)||h==='index.html'||h.indexOf('t=')>-1)return;
      l.setAttribute('href',h+(h.indexOf('?')<0?'?':'&')+'t='+T)});
  }
})();
