if(document.getElementById('homeRecent')){
(()=>{'use strict';
const target=document.getElementById('homeRecent');if(!target)return;
const DB='renai-gvtl-projects-v151',STORE='projects',ACTIVE='renai-active-project-v151';
function empty(){target.innerHTML='<div class="recent-empty">Belum ada proyek. Mulai buat desain pertamamu.</div>';}
try{const req=indexedDB.open(DB,1);req.onsuccess=()=>{const db=req.result;if(!db.objectStoreNames.contains(STORE)){empty();return;}
const q=db.transaction(STORE,'readonly').objectStore(STORE).getAll();q.onsuccess=()=>{const rows=(q.result||[]).sort((a,b)=>(b.updated||0)-(a.updated||0)).slice(0,3);if(!rows.length){empty();return;}target.replaceChildren();
rows.forEach(p=>{const row=document.createElement('article');row.className='recent-item';const info=document.createElement('div');const name=document.createElement('strong');name.textContent=p.name||'Proyek tanpa nama';const date=document.createElement('small');date.textContent='Terakhir diedit: '+(p.updated?new Date(p.updated).toLocaleString('id-ID'):'Waktu tidak tersedia');info.append(name,date);const a=document.createElement('a');a.href=window.RENAI_ROOT+'pages/workspace.html';a.textContent='Lanjutkan →';a.addEventListener('click',e=>{e.preventDefault();localStorage.setItem(ACTIVE,p.id);localStorage.setItem('renai-project-workspace-v152','active');location.href=window.RENAI_ROOT+'pages/workspace.html';});row.append(info,a);target.append(row);});};req.onerror=empty;};req.onerror=empty;}catch(_){empty();}
})();
}
;
if(document.getElementById('projectList')){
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
  const response=await fetch(window.RENAI_ROOT+'pages/workspace.html',{cache:'no-store'});
  if(response.ok){const source=await response.text(),doc=new DOMParser().parseFromString(source,'text/html');
   ['frontCard','backCard'].forEach(id=>{const el=doc.getElementById(id);if(el)cards[id]={html:el.innerHTML,className:el.className,style:el.getAttribute('style')||''};});
  }
 }catch(e){console.warn('Default card template could not be fetched',e);}
 return {schema:3,inputs:{},controls:{},texts:{},layout:{},ranges:{},images:{},backgrounds:{},cards,accent:'#c4a879',signature:'',savedAt:Date.now()};
}
function openProject(id){localStorage.setItem(ACTIVE,id);localStorage.setItem(WORK,'active');location.href=window.RENAI_ROOT+'pages/workspace.html';}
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
   if(act==='open'){window.RENAI_SCOPE.restore(p.id,p.kartu);openProject(p.id);return;}
   if(act==='rename'){const n=await renaiPrompt('Nama proyek baru:',p.name||'');if(n&&n.trim()){p.name=n.trim();p.updated=Date.now();await put(p);status('Nama proyek diperbarui.');}}
   if(act==='duplicate'){const copy=JSON.parse(JSON.stringify(p));copy.id='p-'+Date.now()+'-'+Math.random().toString(36).slice(2,8);copy.name=(p.name||'Proyek')+' - Salinan';copy.updated=Date.now();copy.kartu={...p.kartu,...window.RENAI_SCOPE.dump(p.id)};await put(copy);window.RENAI_SCOPE.restore(copy.id,copy.kartu);status('Proyek berhasil diduplikasi.');}
   if(act==='delete'){if(!await renaiConfirm('Hapus proyek “'+(p.name||'Proyek tanpa nama')+'”? Penghapusan tidak dapat dibatalkan.'))return;await del(p.id);if(localStorage.getItem(ACTIVE)===p.id){localStorage.removeItem(ACTIVE);localStorage.setItem(WORK,'blank');}status('Proyek dihapus dari perangkat.');}
   await refresh();
  }catch(e){console.error(e);status('Gagal memproses proyek: '+(e.message||'kesalahan penyimpanan'));}
 }));
 if(/^data:image\//.test(p.thumb||'')){const v=el.querySelector('.renai-project-preview'),i=new Image();i.src=p.thumb;i.alt='';v.replaceChildren(i);v.classList.add('has-thumb')}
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
 const name=await renaiPrompt('Nama proyek baru. Contoh: CEO - Renai Studio Identity','Proyek baru');if(!name||!name.trim())return;
 const id='p-'+Date.now()+'-'+Math.random().toString(36).slice(2,8);
 try{await put({id,name:name.trim(),data:await emptySnapshot(),updated:Date.now()});localStorage.removeItem('renai-v132-object-transform');openProject(id);}
 catch(e){console.error(e);status('Proyek baru gagal dibuat: '+(e.message||''));}
});
$('refreshProjects').addEventListener('click',refresh);
$('projectSearch').addEventListener('input',refresh);
refresh();
if(new URLSearchParams(location.search).get('new')==='1')setTimeout(()=>$('createProject').click(),180);
})();
}
;
(()=>{'use strict';
const $=id=>document.getElementById(id);
  const settingsRoot = document.querySelector('[data-renai-settings-root]');
  if (settingsRoot) {
    const theme = $('renaiAppTheme');
    const storedTheme = localStorage.getItem('renai-theme-v157') || 'system';
    if (theme) {
      theme.value = storedTheme;
      theme.addEventListener('change', () => {
        if (theme.value === 'system') document.documentElement.removeAttribute('data-renai-theme');
        else document.documentElement.setAttribute('data-renai-theme', theme.value);
        try { localStorage.setItem('renai-theme-v157', theme.value); } catch (_) {}
      });
      if (storedTheme !== 'system') document.documentElement.setAttribute('data-renai-theme', storedTheme);
    }
    const status = $('renaiStorageStatus');
    const details = $('renaiStorageDetails');
    const setStatus = (title, detail, good = true) => {
      if (status) { status.textContent = title; status.dataset.state = good ? 'ok' : 'error'; }
      if (details) details.textContent = detail;
    };
    function openDb(name, store) {
      return new Promise((resolve, reject) => {
        const req = indexedDB.open(name);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }
    async function readAll(name, store) {
      const db = await openDb(name, store);
      try { return await new Promise((resolve, reject) => { const tx = db.transaction(store, 'readonly'); const req = tx.objectStore(store).getAll(); req.onsuccess = () => resolve(req.result || []); req.onerror = () => reject(req.error); }); }
      finally { db.close(); }
    }
    async function testStorage() {
      setStatus('Memeriksa penyimpanan…', 'Menguji localStorage dan IndexedDB proyek/aset.');
      try {
        const probe = '__renai_storage_probe__'; localStorage.setItem(probe, 'ok'); localStorage.removeItem(probe);
        const [projects, assets] = await Promise.all([
          readAll('renai-gvtl-projects-v151', 'projects'),
          readAll('renai-gvtl-studio-assets-v106', 'assets')
        ]);
        let estimate = '';
        if (navigator.storage?.estimate) { const e = await navigator.storage.estimate(); if (e.quota) estimate = ` · Kuota ${(e.usage / 1048576).toFixed(1)} MB / ${(e.quota / 1048576).toFixed(0)} MB`; }
        let dbInfo = '';
        if (typeof indexedDB.databases === 'function') {
          const all = await indexedDB.databases();
          dbInfo = ' · DB: ' + all.filter(x => /^renai-/i.test(x.name || '')).map(x => `${x.name} (v${x.version || '?'})`).join('; ');
        }
        setStatus('Penyimpanan terhubung', `Origin: ${location.origin} · ${projects.length} proyek · ${assets.length} aset tersimpan${estimate}${dbInfo}`, true);
      } catch (err) { setStatus('Penyimpanan bermasalah', `${err.message || err} Periksa izin data situs dan pastikan alamat serta port localhost tetap sama.`, false); }
    }
    $('renaiTestStorage')?.addEventListener('click', testStorage);
    testStorage();
    $('renaiPersistStorage')?.addEventListener('click', async () => {
      try { const ok = await navigator.storage?.persist?.(); setStatus(ok ? 'Penyimpanan persisten aktif' : 'Permintaan belum disetujui browser', ok ? 'Browser akan berusaha melindungi data situs dari pembersihan otomatis.' : 'Periksa pengaturan penyimpanan situs pada browser.'); }
      catch (e) { setStatus('Tidak dapat mengaktifkan penyimpanan persisten', e.message || String(e), false); }
    });
    $('renaiBackupData')?.addEventListener('click', async () => {
      try {
        const [projects, assets] = await Promise.all([readAll('renai-gvtl-projects-v151', 'projects'), readAll('renai-gvtl-studio-assets-v106', 'assets')]);
        const local = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && (k.startsWith('renai-') || k.startsWith('renai_'))) local[k] = localStorage.getItem(k); }
        const db = await openDb('renai-gvtl-studio-assets-v106', 'assets');
        const assetPairs = await new Promise((resolve, reject) => { const tx = db.transaction('assets', 'readonly'); const store = tx.objectStore('assets'); const keys = store.getAllKeys(); const vals = store.getAll(); tx.oncomplete = () => resolve(keys.result.map((k, i) => [k, vals.result[i]])); tx.onerror = () => reject(tx.error); }); db.close();
        const payload = { app: 'Renai Studio Identity', schema: 1, exportedAt: new Date().toISOString(), projects, assets: assetPairs, localStorage: local };
        const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `Renai-Studio-BACKUP-${new Date().toISOString().slice(0,10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1500);
        setStatus('Backup berhasil dibuat', `${projects.length} proyek dan ${assets.length} aset dimasukkan ke file backup.`);
      } catch (e) { setStatus('Backup gagal', e.message || String(e), false); }
    });
    // V1.4.8: validate untrusted backup data before writing anything to storage.
    const BACKUP_LIMIT_BYTES = 100 * 1024 * 1024;
    const BACKUP_MAX_RECORDS = 10000;
    const BACKUP_MAX_ITEM_BYTES = 12 * 1024 * 1024;
    const isPlainObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value) && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);
    const jsonBytes = (value) => new Blob([JSON.stringify(value)]).size;
    function sanitizeSnapshotHtml(html) {
      if (typeof html !== 'string' || html.length > BACKUP_MAX_ITEM_BYTES) throw new Error('Markup kartu dalam backup tidak valid atau terlalu besar.');
      const template = document.createElement('template');
      template.innerHTML = html;
      template.content.querySelectorAll('script,iframe,object,embed,base,meta,link,form,style,foreignObject').forEach(node => node.remove());
      template.content.querySelectorAll('*').forEach(node => {
        [...node.attributes].forEach(attr => {
          const name = attr.name.toLowerCase();
          const value = String(attr.value || '').trim().replace(/[\u0000-\u0020]+/g, '').toLowerCase();
          const dangerousStyle = name === 'style' && /(url\s*\(|expression\s*\(|-moz-binding|behavior\s*:)/i.test(attr.value);
          const dangerousSet = name === 'srcset' && /(javascript:|vbscript:|data:text\/html)/i.test(attr.value);
          if (name.startsWith('on') || name === 'srcdoc' || name === 'formaction' || dangerousStyle || dangerousSet || ((name === 'href' || name === 'src' || name === 'xlink:href' || name === 'action') && (value.startsWith('javascript:') || value.startsWith('vbscript:') || value.startsWith('data:text/html')))) node.removeAttribute(attr.name);
        });
      });
      return template.innerHTML;
    }
    function validateBackup(data) {
      if (!isPlainObject(data) || !['Renai Studio Identity','RENAI GVTL Identity Studio'].includes(data.app) || data.schema !== 1) throw new Error('Format atau versi file backup tidak didukung.');
      if (!Array.isArray(data.projects) || !Array.isArray(data.assets)) throw new Error('Daftar proyek atau aset tidak ditemukan.');
      if (data.projects.length > BACKUP_MAX_RECORDS || data.assets.length > BACKUP_MAX_RECORDS) throw new Error('Jumlah record backup melebihi batas aman.');
      const seenProjects = new Set();
      const projects = data.projects.map((record) => {
        if (!isPlainObject(record) || !['string','number'].includes(typeof record.id) || String(record.id).length < 1 || String(record.id).length > 256) throw new Error('Terdapat record proyek tanpa ID yang valid.');
        const id = String(record.id); if (seenProjects.has(id)) throw new Error('Backup memiliki ID proyek duplikat: ' + id); seenProjects.add(id);
        if (jsonBytes(record) > BACKUP_MAX_ITEM_BYTES) throw new Error('Salah satu data proyek melebihi batas 12 MB.');
        const copy = JSON.parse(JSON.stringify(record));
        const texts = copy.data && copy.data.texts;
        if (isPlainObject(texts)) Object.keys(texts).forEach(k => { if (typeof texts[k] === 'string') texts[k] = sanitizeSnapshotHtml(texts[k]); });
        const cards = copy.data && copy.data.cards;
        if (isPlainObject(cards)) ['front','back','frontCard','backCard'].forEach(side => { if (isPlainObject(cards[side]) && typeof cards[side].html === 'string') cards[side].html = sanitizeSnapshotHtml(cards[side].html); });
        return copy;
      });
      const seenAssets = new Set();
      const assets = data.assets.map((pair) => {
        if (!Array.isArray(pair) || pair.length !== 2 || !['string','number'].includes(typeof pair[0])) throw new Error('Format record aset tidak valid.');
        const key = String(pair[0]); if (!key || key.length > 256 || seenAssets.has(key)) throw new Error('Key aset kosong, terlalu panjang, atau duplikat.'); seenAssets.add(key);
        const value = pair[1];
        if (typeof value !== 'string' || value.length > BACKUP_MAX_ITEM_BYTES || !/^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml);base64,/i.test(value)) throw new Error('Aset ' + key + ' bukan gambar base64 yang didukung atau terlalu besar.');
        return [pair[0], value];
      });
      const local = data.localStorage === undefined ? {} : data.localStorage;
      if (!isPlainObject(local)) throw new Error('Data preferensi backup tidak valid.');
      const localEntries = Object.entries(local);
      if (localEntries.length > 2000) throw new Error('Jumlah preferensi backup melebihi batas aman.');
      localEntries.forEach(([key,value]) => {
        if (!(key.startsWith('renai-') || key.startsWith('renai_')) || typeof value !== 'string' || value.length > BACKUP_MAX_ITEM_BYTES) throw new Error('Ditemukan preferensi backup dengan nama atau nilai yang tidak valid.');
      });
      return { projects, assets, localStorage: Object.fromEntries(localEntries) };
    }
    async function getByKeys(dbName, storeName, keys) {
      const db = await openDb(dbName, storeName);
      try { return await new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readonly'), store = tx.objectStore(storeName), out = new Map();
        keys.forEach(key => { const req = store.get(key); req.onsuccess = () => { if (req.result !== undefined) out.set(String(key), req.result); }; req.onerror = () => reject(req.error); });
        tx.oncomplete = () => resolve(out); tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error || new Error('Pembacaan data cadangan dibatalkan.'));
      }); } finally { db.close(); }
    }
    async function writeRecords(dbName, storeName, records, keyOf, previous) {
      const db = await openDb(dbName, storeName);
      try { await new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readwrite'), store = tx.objectStore(storeName);
        records.forEach(record => { if (store.keyPath) store.put(record); else store.put(record.value, record.key); });
        tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error || new Error('Transaksi penyimpanan dibatalkan.'));
      }); } finally { db.close(); }
    }
    async function rollbackRecords(dbName, storeName, keys, previous) {
      const db = await openDb(dbName, storeName);
      try { await new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readwrite'), store = tx.objectStore(storeName);
        keys.forEach(key => { const old = previous.get(String(key)); if (old === undefined) store.delete(key); else if (store.keyPath) store.put(old); else store.put(old, key); });
        tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error || new Error('Rollback dibatalkan.'));
      }); } finally { db.close(); }
    }
    $('renaiRestoreBackup')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0]; if (!file) return;
      let projectKeys = [], assetKeys = [], previousProjects = new Map(), previousAssets = new Map(), previousLocal = new Map();
      let projectsWritten = false, assetsWritten = false, localWritten = false;
      try {
        if (file.size > BACKUP_LIMIT_BYTES) throw new Error('File backup melebihi batas 100 MB.');
        const parsed = JSON.parse(await file.text());
        const data = validateBackup(parsed);
        projectKeys = data.projects.map(record => record.id);
        assetKeys = data.assets.map(pair => pair[0]);
        [previousProjects, previousAssets] = await Promise.all([
          getByKeys('renai-gvtl-projects-v151', 'projects', projectKeys),
          getByKeys('renai-gvtl-studio-assets-v106', 'assets', assetKeys)
        ]);
        Object.keys(data.localStorage).forEach(key => previousLocal.set(key, localStorage.getItem(key)));
        await writeRecords('renai-gvtl-projects-v151', 'projects', data.projects, record => record.id, previousProjects); projectsWritten = true;
        await writeRecords('renai-gvtl-studio-assets-v106', 'assets', data.assets.map(([key,value]) => ({key,value})), record => record.key, previousAssets); assetsWritten = true;
        localWritten = true;
        Object.entries(data.localStorage).forEach(([key,value]) => localStorage.setItem(key, value));
        setStatus('Backup berhasil dipulihkan', `${data.projects.length} proyek dan ${data.assets.length} aset divalidasi dan dipulihkan. Muat ulang aplikasi untuk memuat data terbaru.`);
      } catch (err) {
        const rollbackErrors = [];
        if (localWritten) { try { previousLocal.forEach((value,key) => value === null ? localStorage.removeItem(key) : localStorage.setItem(key,value)); } catch (rollbackError) { rollbackErrors.push('preferensi lokal: ' + rollbackError.message); } }
        if (assetsWritten) { try { await rollbackRecords('renai-gvtl-studio-assets-v106', 'assets', assetKeys, previousAssets); } catch (rollbackError) { rollbackErrors.push('aset: ' + rollbackError.message); } }
        if (projectsWritten) { try { await rollbackRecords('renai-gvtl-projects-v151', 'projects', projectKeys, previousProjects); } catch (rollbackError) { rollbackErrors.push('proyek: ' + rollbackError.message); } }
        const suffix = rollbackErrors.length ? ' PERINGATAN: rollback tidak lengkap (' + rollbackErrors.join('; ') + '). Jangan tutup halaman sebelum membuat backup data yang masih tersedia.' : ' Perubahan parsial dibatalkan sejauh memungkinkan; data lama pada record yang disentuh dipulihkan.';
        setStatus('Pemulihan backup gagal', (err.message || String(err)) + suffix, false);
      } finally { e.target.value = ''; }
    });
    $('renaiClearAllData')?.addEventListener('click', async () => {
      if (!await renaiConfirm('Hapus SEMUA proyek, foto, logo, background, tanda tangan, preferensi, dan data Renai Studio Identity dari browser ini? Buat backup terlebih dahulu jika masih diperlukan.')) return;
      try {
        const keys = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && (k.startsWith('renai-') || k.startsWith('renai_'))) keys.push(k); }
        keys.forEach(k => localStorage.removeItem(k));
        const known = ['renai-gvtl-projects-v151','renai-gvtl-studio-assets-v106','renai-gvtl-studio-assets-v104'];
        let names = known;
        if (indexedDB.databases) { try { const all = await indexedDB.databases(); names = [...new Set([...known, ...all.filter(x => /^renai-/i.test(x.name || '')).map(x => x.name)])]; } catch (_) {} }
        await Promise.all(names.map(name => new Promise(resolve => { const req = indexedDB.deleteDatabase(name); const timer = setTimeout(resolve, 2500); req.onsuccess = req.onerror = req.onblocked = () => { clearTimeout(timer); resolve(); }; })));
        setStatus('Data Renai Studio Identity dihapus', 'Muat ulang halaman untuk memulai dengan penyimpanan kosong.');
        setTimeout(() => location.href = window.RENAI_ROOT+'index.html', 900);
      } catch (err) { setStatus('Penghapusan data tidak selesai', err.message || String(err), false); }
    });
  }
})();