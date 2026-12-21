/* Hero headline: magnetic hover per line (each line leans toward the cursor, then settles back) */
(function(){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var cur=null;
  function rest(el){if(el)el.style.translate='0 0'}
  document.addEventListener('pointermove',function(e){
    if(e.pointerType&&e.pointerType!=='mouse')return;
    var el=e.target&&e.target.closest?e.target.closest('.hero-line'):null;
    if(el!==cur){rest(cur);cur=el}
    if(!el)return;
    var r=el.getBoundingClientRect();
    el.style.translate=((e.clientX-(r.left+r.width/2))*.1)+'px '+((e.clientY-(r.top+r.height/2))*.25)+'px';
  },{passive:true});
  document.documentElement.addEventListener('pointerleave',function(){rest(cur);cur=null});
})();
