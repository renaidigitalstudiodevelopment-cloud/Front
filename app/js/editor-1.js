/* ---- security ---- */
/* Pembersih HTML yang dipakai setiap kali markup tersimpan dimuat. */
window.renaiSafe = function (html) {
  const t = document.createElement('template');
  t.innerHTML = String(html == null ? '' : html);
  t.content.querySelectorAll('script,iframe,object,embed,base,meta,link,form,style,foreignObject,animate,set').forEach(n => n.remove());
  t.content.querySelectorAll('*').forEach(n => [...n.attributes].forEach(a => {
    const k = a.name.toLowerCase(), v = a.value.replace(/[\u0000-\u0020]+/g, '').toLowerCase();
    if (k.startsWith('on') || k === 'srcdoc' || k === 'formaction' || /^(javascript|vbscript|data:text\/html)/.test(v)) n.removeAttribute(a.name);
  }));
  return t.innerHTML;
};

;
/* ---- legacy-01 ---- */

const $ = id => document.getElementById(id);
// One source field may feed multiple card locations. Keep every mapping explicit.
const fieldTargets = {
 companyNameInput:['frontCompanyName','backCompanyName'],
 companyTaglineInput:['frontCompanyTagline'],
 companyFooterInput:['frontCompanyFooter','frontFooterText'],
 companySeriesInput:['frontSeriesText','frontSampleSeries','backSampleSeries'],
 returnNoteInput:['backReturnNote'],
 nameInput:['frontName'],
 roleInput:['frontRole'],
 idInput:['frontId','backId'],
 personalPhone:['frontPhone','backPersonalPhone'],
 addressInput:['backAddress'],
 personalEmail:['backPersonalEmail'],
 companyPhone:['backCompanyPhone'],
 companyEmail:['backCompanyEmail'],
 statusInput:['frontStatus','backStatus'],
 birthDateInput:['frontBirthDate']
};
function value(id){return $(id).value.trim()}

const BUILTIN_BACKGROUNDS = {
  front: "../app/assets/backgrounds/front-default.png",
  back: "../app/assets/backgrounds/back-default.png"
};
function setCardBackground(cardId, data, sliderId) {
  const card = $(cardId);
  card.dataset.renaiBaseBackground = `url("${data}")`;
  card.style.setProperty('background-size','100% 100%, 100% 100%','important');
  card.style.setProperty('background-position','center, center','important');
  card.style.setProperty('background-repeat','no-repeat, no-repeat','important');
  card.classList.add('has-custom-bg');
  applyBackgroundBrightness(cardId, sliderId);
}
function applyBackgroundBrightness(cardId, sliderId) {
  const card=$(cardId), slider=$(sliderId);
  if(!card || !slider)return;
  const brightness=Math.max(15,Math.min(100,Number(slider.value)||72));
  const dim=((100-brightness)/100)*.72;
  const base=card.dataset.renaiBaseBackground || getComputedStyle(card).backgroundImage;
  card.style.setProperty('background-image',`linear-gradient(rgba(0,0,0,${dim.toFixed(3)}),rgba(0,0,0,${dim.toFixed(3)})), ${base}`,'important');
  const output=$(sliderId+'Value'); if(output)output.textContent=brightness+'%';
}
function setBuiltinBackground(cardId, data) {
  setCardBackground(cardId,data,cardId==='frontCard'?'frontBgBrightness':'backBgBrightness');
}
setBuiltinBackground('frontCard', BUILTIN_BACKGROUNDS.front);
setBuiltinBackground('backCard', BUILTIN_BACKGROUNDS.back);

function update(){
 Object.entries(fieldTargets).forEach(([source,targets])=>{
  const text=value(source)||'';
  targets.forEach(target=>$(target).textContent=text);
 });
 $('frontNickname').textContent=value('nicknameInput') ? '“'+value('nicknameInput')+'”' : '';
 $('backValidity').textContent=[value('startDate'),value('endDate')].filter(Boolean).join(' – ');
}
Object.keys(fieldTargets).concat(['startDate','endDate','nicknameInput']).forEach(id=>$(id).addEventListener('input',update));
function upload(inputId,imgId,emptyId){
 $(inputId).addEventListener('change',e=>{
  const file=e.target.files&&e.target.files[0]; if(!file)return;
  if(!file.type.startsWith('image/')){alert('Pilih file gambar.');e.target.value='';return;}
  if(inputId==='signatureUpload' && file.size>8*1024*1024){alert('Ukuran gambar tanda tangan maksimal 8 MB. Gunakan PNG transparan agar hasilnya rapi.');e.target.value='';return;}
  const reader=new FileReader();
  reader.onload=()=>{$(imgId).src=reader.result;$(imgId).classList.remove('hidden');if(emptyId)$(emptyId).classList.add('hidden');};
  reader.readAsDataURL(file);
 });
}
upload('photoUpload','portrait','photoEmpty');
// Signature upload is handled once by the IndexedDB asset manager below.
// This avoids duplicate FileReader work while keeping the preview and saved asset in sync.
function clearBackEmblem(){
 const img=$('backEmblemImage'),placeholder=$('backEmblemPlaceholder');
 img.removeAttribute('src');img.classList.add('hidden');placeholder.classList.remove('hidden');
 $('backEmblemUpload').value='';
 window.renaiDeleteAsset?.('backEmblem');
}
$('backEmblemUpload').addEventListener('change',e=>{
 const file=e.target.files&&e.target.files[0];if(!file)return;
 if(!file.type.startsWith('image/')){alert('Pilih file gambar emblem yang valid.');e.target.value='';return;}
 if(file.size>8*1024*1024){alert('Ukuran emblem maksimal 8 MB.');e.target.value='';return;}
 readImageFile(file,data=>{
  $('backEmblemImage').src=data;$('backEmblemImage').classList.remove('hidden');
  $('backEmblemPlaceholder').classList.add('hidden');
 });
});
$('clearBackEmblem').addEventListener('click',clearBackEmblem);

