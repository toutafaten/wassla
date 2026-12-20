(function(){var h=document.documentElement;
document.querySelectorAll('.lg button').forEach(function(x){x.addEventListener('click',function(){location.href=x.dataset.href})});
var IOS={'com.wassla.app':'https://apps.apple.com/fr/app/wassla/id6624296769'};
if(/iPhone|iPad|iPod/.test(navigator.userAgent)){document.querySelectorAll('header .act a.btn,.mobile-cta a').forEach(function(a){var k=Object.keys(IOS).filter(function(i){return a.href.indexOf(i)>-1})[0];if(k)a.href=IOS[k]})}
var m=null;try{m=localStorage.getItem('wt')}catch(e){}
if(m!=='dark'&&m!=='light')m='light';h.dataset.theme=m;
document.getElementById('th').addEventListener('click',function(){var d=h.dataset.theme==='dark'?'light':'dark';h.dataset.theme=d;try{localStorage.setItem('wt',d)}catch(e){}});
var mb=document.getElementById('menu'),hd=document.querySelector('header');
if(mb){mb.addEventListener('click',function(){var o=hd.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false')});
document.querySelectorAll('header nav a').forEach(function(a){a.addEventListener('click',function(){hd.classList.remove('open');mb.setAttribute('aria-expanded','false')})})}
document.querySelectorAll('header nav a').forEach(function(a){var p=a.pathname.replace(/\/$/,'')||'/',c=location.pathname.replace(/\/$/,'')||'/';a.classList.toggle('active',!a.hash&&p===c&&p.replace(/^\/(ar|en)/,'')!=='')});
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,bar=document.createElement('div');bar.id='bar';document.body.appendChild(bar);
function sc(){var y=scrollY,x=document.documentElement.scrollHeight-innerHeight;hd.classList.toggle('sc',y>8);bar.style.width=(x>0?y/x*100:0)+'%'}
addEventListener('scroll',sc,{passive:true});sc();
var a=document.querySelector('.hero .acts');
if(a){a.insertAdjacentHTML('afterend','<div class="chips" aria-hidden="true">'+[['Ride','سيارة أجرة','Ride'],['Repas','وجبات','Food'],['Courses','مشتريات','Groceries'],['Colis','طرود','Parcels']].map(function(c){return '<span class="chip"><span class="fr">'+c[0]+'</span><span class="ar">'+c[1]+'</span><span class="en">'+c[2]+'</span></span>'}).join('')+'</div>');
var ch=document.querySelectorAll('.chip'),i=0;function tick(){ch.forEach(function(c,k){c.classList.toggle('on',k===i)});i=(i+1)%ch.length}
tick();if(!rm)setInterval(tick,1800)}
if(!rm&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.hero h1,.hero p,.hero .acts,.chk li,main h2,.lead,.svc>div,.steps li,.pan,.tile,.ben li,.gal img,details,.office,.tl-i,.ab-fan,.ab-dark p,.why-card,.rev-card').forEach(function(el){if(el.closest('.hx'))return;var p=el.parentElement,idx=Array.prototype.indexOf.call(p.children,el);el.style.setProperty('--d',Math.min(idx,5)*.08+'s');el.classList.add('rv');io.observe(el)})}})();

(function(){var r=document.querySelector('.hx');if(!r)return;
var tabs=[].slice.call(r.querySelectorAll('[role=tab]')),ps=r.querySelectorAll('.hx-panel'),sh=r.querySelectorAll('.hx-shot'),i=0,t=null;
function go(n){i=n;tabs.forEach(function(b,k){b.setAttribute('aria-selected',k===n?'true':'false');b.tabIndex=k===n?0:-1});
[].forEach.call(ps,function(p,k){p.classList.toggle('on',k===n)});[].forEach.call(sh,function(p,k){p.classList.toggle('on',k===n)})}
function stop(){if(t){clearInterval(t);t=null}}
function auto(){stop();if(!matchMedia('(prefers-reduced-motion:reduce)').matches)t=setInterval(function(){go((i+1)%tabs.length)},6000)}
tabs.forEach(function(b,k){b.addEventListener('click',function(){go(k);stop()});
b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;if(document.documentElement.dir==='rtl')d=-d;e.preventDefault();var n=(i+d+tabs.length)%tabs.length;go(n);tabs[n].focus();stop()})});
auto()})();

(function(){var r=document.querySelector('.hx');if(!r)return;var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!rm&&matchMedia('(pointer:fine)').matches){r.addEventListener('pointermove',function(e){var b=r.getBoundingClientRect();r.style.setProperty('--mx',((e.clientX-b.left)/b.width-.5).toFixed(3));r.style.setProperty('--my',((e.clientY-b.top)/b.height-.5).toFixed(3))});r.addEventListener('pointerleave',function(){r.style.setProperty('--mx',0);r.style.setProperty('--my',0)})}
var ns=document.querySelectorAll('.trust-num');if(rm||!ns.length||!('IntersectionObserver' in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var t=e.target.firstChild,n=parseInt(t.nodeValue,10),s=null;if(isNaN(n))return;
function f(ts){s=s||ts;var p=Math.min((ts-s)/1100,1);t.nodeValue=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)}t.nodeValue='0';requestAnimationFrame(f)})},{threshold:.6});
ns.forEach(function(x){if(x.firstChild&&x.firstChild.nodeType===3)io.observe(x)})})();
