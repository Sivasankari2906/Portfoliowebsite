(function(){
var d=document,root=d.documentElement,$=function(s,c){return(c||d).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* theme */
var tb=$('#theme-btn'),meta=$('meta[name=theme-color]');
function isLight(){var t=root.dataset.theme;return t?t==='light':matchMedia('(prefers-color-scheme: light)').matches}
function paint(){var l=isLight();tb.setAttribute('aria-label',l?'Switch to dark theme':'Switch to light theme');if(meta)meta.content=l?'#f6f8fc':'#0b1020'}
tb.addEventListener('click',function(){var t=isLight()?'dark':'light';root.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}paint()});paint();
/* mobile menu */
var mb=$('#menu-btn'),nav=$('#nav');
function menu(o){nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)}
mb.addEventListener('click',function(){menu(mb.getAttribute('aria-expanded')!=='true')});
nav.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&mb.getAttribute('aria-expanded')==='true'){menu(false);mb.focus()}});
/* progress */
var bar=$('#progress'),tick=false;
function prog(){tick=false;var h=root.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(prog)}},{passive:true});prog();
/* scroll spy + reveal */
if('IntersectionObserver' in window){
var links=$$('nav a'),map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.removeAttribute('aria-current')});var a=map[e.target.id];if(a)a.setAttribute('aria-current','true')}})},{rootMargin:'-45% 0px -50% 0px'});
Object.keys(map).forEach(function(id){var s=d.getElementById(id);if(s)spy.observe(s)});
var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.05});
$$('.reveal').forEach(function(el){rv.observe(el)});
}else{$$('.reveal').forEach(function(el){el.classList.add('in')})}
/* screenshot switcher */
$$('.switch').forEach(function(sw){var shots=$$('.shot',sw.parentNode);$$('button',sw).forEach(function(b){b.addEventListener('click',function(){$$('button',sw).forEach(function(x){x.setAttribute('aria-pressed',x===b)});shots.forEach(function(s,i){s.classList.toggle('on',i===+b.dataset.i)})})})});
/* lightbox */
var lb=$('#lb'),li=$('#lb-img'),opener=null;
if(lb&&lb.showModal){
$$('[data-full]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();opener=a;li.src=a.getAttribute('href');li.alt=a.dataset.alt||'';lb.showModal();$('.lb-x',lb).focus()})});
lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
lb.addEventListener('close',function(){li.removeAttribute('src');if(opener){opener.focus();opener=null}});
}
})();