function readImageFile(file, done){
 if(!file || !file.type.startsWith('image/')){alert('Pilih file gambar yang valid.');return;}
 const reader=new FileReader();
 reader.onload=()=>done(reader.result);
 reader.readAsDataURL(file);
}
function bindCardBackground(inputId, cardId){
 $(inputId).addEventListener('change',e=>{
  const file=e.target.files&&e.target.files[0];if(!file)return;
  readImageFile(file,data=>{
   setCardBackground(cardId,data,cardId==='frontCard'?'frontBgBrightness':'backBgBrightness');
  });
 });
}
bindCardBackground('frontBgUpload','frontCard');
bindCardBackground('backBgUpload','backCard');
$('globeUpload').addEventListener('change',e=>{
 const file=e.target.files&&e.target.files[0];if(!file)return;
 readImageFile(file,data=>{
  const globeSlot = $('globeImage');
  if(globeSlot){ globeSlot.src=data; globeSlot.classList.remove('hidden'); }
 });
});
$('resetDesign').addEventListener('click',()=>{
 setBuiltinBackground('frontCard', BUILTIN_BACKGROUNDS.front);
 setBuiltinBackground('backCard', BUILTIN_BACKGROUNDS.back);
 ['globeUpload','frontBgUpload','backBgUpload'].forEach(id=>$(id).value='');
});
$('sealUpload').addEventListener('change',e=>{
 const file=e.target.files&&e.target.files[0];if(!file)return;
 if(!file.type.startsWith('image/')){alert('Pilih file gambar.');return;}
 const reader=new FileReader();reader.onload=()=>{
  $('sealImage').src=reader.result;$('sealImage').classList.remove('hidden');$('sealFallback').classList.add('hidden');
 };reader.readAsDataURL(file);
});
$('nicknameInput').addEventListener('input',update);
$('logoUpload').addEventListener('change',e=>{
 const file=e.target.files&&e.target.files[0];if(!file)return;
 if(!file.type.startsWith('image/')){alert('Pilih file gambar.');return;}
 const reader=new FileReader();reader.onload=()=>{
  $('logoImage').src=reader.result;$('logoImage').classList.remove('hidden');$('logoFallback').classList.add('hidden');
 };reader.readAsDataURL(file);
});
function makeQR(){
 const target=value('urlInput');const box=$('qr');box.innerHTML='';
 if(!target){box.innerHTML='<span style="font-size:8px;color:#333;text-align:center">MASUKKAN URL<br>COMPANY PROFILE</span>';return;}
 try{if(!window.QRCode)throw new Error('library');new QRCode(box,{text:target,width:110,height:110,colorDark:'#111',colorLight:'#fff',correctLevel:QRCode.CorrectLevel.M});}
 catch(e){box.innerHTML='<span style="font-size:8px;color:#8b2525;text-align:center">QR TIDAK TERSEDIA<br>PERIKSA KONEKSI</span>';}
}
$('refreshQR').addEventListener('click',makeQR);
$('urlInput').addEventListener('change',makeQR);
function setSide(side){
 const front=side==='front';
 $('frontCard').classList.toggle('hidden',!front);$('backCard').classList.toggle('hidden',front);
 $('frontTab').classList.toggle('active',front);$('backTab').classList.toggle('active',!front);
 $('frontTab').classList.toggle('secondary',!front);$('backTab').classList.toggle('secondary',front);
}
$('frontTab').addEventListener('click',()=>setSide('front'));
$('backTab').addEventListener('click',()=>setSide('back'));
$('printBtn').addEventListener('click',async()=>{
 const button=$('printBtn');
 if(button){button.disabled=true;button.dataset.originalText=button.textContent;button.textContent='MENYIAPKAN CETAK…';}
 try{
  // Wait for the active project's full layout restore before preparing print output.
  if(window.renaiProjectReady) await window.renaiProjectReady;
  if(window.renaiAssetsReady) await window.renaiAssetsReady;
  if(typeof update==='function')update();
  const verticalMode=$('cardFormat')?.value==='employee-vertical';
  ['frontCard','backCard'].forEach(id=>$(id)?.classList.toggle('card-vertical',verticalMode));
  if(typeof makeQR==='function')makeQR();
  const format=$('cardFormat')?.value||'pvc-landscape';
  const sides=$('printSides')?.value||'both';
  const vertical=format==='employee-vertical';
  const paperMode=$('printPaperMode')?.value||'pvc';
  const width=vertical?'53.98mm':'85.60mm',height=vertical?'85.60mm':'53.98mm';
  const orientationChoice=$('printPaperOrientation')?.value||'auto';
  const paperOrientation=orientationChoice==='auto'?(vertical?'portrait':'landscape'):orientationChoice;
  const pageWidth=paperMode==='a4'?(paperOrientation==='landscape'?'297mm':'210mm'):width;
  const pageHeight=paperMode==='a4'?(paperOrientation==='landscape'?'210mm':'297mm'):height;
  document.getElementById('renaiDynamicPageSize')?.remove();
  const pageStyle=document.createElement('style');pageStyle.id='renaiDynamicPageSize';
  pageStyle.textContent=paperMode==='a4'?`@page{size:A4 ${paperOrientation};margin:0}`:`@page{size:${width} ${height};margin:0}`;
  document.head.appendChild(pageStyle);
  const front=$('frontCard').cloneNode(true),back=$('backCard').cloneNode(true);
  // Retain the stylesheet cascade. Copying every computed property freezes
  // editor viewport dimensions and can distort the physical print layout.
  front.classList.remove('hidden');back.classList.remove('hidden');
  front.classList.toggle('card-vertical',vertical);back.classList.toggle('card-vertical',vertical);
  $('printFront').classList.toggle('print-omit',sides==='back');
  $('printBack').classList.toggle('print-omit',sides==='front');
  $('printFront').classList.toggle('print-last-page',sides==='front');
  $('printBack').classList.toggle('print-last-page',sides!=='both');
  $('printFront').classList.toggle('vertical-page',vertical);
  $('printBack').classList.toggle('vertical-page',vertical);
  ['printFront','printBack'].forEach(id=>{
   const page=$(id);page.classList.toggle('a4-print-page',paperMode==='a4');
   page.classList.toggle('a4-landscape',paperMode==='a4'&&paperOrientation==='landscape');
   page.style.width=pageWidth;page.style.height=pageHeight;
  });
  $('printFront').querySelector('.print-stage').replaceChildren(front);
  $('printBack').querySelector('.print-stage').replaceChildren(back);
  // Canvas pixels are not reliably copied by cloneNode; recreate the QR in the print copy.
  const printQr=$('printBack').querySelector('#qr');
  const target=value('urlInput');
  if(printQr){
   printQr.innerHTML='';
   if(target && window.QRCode){
    try{new QRCode(printQr,{text:target,width:110,height:110,colorDark:'#111',colorLight:'#fff',correctLevel:QRCode.CorrectLevel.M});}
    catch(error){printQr.textContent='URL TIDAK VALID';}
   }else{printQr.innerHTML='<span style="font-size:8px;color:#333;text-align:center">MASUKKAN URL<br>COMPANY PROFILE</span>';}
  }
  // Wait for uploaded photos/logos/signatures and web fonts before print layout is captured.
  const images=[...$('printRoot').querySelectorAll('img')];
  await Promise.all(images.map(img=>{
   if(!img.src || (img.complete && img.naturalWidth>0))return Promise.resolve();
   if(typeof img.decode==='function')return img.decode().catch(()=>{});
   return new Promise(resolve=>{img.onload=img.onerror=resolve;});
  }));
  if(document.fonts?.ready)await document.fonts.ready;
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  window.print();
 }catch(error){
  console.error('Print preparation failed:',error);
  alert('Kartu belum siap dicetak. Muat ulang halaman lalu coba lagi. Data perangkat tidak dihapus.');
 }finally{
  if(button){button.disabled=false;button.textContent=button.dataset.originalText||'CETAK KARTU';}
 }
});
update();


