/* GV Group 3D rétegrend beágyazó.
   Használat:  <div data-gvg-retegrend></div>
               <script src="/retegrend/beagyazas.js" async></script>
   Kezdő nézet: data-nezet="fal | labazat | teto | padlo | valasz"  (üresen: teljes ház) */
(function(){
  var h=location.hostname.replace(/^www\./,''),sajat=['sippaneldebrecen.hu','siphazdebrecen.hu','localhost'],frames=[];
  // gyorsitotarazo bovitmenyek (pl. WP Rocket) atkoltoztethetik ezt a fajlt, ezert nem a script cimebol dolgozunk
  var base=sajat.indexOf(h)>-1?'/retegrend/':'https://sippaneldebrecen.hu/retegrend/';
  addEventListener('message',function(e){
    var h=e.data&&e.data.gvgRetegrend;if(typeof h!=='number'||h<200||h>4000)return;
    frames.forEach(function(f){if(f.contentWindow===e.source)f.style.height=h+'px'});
  });
  function load(box){
    var f=document.createElement('iframe'),n=box.getAttribute('data-nezet');
    f.src=base+'index.html?beagyazva=1'+(n?'&nezet='+encodeURIComponent(n):'');
    f.title='MgO SIP ház 3D rétegrend';
    f.style.cssText='display:block;width:100%;height:'+box.style.minHeight+';border:0;border-radius:14px;background:#0e4450';
    box.textContent='';box.appendChild(f);frames.push(f);
  }
  function start(){
    document.querySelectorAll('[data-gvg-retegrend]').forEach(function(box){
      if(box.gvg)return;box.gvg=1;
      box.style.minHeight=box.clientWidth<900?'900px':'640px';
      if(!('IntersectionObserver' in window))return load(box);
      var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();load(box);box.style.minHeight='0'}},{rootMargin:'500px'});
      io.observe(box);
    });
  }
  document.readyState==='loading'?addEventListener('DOMContentLoaded',start):start();
})();
