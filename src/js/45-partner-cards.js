  var deck=$('#deck');
  if(deck){
    var hov=matchMedia('(hover:hover)');
    $$('.pc',deck).forEach(function(b){b.addEventListener('click',function(){if(hov.matches)return;var on=b.getAttribute('aria-pressed')!=='true';$$('.pc',deck).forEach(function(o){o.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed',on?'true':'false')})});
    if(!reduce&&'IntersectionObserver' in window){deck.classList.add('deal');var dio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){deck.classList.add('dealt');dio.disconnect()}})},{rootMargin:'0px 0px -12% 0px'});dio.observe(deck)}
  }
