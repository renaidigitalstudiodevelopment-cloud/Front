/* RENAI V1.4.2 physical card geometry contract.
   All internal sizing is expressed against the card container, never the device viewport. */
(()=>{'use strict';
 const W=85.60,H=53.98,R=W/H;
 const cards=['frontCard','backCard'].map(id=>document.getElementById(id)).filter(Boolean);
 const apply=()=>{
  cards.forEach(card=>{
   card.style.setProperty('--renai-card-width-mm',`${W}mm`);
   card.style.setProperty('--renai-card-height-mm',`${H}mm`);
   card.style.setProperty('--renai-card-ratio',`${W} / ${H}`);
   card.dataset.physicalWidthMm=String(W);
   card.dataset.physicalHeightMm=String(H);
   card.dataset.physicalAspectRatio=R.toFixed(6);
   if(!card.classList.contains('card-vertical')){
    card.style.setProperty('--renai-card-layout-ratio',`${W} / ${H}`);
   }else{
    card.style.setProperty('--renai-card-layout-ratio',`${H} / ${W}`);
   }
  });
 };
 apply();
 const observer=new MutationObserver(apply);
 cards.forEach(card=>observer.observe(card,{attributes:true,attributeFilter:['class']}));
 window.addEventListener('beforeprint',apply);
})();
