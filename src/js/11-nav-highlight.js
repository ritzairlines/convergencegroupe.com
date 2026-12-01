  var navA=$$('.navlinks a[data-sec]');
  if('IntersectionObserver' in window){var so=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)navA.forEach(function(a){a.classList.toggle('here',a.getAttribute('data-sec')===en.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});['capabilities','partners','originals','engagement'].forEach(function(id){so.observe(document.getElementById(id))})}

