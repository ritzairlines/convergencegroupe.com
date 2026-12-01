  var wrap=$('#navwrap'),badge=$('#badge'),sheet=$('#sheet'),hero=$('#top'),narrow=matchMedia('(max-width:760px)');
  function compactNow(){return narrow.matches||document.documentElement.classList.contains('compact')}
  function onScroll(){document.documentElement.classList.toggle('compact',hero.getBoundingClientRect().bottom<90)}
  function setSheet(o){sheet.classList.toggle('open',o);sheet.setAttribute('aria-hidden',o?'false':'true');wrap.classList.toggle('sheet-open',o);badge.setAttribute('aria-expanded',o?'true':'false');badge.setAttribute('aria-label',o?'Close menu':'Open menu')}
  badge.addEventListener('click',function(){if(sheet.classList.contains('open')){setSheet(false);return}if(compactNow())setSheet(true);else window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})});
  $$('a',sheet).forEach(function(a){a.addEventListener('click',function(){setSheet(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sheet.classList.contains('open')){setSheet(false);badge.focus()}});
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
