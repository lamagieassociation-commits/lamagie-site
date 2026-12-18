(function(){
  'use strict';
  var SODIS = 'https://libraires-sodis.centprod.com/';
  var CLE = 'l-amagie-selection-libraire';
  var BASE = 'https://www.l-amagie.art/libraires';

  function $(s,r){return (r||document).querySelector(s);}
  function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function both(fr,en){return '<span class="t-fr">'+esc(fr)+'</span><span class="t-en">'+esc(en)+'</span>';}
  function lang(){return document.body.classList.contains('lang-en')?'en':'fr';}
  function prix(p){return Number(p).toFixed(2).replace('.',',')+'\u00a0€';}

  var fiches = $$('.fiche');
  var META = {};
  fiches.forEach(function(f){
    META[f.id] = {isbn:f.id, fr:f.getAttribute('data-titre-fr'), en:f.getAttribute('data-titre-en'), auteur:f.getAttribute('data-auteur'), prix:f.getAttribute('data-prix')};
  });

  /* ------------------------------------------------------------ annonces (confirmations) */
  var annonce = $('#annonce'), tAnnonce;
  function dire(fr,en,saisie){
    annonce.innerHTML = both(fr,en) + (saisie ? '<input type="text" readonly aria-label="ISBN" value="'+esc(saisie)+'">' : '');
    annonce.classList.add('vue');
    if(saisie){ var i=$('input',annonce); i.focus(); i.select(); }
    clearTimeout(tAnnonce);
    tAnnonce = setTimeout(function(){annonce.classList.remove('vue');}, saisie?12000:4500);
  }

  /* ------------------------------------------------------------ copie (avec repli) */
  function copier(txt, ok, ko){
    function repli(){
      var t=document.createElement('textarea'); t.value=txt; t.setAttribute('readonly',''); t.style.position='fixed'; t.style.opacity='0';
      document.body.appendChild(t); t.select();
      var res=false; try{res=document.execCommand('copy');}catch(e){}
      document.body.removeChild(t);
      if(res) ok(); else ko();
    }
    if(navigator.clipboard && window.isSecureContext){ navigator.clipboard.writeText(txt).then(ok,repli); } else { repli(); }
  }

  /* ------------------------------------------------------------ liens « Copier l'ISBN / le lien » */
  document.addEventListener('click',function(e){
    var b = e.target.closest('button[data-copy]'); if(!b) return;
    var v=b.getAttribute('data-v'), isIsbn=b.getAttribute('data-copy')==='isbn';
    var txt = isIsbn ? v : BASE+'#'+v;
    copier(txt,function(){
      var h=b.innerHTML; b.classList.add('ok'); b.innerHTML=both('Copié ✓','Copied ✓');
      setTimeout(function(){b.classList.remove('ok');b.innerHTML=h;},1800);
      dire(isIsbn?'ISBN copié.':'Lien copié.', isIsbn?'ISBN copied.':'Link copied.');
    },function(){ dire('Copie automatique impossible : sélectionnez puis copiez.','Automatic copy unavailable: select and copy.',txt); });
  });

  /* ------------------------------------------------------------ « Rechercher ce titre auprès de la SODIS » : copie l'ISBN, le lien s'ouvre dans un nouvel onglet */
  document.addEventListener('click',function(e){
    var a = e.target.closest('a.sodis'); if(!a) return;
    var isbn=a.getAttribute('data-isbn');
    copier(isbn,function(){
      dire('ISBN '+isbn+' copié. Collez-le dans la recherche de votre espace professionnel SODIS (ouvert dans un nouvel onglet).','ISBN '+isbn+' copied. Paste it into the search of your SODIS professional area (opened in a new tab).');
    },function(){
      dire('Copie automatique impossible. Sélectionnez et copiez l’ISBN ci-dessous, puis collez-le dans l’espace SODIS.','Automatic copy unavailable. Select and copy the ISBN below, then paste it into the SODIS area.',isbn);
    });
  });

  /* ------------------------------------------------------------ Ma sélection libraire */
  var sel = [];
  try{ var brut=JSON.parse(localStorage.getItem(CLE)||'[]'); if(Array.isArray(brut)) sel=brut.filter(function(i){return META[i];}); }catch(e){ sel=[]; }
  function sauver(){ try{localStorage.setItem(CLE,JSON.stringify(sel));}catch(e){} }

  function majUI(){
    $$('.sel-cb').forEach(function(c){ c.checked = sel.indexOf(c.value)>-1; });
    var n=sel.length;
    $$('[data-compte]').forEach(function(x){x.textContent=n;});
    $$('[data-mot]').forEach(function(x){x.innerHTML=n>1?both('ouvrages sélectionnés','titles selected'):both('ouvrage sélectionné','title selected');});
    var barre=$('#barre-selection'); barre.hidden = n===0; document.body.classList.toggle('avec-barre',n>0);
    $$('.sel-groupe').forEach(function(b){
      var ids=isbnsGroupe(b.getAttribute('data-groupe'));
      var tous = ids.length>0 && ids.every(function(i){return sel.indexOf(i)>-1;});
      b.classList.toggle('is-all',tous);
    });
    if($('#panneau').open) rendrePanneau();
  }
  function ajouter(i){ if(sel.indexOf(i)<0) sel.push(i); }
  function retirer(i){ sel=sel.filter(function(x){return x!==i;}); }

  document.addEventListener('change',function(e){
    var c=e.target.closest('.sel-cb'); if(!c) return;
    if(c.checked) ajouter(c.value); else retirer(c.value);
    sauver(); majUI();
  });

  function isbnsGroupe(g){
    var liste=[];
    if(g==='visible') liste=fiches.filter(function(f){return !f.hidden;});
    else if(g.indexOf('cat:')===0){ var c=g.slice(4); liste=fiches.filter(function(f){return f.getAttribute('data-cats').split(' ').indexOf(c)>-1;}); }
    else if(g.indexOf('section:')===0){ var s=document.getElementById(g.slice(8)); liste=s?$$('.fiche',s):[]; }
    return liste.map(function(f){return f.id;});
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest('.sel-groupe'); if(!b) return;
    var ids=isbnsGroupe(b.getAttribute('data-groupe'));
    var tous=ids.length>0 && ids.every(function(i){return sel.indexOf(i)>-1;});
    ids.forEach(function(i){ if(tous) retirer(i); else ajouter(i); });
    sauver(); majUI();
    dire(tous?'Titres retirés de votre sélection.':'Titres ajoutés à votre sélection.', tous?'Titles removed from your selection.':'Titles added to your selection.');
  });

  /* panneau */
  var panneau=$('#panneau');
  function rendrePanneau(){
    var ul=$('#liste-selection'), vide=$('#selection-vide'), act=$('#panneau-actions');
    ul.innerHTML = sel.map(function(i){
      var m=META[i];
      return '<li><span class="t">'+both(m.fr,m.en)+'</span><span class="m">'+esc(i)+' · '+prix(m.prix)+'</span><button type="button" class="lien" data-retirer="'+esc(i)+'">'+both('Retirer','Remove')+'</button></li>';
    }).join('');
    vide.hidden = sel.length>0;
    $$('[data-act="copier"],[data-act="csv"],[data-act="vider"]',act).forEach(function(b){b.hidden = sel.length===0;});
  }
  function ouvrir(){
    rendrePanneau();
    if(typeof panneau.showModal==='function'){ if(!panneau.open) panneau.showModal(); } else { panneau.setAttribute('open',''); }
  }
  function fermer(){ if(typeof panneau.close==='function') panneau.close(); else panneau.removeAttribute('open'); }
  document.addEventListener('click',function(e){
    if(e.target.closest('[data-ouvrir-selection]')){ ouvrir(); return; }
    if(e.target.closest('[data-fermer]')){ fermer(); return; }
    var r=e.target.closest('[data-retirer]'); if(r){ retirer(r.getAttribute('data-retirer')); sauver(); majUI(); return; }
    var a=e.target.closest('[data-act]'); if(!a) return;
    var act=a.getAttribute('data-act');
    if(act==='copier'){
      copier(sel.join('\n'),function(){dire(sel.length+' ISBN copié(s), un par ligne.',sel.length+' ISBN copied, one per line.');},function(){dire('Copie automatique impossible : sélectionnez puis copiez.','Automatic copy unavailable: select and copy.',sel.join(' '));});
    } else if(act==='csv'){
      var lignes=['ISBN;Titre;Auteur;Prix TTC (EUR)'].concat(sel.map(function(i){
        var m=META[i]; function q(s){return '"'+String(s).replace(/"/g,'""')+'"';}
        return [i,q(m.fr),q(m.auteur),String(m.prix).replace('.',',')].join(';');
      }));
      var blob=new Blob(['\ufeff'+lignes.join('\r\n')+'\r\n'],{type:'text/csv;charset=utf-8'});
      var url=URL.createObjectURL(blob), l=document.createElement('a');
      l.href=url; l.download='selection-libraire-lamagie.csv'; document.body.appendChild(l); l.click(); document.body.removeChild(l);
      setTimeout(function(){URL.revokeObjectURL(url);},2000);
      dire('Sélection téléchargée (CSV).','Selection downloaded (CSV).');
    } else if(act==='vider'){
      sel=[]; sauver(); majUI();
    }
  });
  panneau.addEventListener('click',function(e){ if(e.target===panneau) fermer(); });

  /* ------------------------------------------------------------ filtres et ancres */
  var CATS=['tous','jeunesse','romans-albums','animaux-nature','poesie','anglais','nouveautes'];
  var compteur=$('#compteur');
  function appliquerFiltre(id,majHash){
    var n=0;
    fiches.forEach(function(f){
      var vis = id==='tous' || f.getAttribute('data-cats').split(' ').indexOf(id)>-1;
      f.hidden=!vis; if(vis) n++;
    });
    $$('.coll').forEach(function(s){ s.hidden = $$('.fiche:not([hidden])',s).length===0; });
    $$('#filtres button').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-cat')===id?'true':'false');});
    compteur.innerHTML = both(n+' ouvrage'+(n>1?'s':''), n+' title'+(n>1?'s':''));
    if(majHash && history.replaceState){ history.replaceState(null,'',location.pathname+location.search+(id==='tous'?'':'#'+id)); }
    majUI();
  }
  $$('#filtres button').forEach(function(b){ b.addEventListener('click',function(){appliquerFiltre(b.getAttribute('data-cat'),true);}); });

  function surHash(){
    var h=decodeURIComponent((location.hash||'').replace('#',''));
    if(!h){ appliquerFiltre('tous',false); return; }
    if(h==='animaux-nature'){ appliquerFiltre('tous',false); var an=document.getElementById('animaux-nature'); if(an) an.scrollIntoView(); return; }   /* ancre de campagne : section « sélection » */
    if(CATS.indexOf(h)>-1){ appliquerFiltre(h,false); var c=document.getElementById('catalogue'); if(c) c.scrollIntoView(); return; }
    var cible=document.getElementById(h);
    appliquerFiltre('tous',false);
    if(cible && cible.classList.contains('fiche')){
      cible.classList.add('surligne'); setTimeout(function(){cible.classList.remove('surligne');},3500);
      cible.scrollIntoView({block:'center'});
    } else if(cible){ cible.scrollIntoView(); }
  }
  window.addEventListener('hashchange',surHash);

  /* ------------------------------------------------------------ langue FR / EN (mémorisée pour tout le site) */
  function setLanguage(l){
    document.body.classList.toggle('lang-en',l==='en');
    document.documentElement.lang=l;
    $$('.lang-btn').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-lang')===l);});
    try{localStorage.setItem('l-amagie-lang',l);}catch(e){}
  }
  $$('.lang-btn').forEach(function(b){ b.addEventListener('click',function(){setLanguage(this.getAttribute('data-lang'));}); });
  (function(){var l='fr';try{l=localStorage.getItem('l-amagie-lang')||'fr';}catch(e){}setLanguage(l);})();

  /* Réservation Cal.com : fenêtre à la demande. Aucun script tiers avant le clic ; lien direct en secours. */
  (function(){
    var btn=document.getElementById('btn-rdv'); if(!btn) return;
    var LIEN='https://cal.com/lamagie/libraires', ORIGINE='https://app.cal.com', SRC='https://app.cal.com/embed/embed.js', NS='libraires';
    var charge=false, ouvert=false, minuteur=null;
    function secours(){ ouvert=false; if(minuteur){clearTimeout(minuteur);minuteur=null;} try{ if(window.Cal&&window.Cal.ns&&window.Cal.ns[NS]) window.Cal.ns[NS]('closeModal'); }catch(e){} window.open(LIEN,'_blank','noopener'); }
    function amorcer(){
      if(charge) return; charge=true;
      (function (C, A, L) { var p=function(a,ar){a.q.push(ar);}; var d=C.document; C.Cal=C.Cal||function(){ var cal=C.Cal; var ar=arguments; if(!cal.loaded){cal.ns={};cal.q=cal.q||[];var sc=d.createElement('script');sc.src=A;sc.onerror=secours;d.head.appendChild(sc);cal.loaded=true;} if(ar[0]===L){ var api=function(){p(api,arguments);}; var ns=ar[1]; api.q=api.q||[]; if(typeof ns==='string'){cal.ns[ns]=cal.ns[ns]||api;p(cal.ns[ns],ar);p(cal,['initNamespace',ns]);} else p(cal,ar); return; } p(cal,ar); }; })(window, SRC, 'init');
      window.Cal('init', NS, {origin:ORIGINE});
      window.Cal.ns[NS]('ui',{hideEventTypeDetails:false,layout:'month_view'});
      window.Cal.ns[NS]('on',{action:'linkReady',callback:function(){ if(minuteur){clearTimeout(minuteur);minuteur=null;} }});
      window.Cal.ns[NS]('on',{action:'linkFailed',callback:secours});
    }
    btn.addEventListener('click',function(e){
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.button===1) return;      /* ouverture classique laissée au navigateur */
      if(!window.fetch||!window.Promise){ return; }                  /* navigateur ancien : lien direct */
      e.preventDefault();
      try{
        amorcer(); ouvert=true;
        window.Cal.ns[NS]('modal',{calLink:'lamagie/libraires',config:{layout:'month_view'}});
        minuteur=setTimeout(secours,10000);
      }catch(err){ secours(); }
    });
  })();

  /* Bandeau animé : une seule lecture, sans son ; image fixe si l'utilisateur limite les animations ou les données */
  (function(){
    var b=document.getElementById('bandeau-journal'); if(!b) return;
    var v=b.querySelector('video'); if(!v) return;
    var cn=navigator.connection||{};
    var sobre=(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)||cn.saveData||/(^|-)2g$/.test(cn.effectiveType||'');
    if(sobre){ v.remove(); return; }
    v.addEventListener('playing',function(){ b.classList.add('joue'); });
    v.addEventListener('ended',function(){ b.classList.remove('joue'); b.classList.add('fini'); });
    v.addEventListener('error',function(){ v.remove(); });
    b.addEventListener('click',function(){ if(!b.classList.contains('fini')) return; b.classList.remove('fini'); try{ v.currentTime=0; var q=v.play(); if(q&&q.catch) q.catch(function(){ b.classList.add('fini'); }); }catch(e){ b.classList.add('fini'); } });
    v.src=(v.canPlayType('video/mp4; codecs="avc1.42E01E"')||!v.getAttribute('data-src-webm'))?v.getAttribute('data-src'):v.getAttribute('data-src-webm');
    var pr=v.play(); if(pr&&pr.catch) pr.catch(function(){ v.remove(); });
  })();

  surHash();
})();
