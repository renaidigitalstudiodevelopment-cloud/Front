/* RENAI V1.4.7 — Live Overview side state repair.
   Keeps the selected front/back side authoritative even when project snapshots
   replace the card DOM and restore stale visibility classes. */
(()=>{
 'use strict';
 const stage=document.querySelector('main.preview .stage');
 const frontTab=document.getElementById('frontTab'),backTab=document.getElementById('backTab');
 if(!stage||!document.getElementById('frontCard')||!document.getElementById('backCard')||!frontTab||!backTab)return;
 const active=()=>backTab.classList.contains('active')?'back':'front';
 const sync=(side=active())=>{
  stage.dataset.activeSide=side;
  const isFront=side==='front';
  const front=document.getElementById('frontCard'),back=document.getElementById('backCard');
  if(!front||!back)return;
  front.classList.toggle('hidden',!isFront);
  back.classList.toggle('hidden',isFront);
  frontTab.classList.toggle('active',isFront);
  backTab.classList.toggle('active',!isFront);
  frontTab.classList.toggle('secondary',!isFront);
  backTab.classList.toggle('secondary',isFront);
  const label=document.querySelector('#renaiSideContext .renai-side-state');
  if(label)label.textContent='MODE EDIT: '+(isFront?'DEPAN':'BELAKANG');
 };
 frontTab.addEventListener('click',()=>sync('front'));
 backTab.addEventListener('click',()=>sync('back'));
 // Snapshot/history restore can replace card nodes and reintroduce stale classes.
 const observer=new MutationObserver(records=>{
  if(records.some(r=>r.type==='childList'&&([...r.addedNodes].some(n=>n.nodeType===1&&(n.id==='frontCard'||n.id==='backCard'||n.querySelector?.('#frontCard,#backCard'))))))sync();
 });
 observer.observe(stage,{childList:true,subtree:true});
 sync();
})();
