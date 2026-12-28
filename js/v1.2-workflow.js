/* RENAI GVTL Identity Studio V1.2 — project-centric workflow, independent footer and universal object actions. */
(()=>{'use strict';
const $=id=>document.getElementById(id);
const link=document.createElement('link');link.rel='stylesheet';link.href='./css/v1.2-workflow.css?v=1.2';document.head.appendChild(link);
let activeSide='front',footerMode='split',exitPending=false;
const footer=$('frontCard')?.querySelector('.front-foot');
const footerButtons=[...document.querySelectorAll('[data-footer-mode]')];
function setFooterMode(mode){
 footerMode=mode==='combined'?'combined':'split';
 if(footer){footer.dataset.footerMode=footerMode;footer.classList.toggle('renai-footer-combined',footerMode==='combined');}
 footerButtons.forEach(b=>b.classList.toggle('active',b.dataset.footerMode===footerMode));
 const hint=$('renaiFooterMode')?.querySelector('span');
 if(hint)hint.textContent=footerMode==='split'?'Footer kiri dan kanan dapat dipilih serta diedit sendiri-sendiri.':'Footer dipilih sebagai satu kelompok; teks kiri dan kanan tetap tersimpan terpisah.';
}
footerButtons.forEach(b=>b.addEventListener('click',()=>{
 if(activeSide!=='front'){$('frontTab')?.click();setSide('front');}
 setFooterMode(b.dataset.footerMode);
 const target=b.dataset.footerMode==='combined'?'front-foot':'front-footer-left';
 $('layoutTarget')?.value && ($('layoutTarget').value=target);
 const btn=document.querySelector(`#renaiObjectGrid [data-object="${target}"]`);btn?.click();
}));
setFooterMode('split');

const objectTargets={
 'front-footer-left':'frontFooterText','front-footer-right':'frontSeriesText',
 'front-name':'frontName','front-nickname':'frontNickname','front-role':'frontRole',
 'front-birthdate':'frontBirthDate','front-status-text':'frontStatus','front-phone-text':'frontPhone',
 'front-company-name':'frontCompanyName','front-company-tagline':'frontCompanyTagline',
 'back-company-name-text':'backCompanyName','back-address-text':'backAddress',
 'back-validity-text':'backValidity','back-return-text':'backReturnNote',
 'back-legal-title-text':'backLegalTitle','back-qr-caption':'__qr-caption__',
 'front-status':'frontStatus','back-status':'backStatus','phone':'frontPhone','birth-date':'frontBirthDate',
 'back-address':'backAddress','back-validity':'backValidity','back-emblem':'backEmblemSlot',
 'logo':'__logo__','seal-wrap':'__seal__','back-code':'backId','qr-box':'qr'
};
const grid=$('renaiObjectGrid');
grid?.addEventListener('click',e=>{
 const b=e.target.closest('[data-object]');if(!b)return;
 const id=objectTargets[b.dataset.object];if(!id)return;
 const el=id==='__logo__'?document.querySelector('#frontCard .logo:not(.hidden),#frontCard .logo-fallback:not(.hidden)'):id==='__seal__'?document.querySelector('#frontCard .seal-wrap'):id==='__qr-caption__'?document.querySelector('#backCard .qr-caption'):id==='backEmblemSlot'?document.querySelector('#backCard .emblem-slot'):($(id)||document.querySelector('#backCard .qr-box'));
 if(el)el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window}));
});
function setSide(side){
 activeSide=side==='back'?'back':'front';
 document.documentElement.dataset.activeCardSide=activeSide;
 const status=$('renaiSideContextLabel');if(status)status.textContent=activeSide==='back'?'BELAKANG':'DEPAN';
 grid?.querySelectorAll('[data-object]').forEach(b=>{
  const isBack=b.dataset.object.startsWith('back-');
  const show=activeSide==='back'?isBack:!isBack;
  b.hidden=!show;b.style.display=show?'':'none';b.setAttribute('aria-hidden',String(!show));
 });
 const target=activeSide==='back'?'back-head':'identity';
 const select=$('layoutTarget');if(select&&[...select.options].some(o=>o.value===target))select.value=target;
 const navButton=grid?.querySelector(`[data-object="${target}"]`);if(navButton)navButton.click();
}
$('frontTab')?.addEventListener('click',()=>setTimeout(()=>setSide('front'),0));
$('backTab')?.addEventListener('click',()=>setTimeout(()=>setSide('back'),0));
setSide($('backCard')&&!$('backCard').classList.contains('hidden')?'back':'front');

/* Add a small side label to the preview header. */
const tabs=document.querySelector('.preview-top .tabs');
if(tabs&&!$('renaiSideContextLabel')){const tag=document.createElement('span');tag.id='renaiSideContextLabel';tag.className='renai-side-pill';tag.textContent='DEPAN';tabs.appendChild(tag);setSide(activeSide);}

/* Keep the project manager separate from the editor and await a real IndexedDB save before leaving. */
const projectName=$('renaiCurrentProjectName'),saveLabel=$('renaiCurrentProjectSave');
function updateProjectBar(){
 const name=$('projectName')?.value||sessionStorage.getItem('renai-v12-project-name')||'Proyek baru';
 if(projectName)projectName.textContent=name;
 const statusText=$('projectStatus')?.textContent||'Autosave aktif';
 if(saveLabel)saveLabel.textContent=statusText;
}
async function readyProject(){
 try{await window.renaiProjectReady;}catch(_){}
 updateProjectBar();
 const n=$('projectName')?.value;if(n)sessionStorage.setItem('renai-v12-project-name',n);
}
readyProject();
$('projectName')?.addEventListener('input',()=>{sessionStorage.setItem('renai-v12-project-name',$('projectName').value);updateProjectBar();});
const projectStatus=$('projectStatus');
if(projectStatus&&saveLabel)new MutationObserver(updateProjectBar).observe(projectStatus,{childList:true,characterData:true,subtree:true});
$('renaiSaveNow')?.addEventListener('click',async()=>{
 const b=$('renaiSaveNow');b.disabled=true;b.textContent='MENYIMPAN…';
 try{await window.renaiSaveProject();updateProjectBar();b.textContent='TERSIMPAN';}
 catch(e){b.textContent='GAGAL';if(saveLabel)saveLabel.textContent='Gagal menyimpan. Coba lagi.';}
 finally{setTimeout(()=>{b.disabled=false;b.textContent='SIMPAN';},1100);}
});
async function goProjects(url){
 if(exitPending)return;exitPending=true;
 try{
  if(window.renaiFlushProjectSave)await window.renaiFlushProjectSave();
  else if($('saveProjectBtn'))$('saveProjectBtn').click();
  /* The awaited project flush above is the authoritative save; avoid a second unawaited save. */
  location.assign(url);
 }catch(e){exitPending=false;alert('Proyek belum berhasil disimpan. Periksa ruang penyimpanan lalu coba lagi.');}
}
document.addEventListener('click',e=>{
 const a=e.target.closest?.('a[data-project-hub]');
 const projectButton=e.target.closest?.('[data-page="projects"],[data-home-page="projects"],[data-menu-page="projects"]');
 const newButton=e.target.closest?.('[data-home-action="new"]');
 if(!a&&!projectButton&&!newButton)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(newButton)goProjects('./projects.html?new=1');
 else goProjects(a?.href||'./projects.html');
},true);
window.addEventListener('pagehide',()=>{if(window.renaiFlushProjectSave)window.renaiFlushProjectSave().catch(()=>{});});
window.RENAI_V12_WORKFLOW=true;
})();