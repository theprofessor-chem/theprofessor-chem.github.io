(function(){
  var D=window.PROF,$=function(i){return document.getElementById(i)};
  var T=new URLSearchParams(location.search).get('t'),ST=null;try{ST=localStorage.getItem('prof_t')}catch(e){}
  if(!D.tracks[T]&&D.tracks[ST]&&!document.body.hasAttribute('data-chooser')){T=ST;var u=new URLSearchParams(location.search);u.set('t',T);history.replaceState(null,'',location.pathname+'?'+u.toString())}
  if(D.tracks[T]){try{localStorage.setItem('prof_t',T)}catch(e){}}
  if(!document.body.hasAttribute('data-chooser')&&!D.tracks[T]){location.replace('index.html');return}
  var L=T==='lang';function t(ar,en){return L?en:ar}
  function esc(s){var d=document.createElement('div');d.textContent=s==null?'':s;return d.innerHTML}
  function lvl(l){return '<span class="pill gold">'+esc(l)+'</span>'}
  function fmt(d){var p=d.split('-');var m=L?['January','February','March','April','May','June','July','August','September','October','November','December']:['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];return +p[2]+' '+m[+p[1]-1]+' '+p[0]}
  function btn(url,on,off){return url?'<a class="btn" href="'+esc(url)+'" target="_blank" rel="noopener">'+on+'</a>':'<span class="btn off">'+off+'</span>'}
  function note(t){return t?'<p class="note">'+esc(t)+'</p>':''}
  function title(t){return '<h3 dir="auto">'+esc(t)+'</h3>'}
  var R={
    videos:function(x){var media=x.youtube?'<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(x.youtube)+'" title="'+esc(x.title)+'" allowfullscreen loading="lazy"></iframe></div>':'<div class="ph"><span>'+t('الفيديو قريبًا','Video coming soon')+'</span></div>';return '<article class="item">'+media+title(x.title)+'<div class="meta">'+lvl(x.level)+(x.topic?'<span class="en">'+esc(x.topic)+'</span>':'')+'</div></article>'},
    notes:function(x){return '<article class="item">'+title(x.title)+'<div class="meta">'+lvl(x.level)+'</div>'+note(x.note)+btn(x.link,t('فتح الملف','Open file'),t('قريبًا','Coming soon'))+'</article>'},
    homework:function(x){return '<article class="item">'+title(x.title)+'<div class="meta">'+lvl(x.level)+(x.due?'<span class="pill">'+t('موعد التسليم: ','Due: ')+fmt(x.due)+'</span>':'')+'</div>'+note(x.note)+(x.link?btn(x.link,t('فتح الواجب','Open homework'),''):'')+'</article>'},
    exams:function(x){return '<article class="item">'+title(x.title)+'<div class="meta">'+lvl(x.level)+'</div>'+note(x.note)+btn(x.url,t('ابدأ الامتحان','Start exam'),t('قريبًا','Coming soon'))+'</article>'},
    reports:function(x){return '<article class="item">'+title(x.title)+'<div class="meta">'+lvl(x.level||'')+(x.date?'<span class="pill">'+fmt(x.date)+'</span>':'')+'</div>'+note(x.note)+(x.link?btn(x.link,t('فتح التقرير','Open report'),''):'')+'</article>'}
  };
  var NAMES=L?{videos:'Videos',notes:'Notes & Summaries',homework:'Homework',exams:'Exams',reports:'Results & Reports'}:{videos:'فيديوهات',notes:'مذكرات وملخصات',homework:'واجبات',exams:'امتحانات',reports:'نتائج وتقارير'};
  function ct(c){return L&&c.en?c.en:c.title}
  var ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';
  function items(s,c){return (D[s]||[]).filter(function(x){return x.chapter===c&&x.track===T})}
  function count(s,c){var n=items(s,c).length;return n===0?t('لا توجد عناصر بعد','No items yet'):n===1?t('عنصر واحد','1 item'):n+t(' عناصر',' items')}
  function empty(){return '<div class="empty">'+t('لا يوجد محتوى هنا بعد. سيُضاف قريبًا.','Nothing here yet. Coming soon.')+'</div>'}
  var f=$('folders');
  if(f){var s=f.getAttribute('data-section');
    f.innerHTML=D.chapters.map(function(c){return '<a class="card folder" href="chapter.html?s='+s+'&c='+encodeURIComponent(c.id)+'"><div class="ic">'+ICON+'</div><h3>'+esc(ct(c))+'</h3><p>'+count(s,c.id)+'</p></a>'}).join('')}
  var ce=$('chapter');
  if(ce){var q=new URLSearchParams(location.search),s2=q.get('s'),id=q.get('c'),c=D.chapters.filter(function(x){return x.id===id})[0];
    if(!c||!R[s2]){ce.innerHTML=empty()}else{
      $('ch-title').textContent=ct(c);$('ch-sec').textContent=NAMES[s2];document.title=ct(c)+' | '+NAMES[s2]+' | '+t('ذا بروفيسور','The Professor');
      $('ch-back').setAttribute('href',s2+'.html');
      var l=items(s2,id);ce.innerHTML=l.length?l.map(R[s2]).join(''):empty();
      var a=document.querySelector('nav a[href="'+s2+'.html"]');if(a)a.className='on'}}
  var DICT={'ذا بروفيسور':'The Professor','أحمد جمال':'Ahmed Gamal','فيديوهات':'Videos','مذكرات':'Notes','واجبات':'Homework','امتحانات':'Exams','نتائج':'Results','مذكرات وملخصات':'Notes & Summaries','نتائج وتقارير':'Results & Reports','شرح الدروس خطوة بخطوة.':'Lessons explained step by step.','مذكرات وملخصات جاهزة للمراجعة.':'Notes and summaries ready for revision.','المطلوب ومواعيد التسليم.':'What to do, and when it is due.','امتحانات للتدريب والمراجعة.':'Exams for practice and revision.','متابعة مستوى الطلاب.':"Tracking students' progress.",'اختر الباب لعرض محتواه.':'Choose a chapter to see its content.','← كل الأبواب':'← All chapters','شرح كيمياء الثانوية العامة بطريقة مرتبة وواضحة: فيديوهات ومذكرات وواجبات وامتحانات في مكان واحد.':'Secondary chemistry explained clearly and in order: videos, notes, homework and exams in one place.','ذا بروفيسور · أحمد جمال · كيمياء الثانوية العامة':'The Professor · Ahmed Gamal · Secondary Chemistry'};
  function translate(){
    document.documentElement.setAttribute('lang','en');document.documentElement.setAttribute('dir','ltr');document.body.classList.add('lang');
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,L2=[];while(n=w.nextNode())L2.push(n);
    L2.forEach(function(n){var k=n.nodeValue.trim();if(DICT[k])n.nodeValue=DICT[k]});
    var top=document.querySelector('a.back');if(top&&top.textContent.indexOf('←')===0&&DICT[top.textContent.trim()])top.textContent=DICT[top.textContent.trim()];
    document.title=document.title.replace('ذا بروفيسور','The Professor')}
  if(D.tracks[T]){
    var other=T==='ar'?'lang':'ar',q2=new URLSearchParams(location.search);q2.set('t',other);
    var bar=document.createElement('div');bar.className='trackbar';
    bar.innerHTML='<div class="wrap"><span>'+t('المسار: ','Track: ')+'<b>'+esc(L?'Languages':D.tracks[T].title)+'</b></span><a href="'+location.pathname.split('/').pop()+'?'+q2.toString()+'" data-keep="1">'+t('تبديل إلى '+D.tracks[other].title,'Switch to Arabic')+'</a></div>';
    var hd=document.querySelector('header.top');hd.parentNode.insertBefore(bar,hd.nextSibling);
    var tg=document.querySelector('.hero .tag');if(tg)tg.textContent=L?'Chemistry · Languages':'كيمياء · '+D.tracks[T].title.replace('كيمياء ','');
    if(L)translate();
    var hh=document.querySelector('.hero h1');
    Array.prototype.forEach.call(document.querySelectorAll('a[href]'),function(l){
      var h=l.getAttribute('href');
      if(l.hasAttribute('data-keep')||/^(https?:|#)/.test(h)||h==='index.html'||h.indexOf('t=')>-1)return;
      l.setAttribute('href',h+(h.indexOf('?')<0?'?':'&')+'t='+T)});
  }
})();
