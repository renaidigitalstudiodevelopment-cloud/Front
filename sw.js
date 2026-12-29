const CACHE='renai-studio-3.4.0';
const FILES=["./", "./manifest.webmanifest", "./index.html", "./app/assets/backgrounds/back-default.png", "./app/assets/backgrounds/front-default.png", "./app/css/editor-base.css", "./app/css/editor-components.css", "./app/css/editor-layout.css", "./app/css/editor-responsive.css", "./app/css/pages.css", "./app/css/ui2.css", "./app/icons/icon-192.png", "./app/icons/icon-maskable.png", "./app/icons/icon.png", "./app/js/core.js", "./app/js/editor-1.js", "./app/js/editor-2.js", "./app/js/editor-3.js", "./app/js/pages.js", "./app/stickers/daftar.json", "./app/stickers/executive.svg", "./app/stickers/verified.svg", "./app/stickers/vip.svg", "./app/vendor/html2canvas.min.js", "./app/vendor/qrcode.min.js", "./pages/about.html", "./pages/bank-card.html", "./pages/editor.html", "./pages/export.html", "./pages/projects.html", "./pages/settings.html", "./pages/stickers.html", "./pages/templates.html", "./pages/workspace.html"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(FILES);}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('renai-studio-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)));
});
