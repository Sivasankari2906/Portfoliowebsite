(function(){
 var root=document.documentElement;root.classList.add('js');
 var key='theme',btn=document.getElementById('theme-btn');
 function current(){var t=root.getAttribute('data-theme');if(t)return t;return window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
 function label(){if(btn)btn.textContent=current()==='dark'?'Light theme':'Dark theme';}
 try{var s=localStorage.getItem(key);if(s==='light'||s==='dark')root.setAttribute('data-theme',s);}catch(e){}
 label();
 if(btn)btn.addEventListener('click',function(){var n=current()==='dark'?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem(key,n);}catch(e){}label();});
 var mb=document.getElementById('menu-btn'),nav=document.getElementById('site-nav');
 if(mb&&nav){mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded','false');}});}
 var links=[].slice.call(document.querySelectorAll('nav a[href^="#"]'));
 var secs=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1));}).filter(Boolean);
 function spy(){var y=window.scrollY+120,cur=secs[0];secs.forEach(function(s){if(s.offsetTop<=y)cur=s;});
  if(window.innerHeight+window.scrollY>=document.body.scrollHeight-4)cur=secs[secs.length-1];
  links.forEach(function(a){var on=cur&&a.getAttribute('href')==='#'+cur.id;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});}
 window.addEventListener('scroll',spy,{passive:true});window.addEventListener('resize',spy);spy();
})();
