/* 14 jours du lien (Saint-Valentin), du 1er au 14 février.
   Un seul fichier, chargé sur l'accueil du site et dans l'appli. Le reste de l'année, il ne fait rien.
   - Une case s'ouvre chaque jour ; les jours passés restent ouverts jusqu'au 14.
   - Rien n'est envoyé : les gestes cochés et le choix « masquer » restent sur le téléphone (localStorage).
   - Aperçu à une date donnée : ajouter ?lien=2027-02-05 à l'adresse (gardé pendant la visite).
   Textes validés par Laetitia le 26/12/2026. Pour modifier un geste : uniquement le tableau JOURS ci-dessous.
   Fiches « Édition Saint-Valentin » : lien/fiches/affiche-<id>-saint-valentin-<EDITION>.pdf. Une nouvelle année demande de nouvelles fiches, puis de changer EDITION. */
(function(){
'use strict';

var EDITION=2027;
/* t : le geste · l : liens, [libellé, type, valeur]
   types : fiche (existe dans l'appli, PDF de l'édition en plus) · pdf (PDF de l'édition seulement) · outil (« Nos besoins à deux ») */
var JOURS=[
 {t:"Me poser trois minutes et me demander : « De quoi ai-je besoin aujourd’hui ? »", l:[['Mes besoins fondamentaux','fiche','mes-besoins-fondamentaux']]},
 {t:"Remarquer une sensation agréable dans mon corps : une chaleur, une détente, l’appui de mes pieds au sol."},
 {t:"M’adresser une phrase douce, comme je le ferais pour un·e ami·e.", l:[['Me parler comme à un·e ami·e','fiche','me-parler-comme-a-un-ami']]},
 {t:"Choisir une limite que j’ai envie de respecter cette semaine.", l:[['Poser ses limites','pdf','poser-ses-limites']]},
 {t:"M’offrir 15 minutes de plaisir, rien que pour moi."},
 {t:"Noter trois qualités que les autres apprécient chez moi.", l:[['Les qualités que les autres voient en moi','pdf','les-qualites-que-les-autres-voient-en-moi']]},
 {t:"Faire le point : qu’est-ce qui me fait du bien dans mes relations ?", l:[['Les signes d’une relation qui fait du bien','pdf','les-signes-d-une-relation-qui-fait-du-bien']]},
 {t:"Prendre une respiration avant de répondre, puis écouter quelqu’un jusqu’au bout, sans préparer ma réponse."},
 {t:"Dire merci de façon précise : « Merci d’avoir…, ça m’a… »"},
 {t:"Exprimer un besoin en commençant par « je ».", l:[['Parler en « je »','fiche','parler-en-je'],['L’outil « Nos besoins à deux »','outil','']]},
 {t:"Partager un souvenir agréable avec quelqu’un."},
 {t:"Proposer un moment ensemble, sans écran."},
 {t:"Offrir un geste de tendresse ou de réconfort que l’autre accepte : un câlin, une main posée, un message."},
 {t:"Écrire une lettre à quelqu’un, ou à moi-même, sur ce que ce lien m’apporte."}
];

/* ---------- Date du jour (ou date d'aperçu) ---------- */
var KEY='ld-lien', DAY=0, YEAR=0, store={faits:[],off:false};
(function(){
  var d=new Date(), q=(location.search.match(/[?&]lien=(\d{4}-\d{2}-\d{2})/)||[])[1];
  try{ if(q) sessionStorage.setItem('ld-lien-date',q); else q=sessionStorage.getItem('ld-lien-date') }catch(e){}
  if(q){var t=q.split('-'); d=new Date(+t[0],+t[1]-1,+t[2])}
  YEAR=d.getFullYear();
  if(d.getMonth()===1&&d.getDate()<=14) DAY=d.getDate();
})();
if(!DAY){ window.LIEN=null; return; }
/* Les coches repartent de zéro chaque année ; le choix « masquer » aussi. */
try{var s=JSON.parse(localStorage.getItem(KEY)||'{}'); if(s.an===YEAR){store.faits=s.faits||[]; store.off=!!s.off}}catch(e){}
function save(){store.an=YEAR; try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}}

var isApp=location.pathname.indexOf('/appli/')===0;
function fait(n){return store.faits.indexOf(n)>-1}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]}).replace(/« /g,'«\u00a0').replace(/ (»|\?|!|:|;)/g,'\u00a0$1')}
function jour(n){return (n===1?'1er':n)+' février'}

