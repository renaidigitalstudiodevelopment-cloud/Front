/* RENAI GVTL V1.3.4 — Android category routing and nested-scroll correction. */
(()=>{'use strict';
const nav=document.querySelector('[data-renai-editor-nav]');
const desktopNav=document.querySelector('.editor-nav');
const scroller=document.querySelector('.editor-pages');
if(!nav)return;
const map={appearance:'appearance',identity:'identity',assets:'design',design:'design'};
let current='identity';
function setActive(key){
 current=key;
 nav.querySelectorAll('[data-editor-category]').forEach(b=>{
  const active=b.dataset.editorCategory===key;
  b.classList.toggle('active',active);
  b.setAttribute('aria-current',active?'page':'false');
 });
}
function activate(key){
 const targetKey=map[key]||'identity';
 const targetBtn=desktopNav?.querySelector(`.editor-nav-btn[data-page="${targetKey}"]`);
 if(targetBtn) targetBtn.click();
 else {
  document.querySelectorAll('.editor-page').forEach(p=>p.classList.toggle('active',p.dataset.page===targetKey));
  desktopNav?.querySelectorAll('.editor-nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.page===targetKey));
 }
 setActive(key);
 if(key==='assets'){
  const page=document.querySelector('.editor-page[data-page="design"]');
  const heading=[...(page?.querySelectorAll('h2,h3,h4,strong')||[])].find(el=>/^\s*design assets\s*$/i.test(el.textContent||'') || /^\s*aset desain\s*$/i.test(el.textContent||''));
  if(scroller && heading){
   requestAnimationFrame(()=>{
    const top=heading.getBoundingClientRect().top-scroller.getBoundingClientRect().top+scroller.scrollTop;
    scroller.scrollTo({top:Math.max(0,top-12),behavior:'auto'});
   });
  }
 } else if(key==='design' && scroller){
  scroller.scrollTo({top:0,behavior:'auto'});
 }
}
nav.addEventListener('click',e=>{
 const b=e.target.closest('[data-editor-category]');
 if(b) activate(b.dataset.editorCategory);
});
desktopNav?.addEventListener('click',e=>{
 const b=e.target.closest('[data-page]');
 if(!b)return;
 const page=b.dataset.page;
 if(page==='design')setActive('design');
 else if(page==='appearance')setActive('appearance');
 else if(page==='identity'||page==='company')setActive('identity');
});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-open-editor-page]');
 if(!b)return;
 const key=b.dataset.openEditorPage;
 const target=desktopNav?.querySelector(`.editor-nav-btn[data-page="${key}"]`);
 if(target){
  target.click();
  requestAnimationFrame(()=>scroller?.scrollTo({top:0,behavior:'auto'}));
  setActive('identity');
 }
});
function start(){activate('identity');}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
window.RENAI_V131_EDITOR_NAV={activate,get active(){return current;}};
})();