;
/* ---- legacy-02 ---- */

/* Renai Studio Identity V10.6 — privacy-first blank template and device data reset */
(()=>{
 const $=id=>document.getElementById(id);
 const storeKey='renai-gvtl-identity-studio-v106';
 const inputIds=['cardFormat','printSides','printPaperMode','frontBgBrightness','backBgBrightness','companyNameInput','companyTaglineInput','companyFooterInput','companySeriesInput','returnNoteInput','nameInput','nicknameInput','roleInput','idInput','personalPhone','personalEmail','companyPhone','companyEmail','addressInput','statusInput','birthDateInput','startDate','endDate','urlInput','sideNameInput','signatureTextInput'];
 const reverseTargets={frontCompanyName:'companyNameInput',backCompanyName:'companyNameInput',frontCompanyTagline:'companyTaglineInput',frontCompanyFooter:'companyFooterInput',frontFooterText:'companyFooterInput',frontSeriesText:'companySeriesInput',frontSampleSeries:'companySeriesInput',backSampleSeries:'companySeriesInput',backReturnNote:'returnNoteInput',frontName:'nameInput',frontNickname:'nicknameInput',frontRole:'roleInput',frontId:'idInput',backId:'idInput',frontPhone:'personalPhone',backPersonalPhone:'personalPhone',backCompanyPhone:'companyPhone',backPersonalEmail:'personalEmail',backCompanyEmail:'companyEmail',backAddress:'addressInput',frontStatus:'statusInput',backStatus:'statusInput',frontBirthDate:'birthDateInput',sideName:'sideNameInput',signaturePlaceholder:'signatureTextInput'};
 let restoring=false;
 function readState(){try{const current=localStorage.getItem(storeKey);return current?JSON.parse(current):{}}catch(e){return {}}}
 function applyCardFormat(){const vertical=$('cardFormat')?.value==='employee-vertical';['frontCard','backCard'].forEach(id=>$(id)?.classList.toggle('card-vertical',vertical));document.documentElement.classList.toggle('renai-vertical-print',vertical);}
 $('cardFormat')?.addEventListener('change',()=>{applyCardFormat();persist()});
 ['frontBgBrightness','backBgBrightness'].forEach((id)=>$(id)?.addEventListener('input',()=>{applyBackgroundBrightness(id==='frontBgBrightness'?'frontCard':'backCard',id);persist()}));
 function persist(){if(restoring)return;const state={inputs:{},texts:{},accent:$('accentColor')?.value||'#c4a879'};inputIds.forEach(id=>{if($(id))state.inputs[id]=$(id).value});document.querySelectorAll('#frontCard [data-card-editable],#backCard [data-card-editable]').forEach(el=>{if(el.id)state.texts[el.id]=el.innerHTML});try{localStorage.setItem(storeKey,JSON.stringify(state))}catch(e){/* Storage quota: text editing remains available for this session. */}}
 function applyAccent(hex){if(!/^#[0-9a-f]{6}$/i.test(hex))return;const n=parseInt(hex.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255;if(window.renaiSignatureContext)window.renaiSignatureContext.strokeStyle=hex;if($('accentColor'))$('accentColor').value=hex;persist()}
 function makeEditable(){document.querySelectorAll('#frontCard *,#backCard *').forEach(el=>{if(['IMG','SVG','PATH','G','CANVAS','STYLE','SCRIPT'].includes(el.tagName))return;const direct=[...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());if(direct){el.setAttribute('contenteditable','true');el.setAttribute('spellcheck','false');el.dataset.cardEditable='1';}})}
 function applySaved(){const state=readState();restoring=true;Object.entries(state.inputs||{}).forEach(([id,v])=>{if($(id))$(id).value=v});if(typeof update==='function')update();Object.entries(state.texts||{}).forEach(([id,v])=>{if($(id))$(id).innerHTML=renaiSafe(v)});if(state.accent)applyAccent(state.accent);restoring=false;applyCardFormat();applyBackgroundBrightness('frontCard','frontBgBrightness');applyBackgroundBrightness('backCard','backBgBrightness');}
 // Role templates keep the layout reusable for CEO, CTO and custom positions.
 $('rolePreset')?.addEventListener('change',e=>{const raw=e.target.value;if(raw==='custom')return;const parts=raw.split('|');const title=parts[1]||'';const code=parts[2]||'ID';$('roleInput').value=title;$('idInput').value='RENAI-'+code+'-001';const stamp=$('stampRole');if(stamp)stamp.textContent=code.length>7?code.slice(0,7):code;const line=$('stampLine1');if(line)line.textContent=parts[0]==='founder'?'FOUNDER':'IDENTITY';if(typeof update==='function')update();persist()});
 $('sideNameInput')?.addEventListener('input',()=>{if($('sideName'))$('sideName').textContent=$('sideNameInput').value.toUpperCase();persist()});
 $('signatureTextInput')?.addEventListener('input',()=>{if($('signaturePlaceholder'))$('signaturePlaceholder').textContent=$('signatureTextInput').value;persist()});
 $('accentColor')?.addEventListener('input',e=>applyAccent(e.target.value));
 document.querySelectorAll('[data-accent]').forEach(btn=>btn.addEventListener('click',()=>applyAccent(btn.dataset.accent)));
 document.addEventListener('input',e=>{const el=e.target;if(el.matches('#frontCard [contenteditable="true"],#backCard [contenteditable="true"]')){const source=reverseTargets[el.id];if(source&&$(source)){$(source).value=el.innerText;if(typeof update==='function'&&!['sideName','signaturePlaceholder'].includes(el.id))update();}if(el.id==='sideName')$('sideNameInput').value=el.innerText;if(el.id==='signaturePlaceholder')$('signatureTextInput').value=el.innerText;persist()}else if(inputIds.includes(el.id)){if(typeof update==='function')update();if(el.id==='sideNameInput')$('sideName').textContent=el.value.toUpperCase();if(el.id==='signatureTextInput'&&!$('signatureImage').classList.contains('hidden')){}else if(el.id==='signatureTextInput')$('signaturePlaceholder').textContent=el.value;persist()}});
 document.addEventListener('blur',e=>{if(e.target.matches?.('#frontCard [contenteditable="true"],#backCard [contenteditable="true"]'))persist()},true);
 // Digital signature pad (finger or mouse); the drawn result is applied as a transparent PNG.
 const pad=$('signaturePad'),ctx=pad?.getContext('2d');let drawing=false,hasInk=false;
 if(ctx){window.renaiSignatureContext=ctx;ctx.lineWidth=5;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=$('accentColor')?.value||'#c4a879';const point=e=>{const r=pad.getBoundingClientRect();return{x:(e.clientX-r.left)*pad.width/r.width,y:(e.clientY-r.top)*pad.height/r.height}};pad.addEventListener('pointerdown',e=>{drawing=true;pad.setPointerCapture(e.pointerId);const p=point(e);ctx.beginPath();ctx.moveTo(p.x,p.y)});pad.addEventListener('pointermove',e=>{if(!drawing)return;const p=point(e);ctx.lineTo(p.x,p.y);ctx.stroke();hasInk=true});const finish=()=>{if(!drawing)return;drawing=false;if(hasInk){const img=$('signatureImage');img.src=pad.toDataURL('image/png');img.classList.remove('hidden');$('signaturePlaceholder').classList.add('hidden');}};pad.addEventListener('pointerup',finish);pad.addEventListener('pointercancel',finish);}
 $('clearSignature')?.addEventListener('click',()=>{if(ctx)ctx.clearRect(0,0,pad.width,pad.height);hasInk=false;$('signatureImage').removeAttribute('src');$('signatureImage').classList.add('hidden');$('signaturePlaceholder').classList.remove('hidden');$('signaturePlaceholder').textContent=$('signatureTextInput').value;persist()});
 // Any uploaded/drawn signature remains visible in print clones because it is an image element.
 // Direct text editing is intentionally limited to text nodes; card geometry remains fixed.
 makeEditable();applySaved();makeEditable();
 inputIds.forEach(id=>$(id)?.addEventListener('change',persist));
})();


;
/* ---- legacy-03 ---- */

/* Uploaded artwork is stored in IndexedDB so a hosted website session can reopen the same design. */
(()=>{
 const dbName='renai-gvtl-studio-assets-v106';let dbPromise;
 function db(){if(dbPromise)return dbPromise;dbPromise=new Promise((resolve,reject)=>{const req=indexedDB.open(dbName,1);req.onupgradeneeded=()=>req.result.createObjectStore('assets');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});return dbPromise}
 const sk=k=>k+'@'+window.RENAI_SCOPE.pid;
 async function put(key,data){key=sk(key);try{const d=await db();await new Promise((res,rej)=>{const tx=d.transaction('assets','readwrite');tx.objectStore('assets').put(data,key);tx.oncomplete=res;tx.onerror=()=>rej(tx.error)})}catch(e){console.warn('Asset storage unavailable',e)}}
 async function get(key){const old=key;key=sk(key);try{const d=await db();return await new Promise((res,rej)=>{const tx=d.transaction('assets','readonly'),q=tx.objectStore('assets').get(key);q.onsuccess=()=>res(q.result||null);q.onerror=()=>rej(q.error)})}catch(e){return null}}
 async function del(key){key=sk(key);try{const d=await db();d.transaction('assets','readwrite').objectStore('assets').delete(key)}catch(e){}}
 async function legacy(key){try{const d=await db();return await new Promise(res=>{const t=d.transaction('assets','readwrite'),o=t.objectStore('assets'),q=o.get(key);q.onsuccess=()=>{if(q.result)o.delete(key);res(q.result||null)};q.onerror=()=>res(null)})}catch(e){return null}}
 window.renaiDeleteAsset=del;
 const map={globeUpload:'globe',frontBgUpload:'frontBg',backBgUpload:'backBg',photoUpload:'photo',logoUpload:'logo',signatureUpload:'signature',sealUpload:'seal',backEmblemUpload:'backEmblem'};
 Object.entries(map).forEach(([input,key])=>{document.getElementById(input)?.addEventListener('change',e=>{const f=e.target.files?.[0];if(!f)return;if(!f.type.startsWith('image/')){alert('Pilih file gambar yang valid.');e.target.value='';return;}if(key==='signature'&&f.size>8*1024*1024){alert('Ukuran gambar tanda tangan maksimal 8 MB.');e.target.value='';return;}const r=new FileReader();r.onerror=()=>{console.warn('Gagal membaca aset:',key);alert('Gambar tidak dapat dibaca. Coba pilih file lain.');};r.onload=()=>{apply(key,r.result);put(key,r.result);};r.readAsDataURL(f)});});
 const apply=(key,data)=>{if(!data)return;const $=id=>document.getElementById(id);switch(key){case'frontBg':setCardBackground('frontCard',data,'frontBgBrightness');break;case'backBg':setCardBackground('backCard',data,'backBgBrightness');break;case'globe':if($('globeImage')){$('globeImage').src=data;$('globeImage').classList.remove('hidden')}break;case'photo':$('portrait').src=data;$('portrait').classList.remove('hidden');$('photoEmpty').classList.add('hidden');break;case'logo':$('logoImage').src=data;$('logoImage').classList.remove('hidden');$('logoFallback').classList.add('hidden');break;case'signature':$('signatureImage').src=data;$('signatureImage').classList.remove('hidden');$('signaturePlaceholder').classList.add('hidden');break;case'seal':$('sealImage').src=data;$('sealImage').classList.remove('hidden');$('sealFallback').classList.add('hidden');break;case'backEmblem':$('backEmblemImage').src=data;$('backEmblemImage').classList.remove('hidden');$('backEmblemPlaceholder').classList.add('hidden');break;}};
 window.addEventListener('DOMContentLoaded',()=>{window.renaiAssetsReady=(async()=>{for(const key of Object.values(map)){let d=await get(key);if(!d&&localStorage.getItem('renai-scope-owner')===window.RENAI_SCOPE.pid){d=await legacy(key);if(d)await put(key,d)}apply(key,d)}})();});
 document.getElementById('resetDesign')?.addEventListener('click',()=>{['frontBg','backBg','globe'].forEach(del)});
})();


;
/* ---- legacy-04 ---- */

(()=>{
 const $=id=>document.getElementById(id);
 const button=$("clearDeviceData");
 button?.addEventListener("click",async()=>{
   const ok=await renaiConfirm("Hapus semua data RENAI Identity Studio yang tersimpan di perangkat ini? Nama, alamat, kontak, foto, tanda tangan, logo, background unggahan, dan pengaturan akan dihapus. Aplikasi akan kembali kosong.");
   if(!ok)return;
   button.disabled=true;button.textContent="MENGHAPUS DATA…";
   try{
     ["renai-gvtl-identity-studio-v104","renai-gvtl-identity-studio-v105","renai-gvtl-identity-studio-v106","renai-gvtl-identity-studio-v14","renai-gvtl-identity-studio-v14-timestamp","renai-active-project-v151","renai-project-workspace-v152","renai-v132-object-transform","renai-theme-v157"].forEach(k=>localStorage.removeItem(k));window.RENAI_SCOPE.wipe();
     await new Promise(resolve=>{
       try{
         const req=indexedDB.open("renai-gvtl-studio-assets-v106");
         req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains("assets"))req.result.createObjectStore("assets");};
         req.onsuccess=()=>{const db=req.result;if(!db.objectStoreNames.contains("assets")){db.close();resolve();return;}const tx=db.transaction("assets","readwrite");tx.objectStore("assets").clear();tx.oncomplete=()=>{db.close();resolve();};tx.onerror=()=>{db.close();resolve();};};
         req.onerror=()=>resolve();
       }catch(e){resolve();}
     });
     try{const legacy=indexedDB.deleteDatabase("renai-gvtl-studio-assets-v104");legacy.onerror=()=>{};}catch(e){}
     await new Promise(resolve=>{try{const req=indexedDB.deleteDatabase("renai-gvtl-projects-v151");req.onsuccess=req.onerror=req.onblocked=()=>resolve();}catch(e){resolve();}});
     location.reload();
   }catch(e){button.disabled=false;button.textContent="HAPUS SEMUA DATA DI PERANGKAT";alert("Sebagian data tidak dapat dihapus. Coba tutup dan buka kembali aplikasi, lalu ulangi.");}
 });
})();


