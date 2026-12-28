/* RENAI GVTL V1.3.1.1 — single owner for editor exit navigation. */
(()=>{
'use strict';
let leaving=false;
async function backToProjects(){
 if(leaving)return;
 leaving=true;
 const back=document.querySelector('.renai-back-projects');
 if(back){back.setAttribute('aria-busy','true');back.classList.add('is-leaving');}
 try{
  if(typeof window.renaiFlushProjectSave==='function'){
   await window.renaiFlushProjectSave();
  }else{
   const save=document.getElementById('saveProjectBtn');
   if(save)save.click();
  }
  location.assign('./projects.html');
 }catch(error){
  leaving=false;
  if(back){back.removeAttribute('aria-busy');back.classList.remove('is-leaving');}
  console.error('Gagal menyimpan sebelum kembali ke Manajemen Proyek:',error);
  alert('Perubahan belum berhasil disimpan. Anda tetap berada di Editor. Periksa penyimpanan lalu coba kembali.');
 }
}
const back=document.querySelector('.renai-back-projects');
if(back)back.addEventListener('click',event=>{
 event.preventDefault();
 backToProjects();
});
/* Android system Back / browser Back: save first, then return to the project hub. */
if(history.state?.renaiEditor!==true)history.pushState({renaiEditor:true},'','#editor');
window.addEventListener('popstate',e=>{if(!e.state?.renaiEditor)backToProjects()});
window.addEventListener('pagehide',()=>{
 if(typeof window.renaiFlushProjectSave==='function'){
  window.renaiFlushProjectSave().catch(error=>console.error('Autosave saat pagehide gagal:',error));
 }
});
window.RENAI_V131_BACK={go:backToProjects};
})();