/* Guirlande de cœurs et de fleurs sous l'en-tête du site, du 1er au 14 février (mêmes dates que les 14 jours du lien).
   Même principe que la guirlande lumineuse de fin d'année (avent/avent.js) :
   - Décorative : aria-hidden, aucun clic, aucune mise en page déplacée (calque absolu sous l'en-tête).
   - Un bouton permet de la masquer ; le choix reste sur l'appareil (localStorage, clé ld-guirlande-lien).
   - S'efface dès qu'on descend dans la page, revient en haut de page. Masquée à l'impression et quand le menu mobile est ouvert.
   - Léger balancement, coupé si l'appareil demande moins d'animations.
   - Le reste de l'année, ce fichier ne fait rien. Aperçu à une date : ?lien=2027-02-10 (gardé pendant la visite). */
(function(){
'use strict';
var KEY='ld-guirlande-lien', d=new Date(), q=null;
try{ q=(location.search.match(/[?&]lien=(\d{4}-\d{2}-\d{2})/)||[])[1]; if(q) sessionStorage.setItem('ld-lien-date',q); else q=sessionStorage.getItem('ld-lien-date') }catch(e){}
if(q){ var t=q.split('-'); d=new Date(+t[0],+t[1]-1,+t[2]) }
if(d.getMonth()!==1||d.getDate()>14||location.pathname.indexOf('/appli/')===0) return;

var H=96, off=false; try{ off=localStorage.getItem(KEY)==='off' }catch(e){}
var host, box, btn, lastW=0, timer;

var css=
'.lgc{position:absolute;left:0;right:0;top:100%;height:'+H+'px;margin:0;padding:0;overflow-x:clip;pointer-events:none;z-index:-1;--fil:rgba(236,208,150,.75);--perle:#ffd58c}'+
'.lgc>svg{display:block;position:absolute;left:0;top:0;overflow:visible}'+
'.lgc.far>svg{visibility:hidden}.lgc.far .lgc-t{opacity:0;pointer-events:none}.lgc.far .lgc-t:focus-visible{opacity:1;pointer-events:auto}'+
'.lgc.off>svg{display:none}'+
'.lgc .gc{transform-box:fill-box;transform-origin:50% 0;animation:gc-b 5s ease-in-out infinite alternate}'+
'.lgc .gc:nth-child(2n){animation-duration:6.2s;animation-delay:-2s}.lgc .gc:nth-child(3n){animation-duration:4.4s;animation-delay:-3.1s}'+
'@keyframes gc-b{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}'+
'.lgc-t{position:absolute;top:0;right:0;width:44px;height:44px;padding:0;border:0;background:transparent;cursor:pointer;pointer-events:auto;display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent}'+
'.lgc-t span{display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:rgba(27,17,64,.78);border:1px solid rgba(236,208,150,.45);color:#f6c768}'+
'.lgc-t svg{width:15px;height:15px;display:block}'+
'.lgc.off .lgc-t span{opacity:.6;color:#ecd096}'+
'.lgc-t:focus-visible{outline:2px solid #ecd096;outline-offset:-4px;border-radius:50%}.lgc-t:hover span{border-color:#ecd096}'+
':root[data-theme="light"] .lgc{--fil:rgba(150,108,28,.7);--perle:#d9a648}'+
'@media not all and (prefers-color-scheme:dark){:root:not([data-theme="dark"]) .lgc{--fil:rgba(150,108,28,.7);--perle:#d9a648}}'+
'.site-header:has(.menu-btn[aria-expanded="true"]) .lgc{display:none}'+
'@media (prefers-reduced-motion:reduce){.lgc .gc{animation:none}}'+
'@media print{.lgc{display:none}}';

function f(n){ return Math.round(n*10)/10 }

/* Un fil en festons ; à chaque attache, un bouquet peint (iris et Scilla luciliae) avec un cœur ; entre deux, des perles dorées et de petits cœurs réparés à l'or. */
function draw(W){
  var small=W<600, n=Math.max(2,Math.round(W/(small?130:210))), span=W/n, y0=small?12:14, sag=small?13:17;
  var bw=small?56:88, bh=bw*172/200, fil='', perles='', coeurs='', noeuds='';
  for(var i=0;i<=n;i++){
    var x0=(i-.5)*span;
    fil+=(i?'':'M'+f(x0)+' '+y0)+' Q'+f(x0+span/2)+' '+f(y0+2*sag)+' '+f(x0+span)+' '+y0;
    [.24,.37,.63,.76].forEach(function(p){ perles+='<circle cx="'+f(x0+span*p)+'" cy="'+f(y0+4*sag*p*(1-p))+'" r="'+(small?1.7:2.1)+'"/>' });
    /* petit cœur au creux du feston, suspendu à un fil court */
    var cx=x0+span/2, cy=y0+sag, L=small?7:10, s=small?.24:.31;
    coeurs+='<g class="gc"><path d="M'+f(cx)+' '+f(cy)+'v'+L+'" stroke="var(--fil)" stroke-width="1" fill="none"/><g transform="translate('+f(cx-32*s)+' '+f(cy+L-8*s)+') scale('+s+')"><path d="M32 56C14 43 4 33 4 20 4 11 11 4 19 4c6 0 10.5 3 13 8 2.5-5 7-8 13-8 8 0 15 7 15 16 0 13-10 23-28 36z" fill="#b3202f" stroke="#d9a648" stroke-width="3"/><path d="M46 4l-3 9 5 6-4 9M7 29l9 2 4 9 8 5" fill="none" stroke="#f0cd7c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></g>';
    if(i<n) noeuds+='<image href="/lien/bouquet-iris.webp" x="'+f(x0+span-bw/2)+'" y="'+f(y0-bh*.42)+'" width="'+bw+'" height="'+f(bh)+'"/>';
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+f(W)+'" height="'+H+'" viewBox="0 0 '+f(W)+' '+H+'" aria-hidden="true" focusable="false">'+
    '<path d="'+fil+'" fill="none" stroke="var(--fil)" stroke-width="1.2"/><g fill="var(--perle)">'+perles+'</g><g>'+coeurs+'</g>'+noeuds+'</svg>';
}
function render(){
  var W=host.clientWidth; if(!W||W===lastW) return; lastW=W;
  var old=box.querySelector(':scope > svg'); if(old) old.remove();
  box.insertAdjacentHTML('afterbegin',draw(W));
}
function label(){
  var s=off?'Afficher la guirlande de cœurs':'Masquer la guirlande de cœurs';
  btn.setAttribute('aria-label',s); btn.title=s; box.classList.toggle('off',off);
}
function init(){
  host=document.querySelector('.site-header'); if(!host||document.querySelector('.lgc')) return;
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
  box=document.createElement('div'); box.className='lgc';
  btn=document.createElement('button'); btn.type='button'; btn.className='lgc-t';
  btn.innerHTML='<span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20.5C6 16 3 12.7 3 8.8 3 6 5.1 4 7.6 4c1.9 0 3.5 1 4.4 2.7C12.9 5 14.5 4 16.4 4 18.9 4 21 6 21 8.8c0 3.9-3 7.2-9 11.7z"/></svg></span>';
  btn.addEventListener('click',function(){ off=!off; try{ localStorage.setItem(KEY,off?'off':'on') }catch(e){} label(); });
  box.appendChild(btn); host.appendChild(box); label(); render();
  var tick=false;
  function fade(){ tick=false; var y=window.pageYOffset||0, o=Math.max(0,Math.min(1,1-(y-10)/80)), sv=box.querySelector(':scope > svg'); if(sv) sv.style.opacity=o; box.classList.toggle('far',o===0); }
  window.addEventListener('resize',function(){ clearTimeout(timer); timer=setTimeout(function(){ render(); fade() },150) });
  window.addEventListener('scroll',function(){ if(!tick){ tick=true; requestAnimationFrame(fade) } },{passive:true});
  fade();
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
