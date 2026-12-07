(function(){
  'use strict';
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var bar=document.getElementById('bar');
  function onScroll(){
    var h=document.documentElement.scrollHeight-innerHeight;
    if(bar) bar.style.transform='scaleX('+Math.min(h>0?scrollY/h:0,1)+')';
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();
  var h1=document.querySelector('.h1');
  if(h1) requestAnimationFrame(function(){h1.classList.add('in')});
  var rev=$$('.reveal');
  if(!('IntersectionObserver' in window)||reduce){rev.forEach(function(e){e.classList.add('in')})}
  else{
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
    },{rootMargin:'0px 0px -8% 0px',threshold:.08});
    rev.forEach(function(e){io.observe(e)});
  }
  var fns=$$('.fn'), notes=$$('.note');
  function match(b,cls){notes.forEach(function(x){ if(x.getAttribute('data-n')===b.getAttribute('data-n')) x.classList.toggle(cls,true) })}
  function clear(cls){notes.forEach(function(x){x.classList.remove(cls)})}
  fns.forEach(function(b){
    b.addEventListener('click',function(){
      var open=b.getAttribute('aria-expanded')==='true';
      b.setAttribute('aria-expanded',open?'false':'true');
      notes.forEach(function(x){
        if(x.getAttribute('data-n')===b.getAttribute('data-n')) x.classList.toggle('open',!open);
      });
    });
    b.addEventListener('mouseenter',function(){match(b,'hover')});
    b.addEventListener('focus',function(){match(b,'hover')});
    b.addEventListener('mouseleave',function(){clear('hover')});
    b.addEventListener('blur',function(){clear('hover')});
  });
  $$('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href'); if(!id||id.length<2)return;
      var t=document.querySelector(id); if(!t)return;
      e.preventDefault();
      scrollTo({top:t.getBoundingClientRect().top+scrollY-84,behavior:reduce?'auto':'smooth'});
    });
  });
})();
