/* RENAI V1.4.3 — reinforce the CR80 sizing contract without touching saved content. */
(()=>{'use strict';
 const W=85.60,H=53.98,R=W/H;
 const ids=['frontCard','backCard'];
 const apply=()=>ids.map(id=>document.getElementById(id)).filter(Boolean).forEach(card=>{
  card.style.setProperty('--renai-card-width-mm',W+'mm');
  card.style.setProperty('--renai-card-height-mm',H+'mm');
  card.style.setProperty('--renai-card-ratio',W+' / '+H);
  card.dataset.renaiCardStandard='CR80-85.60x53.98';
  card.dataset.physicalAspectRatio=R.toFixed(6);
 });
 apply();
 const root=document.getElementById('workspace')||document.body;
 new MutationObserver(apply).observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
 window.addEventListener('beforeprint',apply);
})();
