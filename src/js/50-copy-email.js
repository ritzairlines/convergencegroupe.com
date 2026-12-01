  var btn=$('#copy'),em=$('#email');
  btn.addEventListener('click',function(){
    var done=function(){btn.textContent='Copied';setTimeout(function(){btn.textContent='Copy address'},1800)};
    var fb=function(){try{var r=document.createRange();r.selectNodeContents(em);var s=window.getSelection();s.removeAllRanges();s.addRange(r);btn.textContent='Selected, press Copy';setTimeout(function(){btn.textContent='Copy address'},2600)}catch(e){}};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(em.textContent.trim()).then(done,fb);else fb();
  });

