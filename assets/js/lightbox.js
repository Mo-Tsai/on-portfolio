(function(){
  var imgs=[].slice.call(document.querySelectorAll('.mag-cell img, .plan-section:not(.hidden) img'));
  /* v2.121：頁面上用手機尺寸，放大時一律拿原尺寸（srcset 最後一個） */
  function full(i){
    var s=i.closest('picture')&&i.closest('picture').querySelector('source[srcset]');
    if(!s)return i.currentSrc||i.src;
    var last=s.getAttribute('srcset').split(',').pop().trim().split(/\s+/)[0];
    return new URL(last,location.href).href;
  }
  var srcs=imgs.map(full);
  var lb=document.getElementById('lb');
  var lbImg=document.getElementById('lb-img');
  var lbC=document.getElementById('lb-counter');
  var cur=0;
  function show(i){cur=i;lbImg.src=srcs[cur];lbC.textContent=(cur+1)+' / '+srcs.length;lb.classList.add('open')}
  function close(){lb.classList.remove('open');lbImg.src=''}
  imgs.forEach(function(img,i){img.addEventListener('click',function(){show(i)})});
  [].slice.call(document.querySelectorAll('.thumb-strip .thumb')).forEach(function(t){
    t.addEventListener('click',function(){
      var s=full(t.querySelector('img'));
      var i=srcs.findIndex(function(x){return x===s});
      if(i>=0)show(i);else{srcs.push(s);show(srcs.length-1)}
    });
  });
  document.getElementById('lb-close').onclick=close;
  document.getElementById('lb-prev').onclick=function(){cur=(cur-1+srcs.length)%srcs.length;lbImg.src=srcs[cur];lbC.textContent=(cur+1)+' / '+srcs.length};
  document.getElementById('lb-next').onclick=function(){cur=(cur+1)%srcs.length;lbImg.src=srcs[cur];lbC.textContent=(cur+1)+' / '+srcs.length};
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  document.addEventListener('keydown',function(e){
    if(!lb.classList.contains('open'))return;
    if(e.key==='ArrowLeft')document.getElementById('lb-prev').click();
    if(e.key==='ArrowRight')document.getElementById('lb-next').click();
    if(e.key==='Escape')close();
  });
})();
