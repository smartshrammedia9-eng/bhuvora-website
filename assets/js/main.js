(function(){
var d=document,$=function(s,c){return(c||d).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
var nav=$('#nav'),bg=$('#burger'),hd=$('header.site');
function setNav(o){nav.classList.toggle('open',o);bg.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);d.body.style.overflow=o?'hidden':''}
bg&&bg.addEventListener('click',function(){setNav(!nav.classList.contains('open'))});
$$('.has-sub>a').forEach(function(a){a.addEventListener('click',function(e){if(innerWidth<=1020){var li=a.parentNode;if(!li.classList.contains('open')){e.preventDefault();li.classList.add('open')}}})});
$$('nav.main a').forEach(function(a){a.addEventListener('click',function(e){if(!e.defaultPrevented)setNav(false)})});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){setNav(false);lb&&lb.classList.remove('on')}});
addEventListener('scroll',function(){hd.classList.toggle('stuck',scrollY>10)},{passive:true});
// active link
var cur=location.pathname.split('/').pop()||'index.html';
$$('nav.main a').forEach(function(a){var h=a.getAttribute('href');if(h===cur||(cur==='index.html'&&h==='./'))a.classList.add('active')});
var prod=['bentonite.html','silica-sand.html','quartz.html','levigated-china-clay.html'];
if(prod.indexOf(cur)>-1){var p=$('nav.main a[href="products.html"]');p&&p.classList.add('active')}
// reveal
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});$$('.rv').forEach(function(el){io.observe(el)})}else{$$('.rv').forEach(function(el){el.classList.add('in')})}
// count-up
$$('[data-count]').forEach(function(el){var n=+el.dataset.count,s=el.dataset.suffix||'',t=0;var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();var st=performance.now();(function f(now){var k=Math.min((now-st)/1200,1);el.textContent=Math.round(n*k)+s;if(k<1)requestAnimationFrame(f)})(st)}});o.observe(el)});
// lightbox
var items=$$('[data-lb]'),lb=$('#lb'),idx=0;
if(lb&&items.length){var im=$('img',lb),cp=$('p',lb);
function show(i){idx=(i+items.length)%items.length;im.src=items[idx].dataset.lb;im.alt=items[idx].dataset.cap||'';cp.textContent=items[idx].dataset.cap||'';lb.classList.add('on')}
items.forEach(function(b,i){b.addEventListener('click',function(){show(i)})});
$('.x',lb).onclick=function(){lb.classList.remove('on')};$('.pv',lb).onclick=function(){show(idx-1)};$('.nx',lb).onclick=function(){show(idx+1)};
lb.addEventListener('click',function(e){if(e.target===lb)lb.classList.remove('on')});
d.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)})}
// form
var f=$('#enquiry');
if(f){var rules={product:function(v){return v!==''||'Select an enquiry type.'},message:function(v){return v.trim().length>=10||'Tell us a little more (at least 10 characters).'},name:function(v){return v.trim().length>=2||'Enter your full name.'},company:function(v){return v.trim().length>=2||'Enter your company name.'},phone:function(v){return /^[+\d][\d\s\-]{7,15}$/.test(v.trim())||'Enter a valid mobile / WhatsApp number.'},email:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)||'Enter a valid business email address.'},city:function(v){return v.trim().length>=2||'Enter your city.'},country:function(v){return v.trim().length>=2||'Enter your country.'}};
function chk(n){var el=f.elements[n],r=rules[n](el.value),w=el.closest('.fld');w.classList.toggle('bad',r!==true);$('.err',w).textContent=r===true?'':r;return r===true}
Object.keys(rules).forEach(function(n){f.elements[n].addEventListener('blur',function(){chk(n)})});
f.addEventListener('submit',function(e){e.preventDefault();var ok=Object.keys(rules).map(chk).every(Boolean);if(!ok){var b=$('.bad input,.bad select,.bad textarea',f);b&&b.focus();return}
var v=function(n){return f.elements[n].value.trim()};
var body='Select for Enquiry: '+v('product')+'\nMessage: '+v('message')+'\n\nFull Name: '+v('name')+'\nCompany Name: '+v('company')+'\nMobile / WhatsApp Number: '+v('phone')+'\nBusiness Email Address: '+v('email')+'\nCity: '+v('city')+'\nCountry: '+v('country');
$('#ok').classList.add('on');
location.href='mailto:evolutionexim.ee@gmail.com?subject='+encodeURIComponent('Enquiry: '+v('product'))+'&body='+encodeURIComponent(body)})}
$$('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
})();
