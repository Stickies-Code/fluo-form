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
    '#fluo-ck{position:fixed;left:24px;bottom:24px;z-index:9999;width:380px;max-width:calc(100vw - 32px);background:#0E0E10;color:#F2F2F4;border:1px solid rgba(255,255,255,.08);border-radius:22px;padding:22px 22px 20px;font:15px/1.5 Inter,system-ui,sans-serif;box-shadow:0 24px 70px rgba(0,0,0,.55),0 0 0 1px rgba(212,255,58,.06);opacity:0;transform:translateY(14px) scale(.97);transform-origin:bottom left;transition:opacity .3s cubic-bezier(.23,1,.32,1),transform .3s cubic-bezier(.23,1,.32,1)}'+
    '#fluo-ck.on{opacity:1;transform:none}'+
    '#fluo-ck .h{display:flex;align-items:center;gap:10px;margin-bottom:10px}'+
    '#fluo-ck .lg{font:700 17px/1 Inter,system-ui,sans-serif;letter-spacing:-.5px;color:#fff;display:flex;align-items:center}'+
    '#fluo-ck .lg i{display:inline-block;width:16px;height:6px;border-radius:3px;background:#D4FF3A;margin:0 2px}'+
    '#fluo-ck .t{font:600 13px Inter,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#8A8B92;margin-left:auto}'+
    '#fluo-ck h3{font:700 21px/1.2 Inter,system-ui,sans-serif;letter-spacing:-.5px;margin:4px 0 8px;color:#fff}'+
    '#fluo-ck p{margin:0 0 16px;color:#B9BAC1;font-size:14.5px}#fluo-ck a{color:#D4FF3A;text-decoration:none;border-bottom:1px solid rgba(212,255,58,.35)}'+
    '#fluo-ck .r{display:flex;gap:10px}#fluo-ck button{flex:1;font:600 15px Inter,system-ui,sans-serif;padding:13px 16px;border-radius:999px;cursor:pointer;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#F2F2F4;transition:transform .12s ease,background .2s ease}'+
    '#fluo-ck button:active{transform:scale(.97)}'+
    '#fluo-ck button.a{background:#D4FF3A;border-color:#D4FF3A;color:#0E0E10}'+
    '@media (hover:hover) and (pointer:fine){#fluo-ck button.n:hover{background:rgba(255,255,255,.09)}#fluo-ck button.a:hover{background:#E1FF6B}}'+
    '@media (max-width:520px){#fluo-ck{left:16px;right:16px;bottom:16px;width:auto;transform-origin:bottom center}}'+
    '@media (prefers-reduced-motion:reduce){#fluo-ck{transition:opacity .2s ease;transform:none}}';
    document.head.appendChild(css);
    var b=document.createElement('div');b.id='fluo-ck';b.setAttribute('role','dialog');b.setAttribute('aria-label','Aviso de cookies');
    b.innerHTML='<div class="h"><span class="lg">flu<i></i>o</span><span class="t">Cookies</span></div><h3>Tú decides qué guardamos.</h3><p>Las cookies necesarias hacen que la web funcione. Las de Google solo nos dicen si nuestros anuncios funcionan, y solo se activan si las aceptas. <a href="/cookies">Ver detalle</a></p><div class="r"><button type="button" class="n">Rechazar</button><button type="button" class="a">Aceptar</button></div>';
    document.body.appendChild(b);requestAnimationFrame(function(){b.classList.add('on')});
    b.querySelector('.a').onclick=function(){set('si');upd(true);close(b)};
    b.querySelector('.n').onclick=function(){set('no');upd(false);close(b)};
  }
  window.fluoCookies=show;
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-cookies]');if(t){e.preventDefault();show()}});
  if(!get()){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show);else show();}
})();