/* Cœur réparé à l'or (kintsugi) */
function coeur(){return '<svg viewBox="0 0 64 60" aria-hidden="true" focusable="false"><path class="ln-c" d="M32 56C14 43 4 33 4 20 4 11 11 4 19 4c6 0 10.5 3 13 8 2.5-5 7-8 13-8 8 0 15 7 15 16 0 13-10 23-28 36z"/><path class="ln-k" d="M46 4l-3 7 5 5-2 7 6 6M46 23l-5 3M7 29l8 2 3 7 8 3 3 8M18 38l-3 3"/></svg>'}

/* ---------- Styles ---------- */
var css=
'.ln{margin:0 auto;max-width:1080px;padding:0 16px}.app .ln{padding:0;margin:0;width:100%;min-width:0;max-width:none}'+
'.ln-box{background:linear-gradient(160deg,#3a1163 0%,#22135e 55%,#0d2c8c 100%);border:1px solid rgba(217,166,72,.55);border-radius:20px;padding:22px 16px 14px;margin:28px 0;color:#f3ecdf;box-shadow:0 10px 30px rgba(27,17,64,.25)}'+
'.app .ln-box{margin:0}'+
'.ln-ban{display:block;width:calc(100% + 32px);max-width:660px;height:auto;margin:-12px -16px 8px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent);mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent)}'+
'@media (min-width:700px){.ln-ban{width:100%;margin:-6px auto 10px}}'+
'.ln h2,.ln h3{font-family:var(--serif,"Cormorant Garamond",Georgia,serif);font-weight:500;text-align:center;color:#ecd096;text-wrap:balance}'+
'.ln h2{font-size:clamp(1.7rem,5vw,2.3rem);line-height:1.15;margin:0 0 4px}'+
'.ln h3{font-size:1.3rem;line-height:1.2;margin:20px 0 4px}'+
'.ln p{line-height:1.55;margin:6px auto;max-width:38em;text-align:center;color:#e6e0f2}'+
'.ln .ln-sub{font:italic 400 1.2rem/1.35 var(--serif,"Cormorant Garamond",Georgia,serif);color:#fff}'+
'.ln-grid{list-style:none;display:flex;flex-wrap:wrap;justify-content:center;gap:8px 6px;padding:0;margin:12px auto 4px;max-width:640px}.ln-grid li{flex:0 0 calc(25% - 6px);max-width:84px}'+
'.ln-j{position:relative;display:block;width:100%;max-width:84px;margin:0 auto;padding:2px;min-height:60px;border:0;background:none;cursor:pointer}'+
'.ln-j svg{display:block;width:100%;height:auto;overflow:visible;transition:transform .25s}'+
'.ln-c{fill:#a81e2d;stroke:#d9a648;stroke-width:1.5}.ln-k{fill:none;stroke:#ecc56f;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;opacity:.8}'+
'.ln-j>span{position:absolute;inset:0 0 12%;display:flex;align-items:center;justify-content:center;font:600 1.45rem/1 var(--serif,"Cormorant Garamond",Georgia,serif);color:#fff}'+
'.ln-j[disabled]{cursor:default}.ln-j[disabled] .ln-c{fill:rgba(255,255,255,.08);stroke:rgba(236,208,150,.5)}.ln-j[disabled] .ln-k{display:none}.ln-j[disabled]>span{color:#d8d1ea}'+
'.ln-j.now .ln-c{fill:#c42a3b;stroke:#fff;stroke-width:2.5}.ln-j.now svg{filter:drop-shadow(0 0 9px rgba(236,208,150,.95))}'+
'.ln-j.ok::after{content:"✓";position:absolute;top:0;right:2px;width:20px;height:20px;border-radius:50%;background:#2f6b4f;color:#fff;font:700 .75rem/20px var(--sans,system-ui,sans-serif);text-align:center}'+
'.ln-j:not([disabled]):hover svg{transform:scale(1.06)}'+
'.ln button:focus-visible,.ln a:focus-visible{outline:2px solid #ecd096;outline-offset:2px}'+
'.ln .ln-doux{margin-top:18px;padding:12px 14px;border:1px solid rgba(217,166,72,.35);border-radius:12px;background:rgba(255,255,255,.06);font-size:.96rem}'+
'.ln-row{display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;align-items:center;margin-top:6px}'+
'.ln a,.ln-link{color:#ecd096;text-decoration:underline;text-underline-offset:3px}'+
'.ln-link{background:none;border:0;padding:0 4px;font:inherit;cursor:pointer;min-height:44px}'+
'.ln .ln-aide{font-size:.92rem;color:#d8d1ea}.ln-aide a,.ln-aide .ln-link{display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px}'+
'.ln-btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:48px;padding:10px 18px;border-radius:999px;border:1px solid #d9a648;background:none;color:#f3ecdf;font:500 1rem/1.3 var(--sans,system-ui,sans-serif);cursor:pointer;text-align:center;box-sizing:border-box}'+
'.ln a.ln-btn{color:#f3ecdf;text-decoration:none}.ln-btn.plein{background:#d9a648;color:#1b1140}'+
'.ln-dlg{position:fixed;border:1px solid rgba(217,166,72,.6);border-radius:20px;padding:0;margin:auto;width:100%;max-width:min(460px,calc(100vw - 32px));max-height:calc(100dvh - 32px);background:linear-gradient(160deg,#3a1163,#22135e 60%,#0d2c8c);color:#f3ecdf;box-shadow:0 20px 60px rgba(0,0,0,.45)}'+
'.ln-dlg::backdrop{background:rgba(18,12,38,.6)}'+
'.ln-in{position:relative;padding:26px 20px 14px}.ln-in>svg{display:block;width:64px;margin:0 auto 8px}'+
'.ln .ln-t{font:italic 500 1.4rem/1.35 var(--serif,"Cormorant Garamond",Georgia,serif);color:#fff;margin:10px auto 14px}'+
'.ln-acts{display:grid;gap:10px;margin:14px 0 8px}'+
'.ln-x{position:absolute;top:4px;right:4px;width:44px;height:44px;border:0;border-radius:50%;background:none;font-size:1.6rem;line-height:1;cursor:pointer;color:#fff}'+
'.ln .ln-off{color:var(--ink,#1d1b3b);font-size:.95rem;margin:20px auto}.ln .ln-off .ln-link{color:inherit}'+
'@media (prefers-reduced-motion:reduce){.ln-j svg{transition:none;transform:none !important}}';
var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

