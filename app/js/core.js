window.RENAI_ROOT=new URL('../../',document.currentScript.src).href;
/* ---- db ---- */
/* Satu skema database untuk semua modul; memperbaiki database kosong yang terlanjur dibuat. */
(()=>{
  const S={'renai-gvtl-projects-v151':['projects',{keyPath:'id'}],'renai-gvtl-studio-assets-v106':['assets']};
  if(!window.indexedDB)return;
  const open=IDBFactory.prototype.open, make=IDBDatabase.prototype.createObjectStore;
  IDBDatabase.prototype.createObjectStore=function(n,o){return this.objectStoreNames.contains(n)?null:make.call(this,n,o)};
  IDBFactory.prototype.open=function(name,ver){
    if(!S[name])return ver===undefined?open.call(this,name):open.call(this,name,ver);
    const r=open.call(this,name,2);
    r.addEventListener('upgradeneeded',()=>r.result.createObjectStore(...S[name]));
    r.addEventListener('blocked',()=>alert('Tutup semua tab RENAI yang lain, lalu muat ulang halaman ini.'));
    r.addEventListener('success',()=>r.result.addEventListener('versionchange',()=>r.result.close()));
    return r;
  };
})();

;
/* ---- pwa ---- */
(()=>{
const bar=(text,fn)=>{document.getElementById('renaiPwaBar')?.remove();const b=document.createElement('button');b.id='renaiPwaBar';b.type='button';b.textContent=text;b.onclick=()=>{b.remove();fn&&fn()};document.body.appendChild(b);return b};
if('serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)bar('Versi baru siap. Ketuk untuk memuat ulang.',()=>location.reload())});
 addEventListener('load',()=>navigator.serviceWorker.register(window.RENAI_ROOT+'sw.js').then(r=>r.update()).catch(e=>console.warn('[RENAI] PWA:',e)))}
navigator.storage?.persist?.().catch(()=>{});
if(/(index\.html|\/)$/.test(location.pathname))addEventListener('beforeinstallprompt',e=>{e.preventDefault();bar('Pasang aplikasi RENAI di HP ini',()=>e.prompt())});
addEventListener('offline',()=>{const b=bar('Mode offline: data tetap tersimpan di HP ini.');setTimeout(()=>b.remove(),4000)});
})();

;
/* Galeri stiker berfolder: dipakai halaman Stiker dan editor */
(()=>{
const open=()=>new Promise((ok,no)=>{const q=indexedDB.open('renai-stickers',1);q.onupgradeneeded=()=>q.result.createObjectStore('items',{keyPath:'id'});q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
const tx=async(mode,fn)=>{const db=await open();return new Promise((ok,no)=>{const t=db.transaction('items',mode),r=fn(t.objectStore('items'));t.oncomplete=()=>{db.close();ok(r.result)};t.onerror=t.onabort=()=>{db.close();no(t.error)}})};
const png=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const r=Math.min(1,300/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*r;c.height=i.height*r;c.getContext('2d').drawImage(i,0,0,c.width,c.height);ok(c.toDataURL('image/png'))};i.onerror=no;i.src=src});
const folders=()=>{try{return JSON.parse(localStorage.getItem('renai-sticker-folders'))||['Umum']}catch(_){return['Umum']}};
const saveFolders=f=>localStorage.setItem('renai-sticker-folders',JSON.stringify([...new Set(f)]));
const bc=window.BroadcastChannel?new BroadcastChannel('renai-stickers'):null;
const el=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};
window.renaiGallery=(root,onPick)=>{let cur='Umum',bundled=[];
 const tabs=el('div',{className:'st-tabs'}),grid=el('div',{className:'st-grid'}),
 file=el('input',{type:'file',accept:'image/*',multiple:true,hidden:true});
 const changed=()=>{bc?.postMessage(1);draw()};
 const btn=(text,fn,cls='')=>el('button',{type:'button',textContent:text,className:cls,onclick:e=>{e.stopPropagation();fn()}});
 async function draw(){
  const mine=await tx('readonly',s=>s.getAll()).catch(()=>[]);
  const names=[...new Set([...folders(),...mine.map(m=>m.folder),...bundled.map(b=>b.folder)])];if(!names.includes(cur))cur=names[0];
  tabs.replaceChildren(...names.map(n=>btn(n,()=>{cur=n;draw()},n===cur?'on':'')),btn('+ Folder',()=>{const n=(prompt('Nama folder baru')||'').trim().slice(0,30);if(n){saveFolders([...folders(),n]);cur=n;changed()}}));
  const items=[...bundled,...mine].filter(m=>m.folder===cur);
  grid.replaceChildren(...items.map(m=>{const card=el('div',{className:'st-item'},el('img',{src:m.data,alt:m.name}),el('span',{textContent:m.name}));
   if(onPick)card.append(btn('Pakai',async()=>onPick(await png(m.data))));
   if(m.id)card.append(btn('Hapus',async()=>{if(confirm('Hapus stiker "'+m.name+'"?')){await tx('readwrite',s=>s.delete(m.id));changed()}},'del'));return card}));
  if(!items.length)grid.append(el('p',{textContent:'Folder ini masih kosong. Ketuk "Tambah gambar".'}))}
 file.onchange=async()=>{for(const f of file.files){try{const u=URL.createObjectURL(f),data=await png(u);URL.revokeObjectURL(u);await tx('readwrite',s=>s.put({id:Date.now()+'-'+Math.random().toString(36).slice(2),folder:cur,name:f.name.replace(/\.\w+$/,''),data}))}catch(_){alert('Gagal menyimpan '+f.name)}}file.value='';changed()};
 root.replaceChildren(tabs,btn('Tambah gambar',()=>file.click(),'st-add'),file,grid);
 bc?.addEventListener('message',draw);draw();
 fetch(window.RENAI_ROOT+'app/stickers/daftar.json').then(r=>r.json()).then(l=>{bundled=l.map(x=>({folder:x.folder,name:x.name,data:window.RENAI_ROOT+'app/stickers/'+x.file}));draw()}).catch(()=>{})};
})();
