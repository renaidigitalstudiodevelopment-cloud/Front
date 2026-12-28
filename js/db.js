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
