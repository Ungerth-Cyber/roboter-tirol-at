document.documentElement.classList.add('js');
window.addEventListener('DOMContentLoaded',function(){
  var els=document.querySelectorAll('.rv');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return;}
  var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  els.forEach(function(e,i){e.style.transitionDelay=(e.dataset.d||0)+'ms';io.observe(e)});
});

document.addEventListener('DOMContentLoaded',function(){
  var nav=document.querySelector('.nav');
  var btn=document.querySelector('.nav-toggle');
  if(!nav||!btn) return;
  btn.addEventListener('click',function(){
    var open=nav.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.querySelectorAll('ul a').forEach(function(a){
    a.addEventListener('click',function(){ nav.classList.remove('is-open'); btn.setAttribute('aria-expanded','false'); });
  });
});