/* ---------- Le cadre des 14 jours ---------- */
function aide(){
  return '<p class="ln-aide">'+esc('Besoin d’aide maintenant ?')+'<br>'+
    (isApp?'<button type="button" class="ln-link" data-tab="sos">Outils d’apaisement</button>':'<a href="/exercices/#apaiser">Outils d’apaisement</a>')+
    ' · <a href="tel:3114">3114</a> · <a href="tel:15">15</a></p>';
}
function grille(a,b){
  var h='';
  for(var n=a;n<=b;n++) h+='<li><button type="button" class="ln-j'+(n===DAY?' now':'')+(fait(n)?' ok':'')+'" data-ln-j="'+n+'"'+(n>DAY?' disabled':'')+
    ' aria-label="'+jour(n)+(n>DAY?', pas encore ouvert':(n===DAY?', le geste du jour':'')+(fait(n)?', fait':''))+'">'+coeur()+'<span aria-hidden="true">'+n+'</span></button></li>';
  return '<ul class="ln-grid">'+h+'</ul>';
}
function html(){
  if(store.off) return '<p class="ln-off">Les 14 jours du lien sont masqués. <button type="button" class="ln-link" data-ln-on="1">Les afficher</button></p>';
  return '<div class="ln-box"><img class="ln-ban" src="/lien/banderole.webp" width="960" height="303" alt="" decoding="async"><h2>14 jours du lien</h2><p class="ln-sub">Prendre soin de soi, avant de prendre soin des autres</p>'+
    '<p>Du 1er au 14 février, un petit geste par jour, à faire à votre rythme. Vous pouvez en passer, ou y revenir plus tard.</p>'+
    '<h3>'+esc('Semaine 1 : le lien à soi')+'</h3>'+grille(1,7)+
    '<h3>'+esc('Semaine 2 : de moi vers l’autre')+'</h3>'+
    '<p>Chaque jour, un geste pour moi, puis un geste vers l’autre : mon ou ma partenaire, ou un proche avec qui je me sens en sécurité.</p>'+grille(8,14)+
    '<p class="ln-doux">Une absence, une séparation, une solitude peuvent rendre cette période difficile. Si c’est votre cas, vous pouvez vivre ces quatorze jours rien que pour vous, ou les laisser passer.</p>'+
    '<div class="ln-row"><button type="button" class="ln-link" data-ln-off="1">Masquer les 14 jours</button></div>'+aide()+'</div>';
}