;
/* ---- legacy-05 ---- */

(()=>{
 const navs=[...document.querySelectorAll('.editor-nav,.renai-bottom-nav')];
 function activate(key){
  document.querySelectorAll('.editor-nav-btn,.renai-bottom-nav button').forEach(x=>x.classList.toggle('active',x.dataset.page===key));
  document.querySelectorAll('.editor-page').forEach(x=>x.classList.toggle('active',x.dataset.page===key));
  const pages=document.querySelector('.editor-pages');if(pages)pages.scrollTop=0;
 }
 navs.forEach(nav=>nav.addEventListener('click',e=>{const btn=e.target.closest('[data-page]');if(btn)activate(btn.dataset.page)}));
 const $=id=>document.getElementById(id), key='renai-v133-typography';
 const defaults={frontFontScale:100,backFontScale:100,ownerNameFontScale:100,frontFontBrightness:100,backFontBrightness:100};
 let state={...defaults};
 try{state={...state,...JSON.parse(localStorage.getItem(key)||'{}')}}catch(_){}
 const scopes={
  frontFontScale:{root:'#frontCard',exclude:'#frontCard .person'},
  backFontScale:{root:'#backCard'},
  ownerNameFontScale:{root:'#frontCard .person'},
  frontFontBrightness:{root:'#frontCard'},
  backFontBrightness:{root:'#backCard'}
 };
 function apply(id){
  const cfg=scopes[id], root=document.querySelector(cfg.root);if(!root)return;
  const scale=id.toLowerCase().includes('brightness')?null:Number(state[id]||100)/100;
  const bright=id.toLowerCase().includes('brightness')?Number(state[id]||100)/100:null;
  const selector='*';
  const els=[root,...root.querySelectorAll(selector)];
  els.forEach(el=>{
   if(cfg.exclude&&el.matches(cfg.exclude))return;
   if(scale!==null){
    if(!el.dataset.renaiV133BaseFont)el.dataset.renaiV133BaseFont=getComputedStyle(el).fontSize;
    const base=parseFloat(el.dataset.renaiV133BaseFont);
    if(Number.isFinite(base))el.style.setProperty('font-size',(base*scale)+'px','important');
   }else if(bright!==null){
    el.style.setProperty('filter',`brightness(${bright})`);
   }
  });
 }
 function render(){
  Object.keys(scopes).forEach(apply);
  Object.keys(defaults).forEach(id=>{
   const el=$(id),out=$(id+'Value');if(el)el.value=state[id];
   if(out)out.textContent=state[id]+'%';
  });
 }
 Object.keys(defaults).forEach(id=>{
  $(id)?.addEventListener('input',e=>{
   state[id]=Number(e.target.value);
   const out=$(id+'Value');if(out)out.textContent=state[id]+'%';
   apply(id);try{localStorage.setItem(key,JSON.stringify(state))}catch(_){}
  });
 });
 render();
})();


