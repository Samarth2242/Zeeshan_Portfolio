(function(){var R=document.documentElement,tb=document.getElementById('th');
if(tb)tb.addEventListener('click',function(){var d=R.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');R.setAttribute('data-theme',d==='dark'?'light':'dark')});
var cp=document.querySelector('.cp');
if(cp)cp.addEventListener('click',function(){var t=cp.getAttribute('data-copy');function done(){cp.textContent='Copied';cp.classList.add('ok');setTimeout(function(){cp.textContent='Copy';cp.classList.remove('ok')},1600)}
try{navigator.clipboard.writeText(t).then(done,done)}catch(e){done()}});
var pn=document.querySelector('.panel'),tl=document.getElementById('tilt');
if(pn&&tl&&matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){pn.addEventListener('pointermove',function(e){var r=pn.getBoundingClientRect();tl.style.transform='translate('+((e.clientX-r.left)/r.width-.5)*-28+'px,'+((e.clientY-r.top)/r.height-.5)*-20+'px)'});pn.addEventListener('pointerleave',function(){tl.style.transform=''})}
var rv=[].slice.call(document.querySelectorAll('.photo,#about .about>div:last-child>details,.tile,.col,.hob article,.skillcard'));
rv.forEach(function(el,i){el.classList.add('rv');el.style.transitionDelay=(i%3)*90+'ms'});
if('IntersectionObserver' in window){var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add('in');ro.unobserve(t);setTimeout(function(){t.classList.remove('rv','in');t.style.transitionDelay=''},1300)}})},{threshold:.12});rv.forEach(function(el){ro.observe(el)})}else{rv.forEach(function(el){el.classList.add('in')})}})();
(function(){var links=[].slice.call(document.querySelectorAll('nav a.t'));
if(!('IntersectionObserver' in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-40% 0px -55% 0px'});
['about','profile','hobbies'].forEach(function(id){var el=document.getElementById(id);if(el)io.observe(el)});})();

(function(){var pg=document.getElementById('pg'),tk=0;
function up(){tk=0;var h=document.documentElement.scrollHeight-innerHeight;pg.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'}
addEventListener('scroll',function(){if(!tk){tk=1;requestAnimationFrame(up)}},{passive:true});up();
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function run(el){var to=+el.getAttribute('data-count');if(rm){el.textContent=to;return}var t0=performance.now();(function f(n){var p=Math.min(1,(n-t0)/1500),e=p===1?1:1-Math.pow(2,-10*p);el.textContent=Math.round(to*e);if(p<1)requestAnimationFrame(f)})(t0)}
var ts=[].slice.call(document.querySelectorAll('[data-count],.tl'));
if('IntersectionObserver' in window){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(e.target.hasAttribute('data-count'))run(e.target);else e.target.classList.add('go');o.unobserve(e.target)}})},{threshold:.4});ts.forEach(function(el){if(el.hasAttribute('data-count'))el.textContent='0';o.observe(el)})}
else ts.forEach(function(el){el.classList.add('go')})})();

(function(){var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,E='cubic-bezier(.16,1,.3,1)';
[].forEach.call(document.querySelectorAll('details'),function(d){var sm=d.querySelector('summary'),a=null;d.classList.toggle('o',d.open);
function end(open){d.open=open;d.style.overflow='';a=null}
sm.addEventListener('click',function(e){e.preventDefault();
if(rm||!d.animate){d.open=!d.open;d.classList.toggle('o',d.open);return}
if(a){a.onfinish=a.oncancel=null;a.cancel();a=null}
var h0=d.offsetHeight;d.style.overflow='hidden';
if(d.open){d.classList.remove('o');var h1=sm.offsetHeight+parseFloat(getComputedStyle(sm).marginBottom);a=d.animate([{height:h0+'px'},{height:h1+'px'}],{duration:520,easing:E});a.onfinish=function(){end(false)}}
else{d.open=true;d.classList.add('o');var h2=d.offsetHeight;a=d.animate([{height:h0+'px'},{height:h2+'px'}],{duration:520,easing:E});a.onfinish=function(){end(true)}}
})})})();
