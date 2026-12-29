window.RENAI_ROOT=new URL('../../',document.currentScript.src).href;
/* ---- ruang data per proyek ---- */
(()=>{
const RE=/^(renai-gvtl-identity-studio-v\d+(-timestamp)?|renai-kartu-layout-v1(-\w+)?|renai-kartu-template|renai-card-colors|renai-v132-object-transform|renai-v133-typography|renai-photo-ratio-v\d+|renai-v12-project-name|lcBank\w+)$/;
const P=Storage.prototype,g=P.getItem,s=P.setItem,r=P.removeItem,ACT='renai-active-project-v151';
const editor=/workspace\.html$/.test(location.pathname),newId=()=>'p-'+Date.now()+'-'+Math.random().toString(36).slice(2,8);
let pid=g.call(localStorage,ACT)||'';
if(!pid&&editor){pid=newId();s.call(localStorage,ACT,pid)}
const k=(st,key)=>st===localStorage&&RE.test(key)?key+'@'+pid:key;
/* data lama (sebelum dipisah) diwariskan hanya ke proyek yang terakhir aktif */
if(pid&&!g.call(localStorage,'renai-scope-owner')){s.call(localStorage,'renai-scope-owner',pid);
 Object.keys(localStorage).filter(x=>RE.test(x)).forEach(x=>{s.call(localStorage,x+'@'+pid,g.call(localStorage,x));r.call(localStorage,x)})}
P.getItem=function(key){return g.call(this,k(this,key))};
P.removeItem=function(key){return r.call(this,k(this,key))};
P.setItem=function(key,v){s.call(this,k(this,key),v);
 if(editor&&key===ACT&&v&&v!==pid)setTimeout(()=>location.reload(),350)};
const own=id=>Object.keys(localStorage).filter(x=>x.endsWith('@'+id));
window.RENAI_SCOPE={pid,newId,editor,
 dump:id=>Object.fromEntries(own(id).filter(x=>!x.startsWith('renai-gvtl-identity')).map(x=>[x.slice(0,-id.length-1),g.call(localStorage,x)])),
 restore:(id,o)=>Object.entries(o||{}).forEach(([key,v])=>{if(g.call(localStorage,key+'@'+id)==null)s.call(localStorage,key+'@'+id,v)}),
 wipe:()=>Object.keys(localStorage).filter(x=>x.includes('@p-')||x==='renai-scope-owner').forEach(x=>r.call(localStorage,x)),
 extras:id=>{if(id!==pid)return{};const o={kartu:window.RENAI_SCOPE.dump(id)};try{const c=document.getElementById('lcView');if(c&&c.width){const t=document.createElement('canvas');t.width=360;t.height=Math.round(360*c.height/c.width);t.getContext('2d').drawImage(c,0,0,t.width,t.height);o.thumb=t.toDataURL('image/jpeg',.8)}}catch(_){}return o}};
document.addEventListener('click',e=>{if(e.target.closest?.('#clearDeviceData'))setTimeout(()=>{},0)},true);
})();
/* ---- dialog sendiri, pengganti kotak bawaan browser ---- */
(()=>{
const box=(msg,{input,cancel=true,ok='Oke'}={})=>new Promise(res=>{const d=document.createElement('dialog');d.className='rn-dialog';
 d.innerHTML='<form method="dialog"><header><img alt=""><b>Renai Studio Identity</b></header><p></p><input maxlength="80" hidden><footer><button type="button" class="no">Batal</button><button class="yes"></button></footer></form>';
 d.querySelector('img').src=(window.RENAI_ROOT||'./')+'app/icons/icon-192.png';d.querySelector('p').textContent=msg;
 const i=d.querySelector('input'),no=d.querySelector('.no');d.querySelector('.yes').textContent=ok;no.hidden=!cancel;
 if(input!==undefined){i.hidden=false;i.value=input}
 const end=v=>{d.close();d.remove();res(v)};
 d.querySelector('form').onsubmit=e=>{e.preventDefault();end(input!==undefined?i.value:true)};
 no.onclick=()=>end(input!==undefined?null:false);d.oncancel=e=>{e.preventDefault();no.onclick()};
 (document.body||document.documentElement).appendChild(d);d.showModal();if(input!==undefined)i.select()});
window.renaiPrompt=(m,v='')=>box(m,{input:v,ok:'Simpan'});
window.renaiConfirm=m=>box(m,{ok:'Lanjutkan'});
window.alert=m=>{box(String(m),{cancel:false})};
const link=document.createElement('link');link.rel='stylesheet';link.href=window.RENAI_ROOT+'app/css/ui2.css';document.head.appendChild(link);addEventListener('DOMContentLoaded',()=>document.head.appendChild(link));
/* tirai muat: editor tidak tampil setengah jadi */
if(window.RENAI_SCOPE.editor){const h=document.documentElement;h.classList.add('rn-loading');
 const done=()=>h.classList.remove('rn-loading');
 addEventListener('load',async()=>{try{await window.renaiAssetsReady;await document.fonts.ready}catch(_){}setTimeout(done,900)});setTimeout(done,6000)}
})();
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
const png=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const r=Math.min(1,600/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*r;c.height=i.height*r;c.getContext('2d').drawImage(i,0,0,c.width,c.height);ok(c.toDataURL('image/png'))};i.onerror=no;i.src=src});
const folders=()=>{try{return JSON.parse(localStorage.getItem('renai-sticker-folders'))||['Umum']}catch(_){return['Umum']}};
const saveFolders=f=>localStorage.setItem('renai-sticker-folders',JSON.stringify([...new Set(f)]));
const bc=window.BroadcastChannel?new BroadcastChannel('renai-stickers'):null;
const el=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};
/* galeri umum: app/stickers/umum/stiker-1..100; hanya yang ada yang tampil */
let cache;const probe=(n,ext)=>new Promise(ok=>{const i=new Image();i.onload=()=>ok({folder:'Galeri RENAI',name:'Stiker '+n,data:i.src});i.onerror=()=>ok(null);i.src=window.RENAI_ROOT+'app/stickers/umum/stiker-'+n+'.'+ext});
const publik=()=>cache||(cache=(async()=>{const out=[];for(let a=1;a<=100;a+=10){const hit=(await Promise.all([...Array(10)].map(async(_,k)=>await probe(a+k,'png')||await probe(a+k,'webp')))).filter(Boolean);if(!hit.length)break;out.push(...hit)}return out})());
window.renaiGallery=(root,onPick)=>{let cur='Umum',bundled=[];
 const tabs=el('div',{className:'st-tabs'}),grid=el('div',{className:'st-grid'}),
 file=el('input',{type:'file',accept:'image/*',multiple:true,hidden:true});
 const changed=()=>{bc?.postMessage(1);draw()};
 const btn=(text,fn,cls='')=>el('button',{type:'button',textContent:text,className:cls,onclick:e=>{e.stopPropagation();fn()}});
 async function draw(){
  const mine=await tx('readonly',s=>s.getAll()).catch(()=>[]);
  const names=[...new Set([...bundled.map(b=>b.folder),...mine.map(m=>m.folder),...(folders().includes(cur)&&cur!=='Umum'?[cur]:[])])];if(!names.includes(cur))cur=names[0];
  tabs.replaceChildren(...names.map(n=>btn(n,()=>{cur=n;draw()},n===cur?'on':'')),btn('+ Folder',async ()=>{const n=(await renaiPrompt('Nama folder baru')||'').trim().slice(0,30);if(n){saveFolders([...folders(),n]);cur=n;changed()}}));
  const items=[...bundled,...mine].filter(m=>m.folder===cur);
  grid.replaceChildren(...items.map(m=>{const card=el('div',{className:'st-item'},el('img',{src:m.data,alt:m.name}),el('span',{textContent:m.name}));
   if(onPick)card.append(btn('Pakai',async()=>onPick(await png(m.data))));
   if(m.id)card.append(btn('Hapus',async()=>{if(await renaiConfirm('Hapus stiker "'+m.name+'"?')){await tx('readwrite',s=>s.delete(m.id));changed()}},'del'));return card}));
  tabs.hidden=!names.length;grid.hidden=!items.length}
 file.onchange=async()=>{for(const f of file.files){try{const u=URL.createObjectURL(f),data=await png(u);URL.revokeObjectURL(u);await tx('readwrite',s=>s.put({id:Date.now()+'-'+Math.random().toString(36).slice(2),folder:cur||'Umum',name:f.name.replace(/\.\w+$/,''),data}))}catch(_){alert('Gagal menyimpan '+f.name)}}file.value='';changed()};
 root.replaceChildren(tabs,btn('Tambah gambar',()=>file.click(),'st-add'),file,grid);
 bc?.addEventListener('message',draw);draw();
 publik().then(l=>{if(l.length){bundled=[...l,...bundled];cur=l[0].folder;draw()}});
 fetch(window.RENAI_ROOT+'app/stickers/daftar.json').then(r=>r.json()).then(l=>{bundled=[...bundled,...l.map(x=>({folder:x.folder,name:x.name,data:window.RENAI_ROOT+'app/stickers/'+x.file}))];draw()}).catch(()=>{})};
})();

;/* ukuran tampilan (halaman selain editor) */
addEventListener('DOMContentLoaded',()=>{if(window.RENAI_SCOPE.editor)return;const v=localStorage.getItem('renai-ui-scale')||'1';document.body.style.zoom=v;const s=document.getElementById('renaiScale');if(s){s.value=v;s.onchange=()=>{localStorage.setItem('renai-ui-scale',s.value);document.body.style.zoom=s.value}}});