;
/* ---- legacy-06 ---- */

(()=>{
 const $=id=>document.getElementById(id);
 const select=$('layoutTarget');
 const grid=$('renaiObjectGrid');
 if(!select||!grid)return;
 const targetMap={
  'identity':'#frontCard .identity',
  'phone':'#frontCard #frontPhone',
  'birth-date':'#frontCard #frontBirthDate',
  'front-status':'#frontCard #frontStatus',
  'back-status':'#backCard #backStatus',
  'back-phone-personal':'#backCard .phone-personal',
  'back-phone-company':'#backCard .phone-company',
  'back-address':'#backCard .address-detail',
  'back-email':'#backCard .email-personal, #backCard .email-company',
  'back-validity':'#backCard .validity-detail',
  'portrait-wrap' :'#frontCard .portrait-wrap',
  'company':'#frontCard .company',
  'logo':'#frontCard .logo:not(.hidden), #frontCard .logo-fallback:not(.hidden)',
  'seal-wrap':'#frontCard .seal-wrap',
  'digital-globe':'#frontCard .digital-globe',
  'front-foot':'#frontCard .front-foot',
  'front-footer-left':'#frontCard #frontFooterText',
  'front-footer-right':'#frontCard #frontSeriesText',
  'front-name':'#frontCard #frontName',
  'front-nickname':'#frontCard #frontNickname',
  'front-role':'#frontCard #frontRole',
  'front-birthdate':'#frontCard #frontBirthDate',
  'front-status-text':'#frontCard #frontStatus',
  'front-phone-text':'#frontCard #frontPhone',
  'front-company-name':'#frontCard #frontCompanyName',
  'front-company-tagline':'#frontCard #frontCompanyTagline',
  'back-company-name-text':'#backCard #backCompanyName',
  'back-address-text':'#backCard #backAddress',
  'back-validity-text':'#backCard #backValidity',
  'back-return-text':'#backCard #backReturnNote',
  'back-legal-title-text':'#backCard #backLegalTitle',
  'back-qr-caption':'#backCard .qr-caption',
  'front-signature':'#frontCard .front-signature',
  'side-name':'#frontCard .side-name',
  'executive-stamp':'#frontCard .executive-stamp',
  'back-main':'#backCard .back-main',
  'back-head':'#backCard .back-head',
  'back-foot':'#backCard .back-foot',
  'back-emblem':'#backCard .emblem-slot',
  'back-code':'#backCard .card-code',
  'back-sample':'#backCard .back-sample-mark',
  'qr-box':'#backCard .qr-box'
 };
 const labels={
  identity:'Identitas · kelompok nama, jabatan, dan informasi utama',
  phone:'Telepon pribadi · nomor dapat diedit',
  'birth-date':'Tanggal lahir · teks dapat diedit',
  'front-status':'Status perusahaan · sisi depan',
  'back-status':'Status perusahaan · sisi belakang',
  'back-phone-personal':'Telepon pribadi · sisi belakang',
  'back-phone-company':'Telepon perusahaan · sisi belakang',
  'back-address':'Alamat perusahaan · sisi belakang',
  'back-email':'Email perusahaan dan pribadi · sisi belakang',
  'back-validity':'Masa berlaku · sisi belakang',
  'portrait-wrap':'Foto portrait',
  company:'Identitas perusahaan',
  logo:'Logo perusahaan',
  'seal-wrap':'Emblem kanan atas',
  'digital-globe':'Globe digital',
  'front-foot':'Footer kartu · gabungan kiri dan kanan',
  'front-footer-left':'Footer kiri · teks independen',
  'front-footer-right':'Footer kanan · nomor seri independen',
  'front-name':'Nama pemegang kartu',
  'front-nickname':'Nama panggilan',
  'front-role':'Jabatan',
  'front-birthdate':'Tanggal lahir · teks independen',
  'front-status-text':'Status perusahaan · teks depan',
  'front-phone-text':'Telepon pribadi · teks depan',
  'front-company-name':'Nama perusahaan · teks header',
  'front-company-tagline':'Tagline perusahaan',
  'back-company-name-text':'Nama perusahaan · header belakang',
  'back-address-text':'Alamat perusahaan · teks belakang',
  'back-validity-text':'Masa berlaku · teks belakang',
  'back-return-text':'Catatan pengembalian kartu',
  'back-legal-title-text':'Judul legal belakang',
  'back-qr-caption':'Keterangan QR belakang',
  'front-signature':'Tanda tangan · satu kelompok',
  'side-name':'Nama sisi · teks terpisah',
  'executive-stamp':'Stempel eksekutif',
  'back-main':'Isi belakang · satu kelompok',
  'back-head':'Header belakang · satu kelompok',
  'back-foot':'Footer belakang · satu kelompok',
  'back-emblem':'Emblem belakang',
  'back-code':'Kode kartu belakang',
  'back-sample':'Watermark belakang',
  'qr-box':'QR Code'
 };
 const storeKey='renai-v132-object-transform';
 let layout={};
 try{layout=JSON.parse(localStorage.getItem(storeKey)||'{}')||{}}catch(_){}
 let chosen=targetMap[select.value]?select.value:'identity';
 function nodes(key){try{return [...document.querySelectorAll(targetMap[key]||'')].filter(el=>!el.classList.contains('hidden'))}catch(_){return []}}window.renaiSelectedLayoutNodes=nodes;
 function clearMarks(){
  document.querySelectorAll('.renai-object-selected').forEach(el=>el.classList.remove('renai-object-selected'));
 }
 function paint(key){
  const v=layout[key]||{x:0,y:0,scale:100};
  nodes(key).forEach(el=>{
   el.style.translate=`${Number(v.x)||0}px ${Number(v.y)||0}px`;
   el.style.scale=String((Number(v.scale)||100)/100);
   el.style.transformOrigin='center center';
   if(!el.dataset.renaiBaseFontSize)el.dataset.renaiBaseFontSize=String(parseFloat(getComputedStyle(el).fontSize)||14);
   const fs=Number(v.fontScale)||100;
   el.style.fontSize=(Number(el.dataset.renaiBaseFontSize)*fs/100)+'px';
  });
 }
 function paintAll(){Object.keys(targetMap).forEach(paint)}
 function syncControls(){
  const v=layout[chosen]||{x:0,y:0,scale:100};
  [['layoutScale','scale'],['layoutX','x'],['layoutY','y'],['layoutFontScale','fontScale']].forEach(([id,k])=>{
   const el=$(id);if(!el)return;
   el.value=v[k]??(k==='scale'?100:0);
   const out=$(id+'Value');if(out)out.textContent=(k==='scale'||k==='fontScale')?el.value+'%':el.value+' px';
  });
  clearMarks();
  nodes(chosen).forEach(el=>el.classList.add('renai-object-selected'));
  grid.querySelectorAll('[data-object]').forEach(btn=>{
   const active=btn.dataset.object===chosen;
   btn.classList.toggle('active',active);
   btn.setAttribute('aria-pressed',String(active));
  });
  const editField=$('layoutObjectText');
  const editSources={'front-footer-left':'companyFooterInput','front-footer-right':'companySeriesInput','front-name':'nameInput','front-nickname':'nicknameInput','front-role':'roleInput','front-birthdate':'birthDateInput','front-status-text':'statusInput','front-phone-text':'personalPhone','front-company-name':'companyNameInput','front-company-tagline':'companyTaglineInput','back-company-name-text':'companyNameInput','back-address-text':'addressInput','back-validity-text':'startDate','back-return-text':'returnNoteInput','phone':'personalPhone','birth-date':'birthDateInput','front-status':'statusInput','back-status':'statusInput','back-phone-personal':'personalPhone','back-phone-company':'companyPhone','back-address':'addressInput','back-email':'personalEmail','back-validity':'startDate'};
  const editTargets={'phone':'frontPhone','birth-date':'frontBirthDate','front-status':'frontStatus','back-status':'backStatus','back-phone-personal':'backPersonalPhone','back-phone-company':'backCompanyPhone','back-address':'backAddress','back-email':'backPersonalEmail','back-validity':'backValidity'};
  const sourceId=editSources[chosen];
  if(editField){editField.disabled=!sourceId;editField.value=sourceId?($(sourceId)?.value||''):'';editField.placeholder=sourceId?'Ubah teks untuk objek terpilih':'Objek ini tidak memiliki teks langsung untuk diedit';}
  const oldPhone=$('layoutPhoneText');if(oldPhone){oldPhone.disabled=chosen!=='phone';oldPhone.value=chosen==='phone'?($('personalPhone')?.value||''):'';}
  const status=$('renaiSelectedStatus');
  if(status)status.textContent='Objek aktif: '+(labels[chosen]||chosen);
 }
 function save(){try{localStorage.setItem(storeKey,JSON.stringify(layout))}catch(_){}}
 window.renaiApplyObjectLayout=function(next){layout=next&&typeof next==='object'?JSON.parse(JSON.stringify(next)):{};save();paintAll();syncControls();};
 window.renaiReadObjectLayout=function(){return JSON.parse(JSON.stringify(layout||{}));};
 function setChosen(key){
  if(!targetMap[key])return;
  chosen=key;select.value=key;syncControls();
 }
 grid.addEventListener('click',e=>{
  const btn=e.target.closest('[data-object]');
  if(!btn)return;
  setChosen(btn.dataset.object);
 });
 select.addEventListener('change',()=>setChosen(select.value));
 [['layoutScale','scale'],['layoutX','x'],['layoutY','y'],['layoutFontScale','fontScale']].forEach(([id,k])=>{
  $(id)?.addEventListener('input',e=>{
   layout[chosen]=layout[chosen]||{x:0,y:0,scale:100};
   if(layout[chosen].locked){syncControls();return;}
   layout[chosen][k]=Number(e.target.value);
   const out=$(id+'Value');if(out)out.textContent=(k==='scale'||k==='fontScale')?e.target.value+'%':e.target.value+' px';
   paint(chosen);save();
  });
 });
 $('resetLayoutControls')?.addEventListener('click',()=>{
  layout[chosen]={x:0,y:0,scale:100,fontScale:100};paint(chosen);syncControls();save();
 });
 $('resetAllLayoutControls')?.addEventListener('click',async ()=>{
  if(!await renaiConfirm('Reset SEMUA tata letak pada kartu depan dan belakang? Semua posisi dan ukuran objek dikembalikan ke nilai awal. Data identitas, foto, logo, dan desain latar tidak dihapus.'))return;
  layout={};Object.keys(targetMap).forEach(key=>{layout[key]={x:0,y:0,scale:100,fontScale:100};});
  Object.keys(targetMap).forEach(paint);
  // Reset global typography and brightness as part of the full layout reset.
  ['frontFontScale','backFontScale','ownerNameFontScale','frontFontBrightness','backFontBrightness'].forEach(id=>{const el=$(id);if(el){el.value=100;el.dispatchEvent(new Event('input',{bubbles:true}));}});
  // Reset background brightness sliders to their original neutral setting too.
  ['frontBgBrightness','backBgBrightness'].forEach(id=>{const el=$(id);if(el){el.value=72;el.dispatchEvent(new Event('input',{bubbles:true}));}});
  syncControls();save();
 });
 // No freehand canvas drag: selection buttons + precise controls prevent accidental
 // selection of the identity group while the user is trying to resize a photo.
 paintAll();
 syncControls();
 $('layoutObjectText')?.addEventListener('input',e=>{
  const sourceIds={'front-footer-left':'companyFooterInput','front-footer-right':'companySeriesInput','front-name':'nameInput','front-nickname':'nicknameInput','front-role':'roleInput','front-birthdate':'birthDateInput','front-status-text':'statusInput','front-phone-text':'personalPhone','front-company-name':'companyNameInput','front-company-tagline':'companyTaglineInput','back-company-name-text':'companyNameInput','back-address-text':'addressInput','back-validity-text':'startDate','back-return-text':'returnNoteInput','phone':'personalPhone','birth-date':'birthDateInput','front-status':'statusInput','back-status':'statusInput','back-phone-personal':'personalPhone','back-phone-company':'companyPhone','back-address':'addressInput','back-email':'personalEmail','back-validity':'startDate'};
  const targetIds={'front-footer-left':['frontFooterText'],'front-footer-right':['frontSeriesText'],'front-name':['frontName'],'front-nickname':['frontNickname'],'front-role':['frontRole'],'front-birthdate':['frontBirthDate'],'front-status-text':['frontStatus'],'front-phone-text':['frontPhone'],'front-company-name':['frontCompanyName'],'front-company-tagline':['frontCompanyTagline'],'back-company-name-text':['backCompanyName'],'back-address-text':['backAddress'],'back-validity-text':['backValidity'],'back-return-text':['backReturnNote'],'phone':['frontPhone'],'birth-date':['frontBirthDate'],'front-status':['frontStatus','backStatus'],'back-status':['backStatus','frontStatus'],'back-phone-personal':['backPersonalPhone'],'back-phone-company':['backCompanyPhone'],'back-address':['backAddress'],'back-email':['backPersonalEmail'],'back-validity':['backValidity']};
  const source=$(sourceIds[chosen]||'');if(!source)return;
  source.value=e.target.value;source.dispatchEvent(new Event('input',{bubbles:true}));source.dispatchEvent(new Event('change',{bubbles:true}));
  (targetIds[chosen]||[]).forEach(id=>{const target=$(id);if(target)target.textContent=e.target.value;});
  if(chosen==='front-status'){const back=$('backStatus');if(back)back.textContent=e.target.value;}
  if(chosen==='back-status'){const front=$('frontStatus');if(front)front.textContent=e.target.value;}
  const oldPhone=$('layoutPhoneText');if(oldPhone&&chosen==='phone')oldPhone.value=e.target.value;
  save();
 });
 $('layoutPhoneText')?.addEventListener('input',e=>{if(chosen==='phone'){$('layoutObjectText').value=e.target.value;$('layoutObjectText').dispatchEvent(new Event('input',{bubbles:true}));}});
 // PNG export uses html2canvas at exact CR80 pixel dimensions (300 dpi).
 async function exportCard(which){
  const btn=$(which==='front'?'pngFrontBtn':'pngBackBtn');const card=$(which==='front'?'frontCard':'backCard');if(!card)return;
  const old=btn?.textContent;if(btn){btn.disabled=true;btn.textContent='MENYIAPKAN PNG…'}
  try{
   if(!window.html2canvas)throw new Error('Library ekspor gambar belum termuat. Pastikan internet aktif, lalu muat ulang halaman.');
   if(document.fonts?.ready)await document.fonts.ready;
   const imgs=[...card.querySelectorAll('img')];await Promise.all(imgs.map(im=>im.decode?im.decode().catch(()=>{}):Promise.resolve()));
   const r=card.getBoundingClientRect();const vertical=card.classList.contains('card-vertical');const outW=vertical?638:1011;const outH=vertical?1011:638;const scale=outW/r.width;
   // Render a detached working copy so exporting the reverse never flashes or changes the editor preview.
   const copy=card.cloneNode(true);copy.classList.remove('hidden');copy.querySelectorAll('.renai-drag-selected').forEach(el=>el.classList.remove('renai-drag-selected'));
   copy.style.cssText += `;display:block;position:fixed;left:-12000px;top:0;width:${r.width}px;height:${r.height}px;max-width:none;min-width:0;box-shadow:none;visibility:visible;`;
   document.body.appendChild(copy);
   let canvas;
   try{canvas=await html2canvas(copy,{backgroundColor:null,scale,logging:false,useCORS:true,allowTaint:false,windowWidth:Math.max(document.documentElement.clientWidth,450)});}finally{copy.remove();}
   const final=document.createElement('canvas');final.width=outW;final.height=outH;const ctx=final.getContext('2d');ctx.drawImage(canvas,0,0,final.width,final.height);
   const blob=await new Promise(resolve=>final.toBlob(resolve,'image/png'));
   if(!blob)throw new Error('Gagal membuat PNG. Coba ulangi.');
   const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`RENAI-Identity-${which.toUpperCase()}-${vertical?'VERTICAL':'CR80'}-300dpi.png`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }catch(err){console.error(err);alert(err.message||'Ekspor PNG gagal. Silakan coba lagi.')}finally{if(btn){btn.disabled=false;btn.textContent=old||'UNDUH GAMBAR PNG'}}
 }
 $('pngFrontBtn')?.addEventListener('click',()=>exportCard('front'));$('pngBackBtn')?.addEventListener('click',()=>exportCard('back'));
 // When switching sides, keep the editing viewport fixed and update side tabs normally.
})();