/* ---------- La fenêtre d'un jour ---------- */
var dlg, retour=0;
function lien(x){
  if(x[1]==='outil') return isApp?'<button type="button" class="ln-btn" data-tab="besoins">'+esc(x[0])+'</button>':'<a class="ln-btn" href="/appli/#besoins">'+esc(x[0])+'</a>';
  var appli=x[1]==='fiche'&&isApp;
  return (appli?'<button type="button" class="ln-btn" data-fiche="'+x[2]+'">'+esc('Ouvrir la fiche : '+x[0])+'</button>':'')+
    '<a class="ln-btn" href="/lien/fiches/affiche-'+x[2]+'-saint-valentin-'+EDITION+'.pdf" target="_blank" rel="noopener">'+esc(appli?'Télécharger l’édition Saint-Valentin '+EDITION:'Télécharger la fiche : '+x[0])+'</a>';
}
function ouvrir(n){
  if(!dlg){
    dlg=document.createElement('dialog'); dlg.className='ln ln-dlg'; dlg.setAttribute('aria-labelledby','lnT'); document.body.appendChild(dlg);
    dlg.addEventListener('click',function(e){
      if(e.target===dlg||e.target.closest('.ln-x')){dlg.close();return}
      if(e.target.closest('[data-tab],[data-fiche],.ln-aide a[href^="/"]')) {retour=0; dlg.close()} /* l'appli change ensuite d'écran */
    });
    dlg.addEventListener('close',function(){var b=retour&&document.querySelector('[data-ln-j="'+retour+'"]'); if(b) b.focus({preventScroll:true})});
  }
  var j=JOURS[n-1]; retour=n;
  dlg.innerHTML='<div class="ln-in"><button type="button" class="ln-x" aria-label="Fermer">×</button>'+coeur()+
    '<h2 id="lnT">'+jour(n)+(n===14?' : la Saint-Valentin':'')+'</h2>'+
    (n>7?'<p>'+esc('D’abord pour moi : un geste de la première semaine, au choix. Puis vers l’autre :')+'</p>':'')+
    '<p class="ln-t">'+esc(j.t)+'</p><div class="ln-acts">'+(j.l||[]).map(lien).join('')+
    '<button type="button" class="ln-btn plein" data-ln-fait="'+n+'">'+(fait(n)?'Retirer la coche':'C’est fait')+'</button></div>'+aide()+'</div>';
  if(!dlg.open){ if(dlg.showModal) dlg.showModal(); else dlg.setAttribute('open',''); }
  dlg.scrollTop=0; dlg.querySelector('.ln-x').focus();
}

/* ---------- Mise en place ---------- */
var box;
function refresh(){ if(box) box.innerHTML=html(); if(window.LIEN&&LIEN.onchange) LIEN.onchange(); }
document.addEventListener('click',function(e){
  var el=e.target.closest('[data-ln-j],[data-ln-fait],[data-ln-off],[data-ln-on]'); if(!el) return;
  var d=el.dataset;
  if(d.lnJ){ouvrir(+d.lnJ);return}
  if(d.lnFait){var n=+d.lnFait, i=store.faits.indexOf(n); if(i>-1) store.faits.splice(i,1); else store.faits.push(n); save(); refresh(); if(dlg) dlg.close(); return}
  store.off=!!d.lnOff; save(); refresh(); var f=document.querySelector(store.off?'[data-ln-on]':'[data-ln-off]'); if(f) f.focus({preventScroll:true});
});
if(!isApp){ var slot=document.getElementById('lien'); if(slot){ slot.className='ln'; box=slot; box.innerHTML=html(); } }

/* Pour l'appli : elle affiche les 14 jours dans son accueil. */
window.LIEN={day:DAY, html:function(){return '<div class="ln">'+html()+'</div>'}, onchange:null};
})();
