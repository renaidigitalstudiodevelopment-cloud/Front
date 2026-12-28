(()=>{
const bar=(text,fn)=>{document.getElementById('renaiPwaBar')?.remove();const b=document.createElement('button');b.id='renaiPwaBar';b.type='button';b.textContent=text;b.onclick=()=>{b.remove();fn&&fn()};document.body.appendChild(b);return b};
if('serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)bar('Versi baru siap. Ketuk untuk memuat ulang.',()=>location.reload())});
 addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').then(r=>r.update()).catch(e=>console.warn('[RENAI] PWA:',e)))}
navigator.storage?.persist?.().catch(()=>{});
if(/(index\.html|\/)$/.test(location.pathname))addEventListener('beforeinstallprompt',e=>{e.preventDefault();bar('Pasang aplikasi RENAI di HP ini',()=>e.prompt())});
addEventListener('offline',()=>{const b=bar('Mode offline: data tetap tersimpan di HP ini.');setTimeout(()=>b.remove(),4000)});
})();
