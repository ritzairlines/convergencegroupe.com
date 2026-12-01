/* Built by build.py from src/js. Edit those files, not this one. */
(function(){
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var wrap=$('#navwrap'),badge=$('#badge'),sheet=$('#sheet'),hero=$('#top'),narrow=matchMedia('(max-width:760px)');
  function compactNow(){return narrow.matches||document.documentElement.classList.contains('compact')}
  function onScroll(){document.documentElement.classList.toggle('compact',hero.getBoundingClientRect().bottom<90)}
  function setSheet(o){sheet.classList.toggle('open',o);sheet.setAttribute('aria-hidden',o?'false':'true');wrap.classList.toggle('sheet-open',o);badge.setAttribute('aria-expanded',o?'true':'false');badge.setAttribute('aria-label',o?'Close menu':'Open menu')}
  badge.addEventListener('click',function(){if(sheet.classList.contains('open')){setSheet(false);return}if(compactNow())setSheet(true);else window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})});
  $$('a',sheet).forEach(function(a){a.addEventListener('click',function(){setSheet(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sheet.classList.contains('open')){setSheet(false);badge.focus()}});
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  var navA=$$('.navlinks a[data-sec]');
  if('IntersectionObserver' in window){var so=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)navA.forEach(function(a){a.classList.toggle('here',a.getAttribute('data-sec')===en.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});['capabilities','partners','originals','engagement'].forEach(function(id){so.observe(document.getElementById(id))})}

  function split(el){
    var walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[],n,out=[];
    while(n=walker.nextNode())nodes.push(n);
    nodes.forEach(function(tn){var frag=document.createDocumentFragment();
      tn.nodeValue.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){frag.appendChild(document.createTextNode(' '));return}
        var ws=document.createElement('span');ws.className='w';Array.from(w).forEach(function(ch){var c=document.createElement('span');c.className='c';c.textContent=ch;ws.appendChild(c);out.push(c)});frag.appendChild(ws)});
      tn.parentNode.replaceChild(frag,tn)});
    return out;
  }
  $$('.bl').forEach(function(el){var cs=split(el);if(reduce||!('IntersectionObserver' in window))return;if(el.getBoundingClientRect().top<window.innerHeight)return;
    el.classList.add('pre');cs.forEach(function(c,i){c.style.transitionDelay=(i*22)+'ms'});
    var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();el.classList.remove('pre')}},{threshold:.35});o.observe(el);setTimeout(function(){el.classList.remove('pre')},12000)});

  var chs=$$('.ch'),links=$$('#toc a'),rail=$('#toc');
  function setActive(i){links.forEach(function(a,j){a.classList.toggle('on',j===i);if(j===i)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});if(rail&&links[i]){var li=links[i].parentNode;rail.style.setProperty('--rail',(li.offsetTop+li.offsetHeight)+'px')}}
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)setActive(chs.indexOf(en.target))})},{rootMargin:'-40% 0px -55% 0px'});chs.forEach(function(c){io.observe(c)})}
  setActive(0);

  var deck=$('#deck');
  if(deck){
    var hov=matchMedia('(hover:hover)');
    $$('.pc',deck).forEach(function(b){b.addEventListener('click',function(){if(hov.matches)return;var on=b.getAttribute('aria-pressed')!=='true';$$('.pc',deck).forEach(function(o){o.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed',on?'true':'false')})});
    if(!reduce&&'IntersectionObserver' in window){deck.classList.add('deal');var dio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){deck.classList.add('dealt');dio.disconnect()}})},{rootMargin:'0px 0px -12% 0px'});dio.observe(deck)}
  }
  var btn=$('#copy'),em=$('#email');
  btn.addEventListener('click',function(){
    var done=function(){btn.textContent='Copied';setTimeout(function(){btn.textContent='Copy address'},1800)};
    var fb=function(){try{var r=document.createRange();r.selectNodeContents(em);var s=window.getSelection();s.removeAllRanges();s.addRange(r);btn.textContent='Selected, press Copy';setTimeout(function(){btn.textContent='Copy address'},2600)}catch(e){}};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(em.textContent.trim()).then(done,fb);else fb();
  });

})();
