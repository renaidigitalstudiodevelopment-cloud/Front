(()=>{'use strict';
const DB='renai-gvtl-projects-v151',STORE='projects',ACTIVE='renai-active-project-v151',WORK='renai-project-workspace-v152';
const $=id=>document.getElementById(id);
let all=[];
function openDB(){return new Promise((resolve,reject)=>{const q=indexedDB.open(DB,1);q.onupgradeneeded=()=>{if(!q.result.objectStoreNames.contains(STORE))q.result.createObjectStore(STORE,{keyPath:'id'});};q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error||new Error('Database tidak dapat dibuka'));});}
async function list(){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readonly'),q=tx.objectStore(STORE).getAll();q.onsuccess=()=>resolve(q.result||[]);q.onerror=()=>reject(q.error);});}
async function put(record){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).put(record);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error('Penyimpanan dibatalkan'));});}
async function del(id){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).delete(id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});}
function status(t){$('hubStatus').textContent=t;}
function esc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
async function emptySnapshot(){
 let cards={};
 try{
  const response=await fetch('./workspace.html',{cache:'no-store'});
  if(response.ok){const source=await response.text(),doc=new DOMParser().parseFromString(source,'text/html');
   ['frontCard','backCard'].forEach(id=>{const el=doc.getElementById(id);if(el)cards[id]={html:el.innerHTML,className:el.className,style:el.getAttribute('style')||''};});
  }
 }catch(e){console.warn('Default card template could not be fetched',e);}
 return {schema:3,inputs:{},controls:{},texts:{},layout:{},ranges:{},images:{},backgrounds:{},cards,accent:'#c4a879',signature:'',savedAt:Date.now()};
}
function openProject(id){localStorage.setItem(ACTIVE,id);localStorage.setItem(WORK,'active');location.href='./workspace.html';}
function projectCard(p){
 const el=document.createElement('article');el.className='renai-project-card';
 const isActive=localStorage.getItem(ACTIVE)===p.id;
 const title=esc(p.name||'Proyek tanpa nama');
 const updated=new Date(p.updated||Date.now()).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'});
 el.innerHTML=`<div class="renai-project-preview"><span class="renai-preview-logo">RG</span><span class="renai-preview-cardline"></span><span class="renai-preview-name"></span><span class="renai-preview-chip"></span></div>
 <div class="renai-project-card-body"><div class="renai-project-card-top"><strong>${title}</strong>${isActive?'<span class="renai-open-tag">TERAKHIR AKTIF</span>':''}</div>
 <p>Diperbarui ${esc(updated)}</p><div class="renai-project-card-actions">
 <button class="renai-open-project" data-act="open">BUKA PROYEK</button>
 <button data-act="duplicate" title="Duplikasi proyek">⧉</button><button data-act="rename" title="Ganti nama">✎</button><button data-act="delete" class="renai-delete" title="Hapus proyek">×</button>
 </div></div>`;
 el.querySelectorAll('button').forEach(b=>b.addEventListener('click',async()=>{
  const act=b.dataset.act;
  try{
   if(act==='open'){openProject(p.id);return;}
   if(act==='rename'){const n=prompt('Nama proyek baru:',p.name||'');if(n&&n.trim()){p.name=n.trim();p.updated=Date.now();await put(p);status('Nama proyek diperbarui.');}}
   if(act==='duplicate'){const copy=JSON.parse(JSON.stringify(p));copy.id='p-'+Date.now()+'-'+Math.random().toString(36).slice(2,8);copy.name=(p.name||'Proyek')+' - Salinan';copy.updated=Date.now();await put(copy);status('Proyek berhasil diduplikasi.');}
   if(act==='delete'){if(!confirm('Hapus proyek “'+(p.name||'Proyek tanpa nama')+'”? Penghapusan tidak dapat dibatalkan.'))return;await del(p.id);if(localStorage.getItem(ACTIVE)===p.id){localStorage.removeItem(ACTIVE);localStorage.setItem(WORK,'blank');}status('Proyek dihapus dari perangkat.');}
   await refresh();
  }catch(e){console.error(e);status('Gagal memproses proyek: '+(e.message||'kesalahan penyimpanan'));}
 }));
 return el;
}
async function refresh(){
 try{all=(await list()).sort((a,b)=>(b.updated||0)-(a.updated||0));const q=$('projectSearch').value.trim().toLowerCase();const shown=all.filter(p=>(p.name||'').toLowerCase().includes(q));$('projectCount').textContent=all.length+' proyek tersimpan';
 const listEl=$('projectList');listEl.replaceChildren();
 if(!shown.length){const e=document.createElement('div');e.className='renai-project-empty';e.innerHTML=all.length?'Tidak ada proyek yang cocok dengan pencarian.':'<strong>Belum ada proyek.</strong><span>Buat proyek pertama untuk mulai merancang kartu identitas.</span>';listEl.appendChild(e);return;}
 shown.forEach(p=>listEl.appendChild(projectCard(p)));
 }catch(e){console.error(e);$('projectList').innerHTML='<div class="renai-project-empty">Penyimpanan proyek tidak dapat dibuka. Pastikan browser mengizinkan IndexedDB.</div>';status('Gagal membaca database proyek.');}
}
$('createProject').addEventListener('click',async()=>{
 const name=prompt('Nama proyek baru. Contoh: CEO - RENAI GVTL','Proyek baru');if(!name||!name.trim())return;
 const id='p-'+Date.now()+'-'+Math.random().toString(36).slice(2,8);
 try{await put({id,name:name.trim(),data:await emptySnapshot(),updated:Date.now()});localStorage.removeItem('renai-v132-object-transform');openProject(id);}
 catch(e){console.error(e);status('Proyek baru gagal dibuat: '+(e.message||''));}
});
$('refreshProjects').addEventListener('click',refresh);
$('projectSearch').addEventListener('input',refresh);
refresh();
if(new URLSearchParams(location.search).get('new')==='1')setTimeout(()=>$('createProject').click(),180);
})();