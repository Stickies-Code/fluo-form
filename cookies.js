/* Aviso de cookies de flu–o: Google (etiqueta de Google Ads) solo se activa si la persona acepta. */
(function(){
  var K='fluo_cookies';
  function get(){try{return localStorage.getItem(K)}catch(e){return null}}
  function set(v){try{localStorage.setItem(K,v)}catch(e){}}
  function upd(on){if(typeof gtag!=='function')return;var s=on?'granted':'denied';
    gtag('consent','update',{ad_storage:s,ad_user_data:s,ad_personalization:s,analytics_storage:s});}
  function close(b){b.classList.remove('on');setTimeout(function(){b.remove()},250)}
  function show(){
    if(document.getElementById('fluo-ck'))return;
    var css=document.createElement('style');css.textContent=
    '#fluo-ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#141416;color:#F2F2F4;border:1px solid #2A2A2E;border-radius:18px;padding:20px 22px;font:15px/1.5 Inter,system-ui,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.45);opacity:0;transform:translateY(12px);transition:opacity .25s cubic-bezier(.23,1,.32,1),transform .25s cubic-bezier(.23,1,.32,1)}'+
    '#fluo-ck.on{opacity:1;transform:none}#fluo-ck p{margin:0 0 14px;color:#D9D9DE}#fluo-ck a{color:#D4FF3A}'+
    '#fluo-ck .r{display:flex;gap:10px}#fluo-ck button{flex:1;font:600 15px Inter,system-ui,sans-serif;padding:12px 16px;border-radius:999px;cursor:pointer;border:1px solid #3A3A40;background:transparent;color:#F2F2F4}'+
    '#fluo-ck button.a{background:#D4FF3A;border-color:#D4FF3A;color:#0E0E10}'+
    '@media (prefers-reduced-motion:reduce){#fluo-ck{transition:opacity .2s ease;transform:none}}';
    document.head.appendChild(css);
    var b=document.createElement('div');b.id='fluo-ck';b.setAttribute('role','dialog');b.setAttribute('aria-label','Aviso de cookies');
    b.innerHTML='<p>Usamos cookies propias, necesarias para que la web funcione, y de Google para medir nuestros anuncios. Estas últimas solo se activan si las aceptas. <a href="/cookies">Más información</a></p><div class="r"><button type="button" class="n">Rechazar</button><button type="button" class="a">Aceptar</button></div>';
    document.body.appendChild(b);requestAnimationFrame(function(){b.classList.add('on')});
    b.querySelector('.a').onclick=function(){set('si');upd(true);close(b)};
    b.querySelector('.n').onclick=function(){set('no');upd(false);close(b)};
  }
  window.fluoCookies=show;
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-cookies]');if(t){e.preventDefault();show()}});
  if(!get()){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show);else show();}
})();
