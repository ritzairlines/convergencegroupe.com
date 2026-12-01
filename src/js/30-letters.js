  function split(el){
    var walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[],n,out=[];
    while(n=walker.nextNode())nodes.push(n);
    nodes.forEach(function(tn){var frag=document.createDocumentFragment();
      tn.nodeValue.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){frag.appendChild(document.createTextNode(' '));return}
        var ws=document.createElement('span');ws.className='w';Array.from(w).forEach(function(ch){var c=document.createElement('span');c.className='c';c.textContent=ch;ws.appendChild(c);out.push(c)});frag.appendChild(ws)});
      tn.parentNode.replaceChild(frag,tn)});
    return out;
  }
