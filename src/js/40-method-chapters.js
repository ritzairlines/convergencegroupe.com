  var chs=$$('.ch'),links=$$('#toc a'),rail=$('#toc');
  function setActive(i){links.forEach(function(a,j){a.classList.toggle('on',j===i);if(j===i)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});if(rail&&links[i]){var li=links[i].parentNode;rail.style.setProperty('--rail',(li.offsetTop+li.offsetHeight)+'px')}}
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)setActive(chs.indexOf(en.target))})},{rootMargin:'-40% 0px -55% 0px'});chs.forEach(function(c){io.observe(c)})}
  setActive(0);

