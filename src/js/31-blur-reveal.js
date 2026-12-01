  $$('.bl').forEach(function(el){var cs=split(el);if(reduce||!('IntersectionObserver' in window))return;if(el.getBoundingClientRect().top<window.innerHeight)return;
    el.classList.add('pre');cs.forEach(function(c,i){c.style.transitionDelay=(i*22)+'ms'});
    var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();el.classList.remove('pre')}},{threshold:.35});o.observe(el);setTimeout(function(){el.classList.remove('pre')},12000)});

