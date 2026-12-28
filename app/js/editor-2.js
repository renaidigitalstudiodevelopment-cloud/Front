/* ---- upgrade-v14 ---- */
/* Renai Studio Identity V14.4 — editor cleanup, persistent signature upload, PNG and PDF export (V154 shell) */
(()=>{
 'use strict';
 const $=id=>document.getElementById(id);
 let front=$('frontCard'), back=$('backCard');
 if(!front||!back||document.documentElement.dataset.renaiV14Installed==='1') return;
 document.documentElement.dataset.renaiV14Installed='1';
 const STORE='renai-gvtl-identity-studio-v14';
 const STYLE_ID='renai-v14-style';
 const style=document.createElement('style');style.id=STYLE_ID;style.textContent=`
 #renaiAppearanceStudio{display:none!important} .v14-module{display:block!important;position:relative!important;visibility:visible!important;opacity:1!important;z-index:1!important;width:100%;margin:20px 0 28px;padding:16px;border:1px solid #9f8658;border-radius:16px;background:linear-gradient(145deg,#17191c,#0d1015);color:#f2eadb;box-shadow:0 12px 35px #0005;font:inherit}.v14-module *{box-sizing:border-box}.v14-module h2{font-size:18px;margin:0 0 5px;color:#e8c98e}.v14-module p{font-size:12px;color:#b9b4aa;margin:0 0 14px;line-height:1.5}
 .v14-toolbar{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0}.v14-toolbar button,.v14-btn{border:1px solid #6e5a39;border-radius:10px;padding:9px 12px;background:#24272c;color:#f7e9cb;font-weight:700;font-size:12px;min-height:38px}.v14-toolbar button.primary,.v14-btn.primary{background:#c7a66d;color:#171717;border-color:#e4c98f}.v14-toolbar button:disabled{opacity:.4}
 .v14-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.v14-field{min-width:0;display:flex;flex-direction:column;gap:5px}.v14-field label{font-size:11px;color:#d8c9ad}.v14-field input,.v14-field select,.v14-field textarea{width:100%;min-width:0;border:1px solid #48433a;border-radius:8px;padding:9px;background:#101318;color:#f7f3ec;font:inherit;font-size:13px}.v14-field input[type=range]{padding:0;accent-color:#22c8ee;min-height:42px;height:42px;cursor:ew-resize;touch-action:pan-y;width:100%;margin:2px 0}.v14-field input[type=range]::-webkit-slider-thumb{width:24px;height:24px}.v14-field input[type=range]::-moz-range-thumb{width:24px;height:24px}.v14-range-value{font-size:12px;color:#7fe7f6;text-align:right;font-weight:700;font-variant-numeric:tabular-nums}.v14-field input[type=color]{height:38px;padding:3px}.v14-field textarea{min-height:95px;resize:vertical}.v14-section{border-top:1px solid #38342d;padding-top:13px;margin-top:13px}.v14-section h3{font-size:13px;margin:0 0 10px;color:#e4c78f}.v14-status{font-size:11px;color:#a9d8b3;min-height:16px;margin-top:7px}.v14-pill{display:inline-block;padding:4px 8px;border-radius:20px;background:#353027;color:#e9d4a9;font-size:10px}
 .v14-selected{outline:2px solid #f3c76f!important;outline-offset:2px!important;cursor:move!important}.v14-locked{outline:1px dashed #8b8b8b!important;cursor:not-allowed!important}.v14-hidden-selection{outline:none!important}
 #frontCard .front-foot{display:flex!important;justify-content:space-between!important;align-items:flex-end!important;width:100%!important;gap:8px!important}#frontCard #frontFooterText{flex:1 1 50%;text-align:left!important;min-width:30px;min-height:14px;display:inline-block}#frontCard #frontSeriesText{flex:1 1 50%;text-align:right!important;min-width:30px;min-height:14px;display:inline-block}
 .v14-brand{display:flex;align-items:center;gap:11px;margin-bottom:12px;padding:10px 12px;border:1px solid #8e7449;border-radius:13px;background:linear-gradient(120deg,#24211b,#11151a)}.v14-brand-mark{display:grid;place-items:center;width:42px;height:42px;border-radius:12px;background:#c7a66d;color:#171717;font-weight:900;font-size:23px}.v14-brand h2{margin:0!important;font-size:16px!important;letter-spacing:.08em}.v14-brand p{margin:3px 0 0!important;font-size:9px!important;letter-spacing:.16em;color:#d8c39d!important}.v14-module .v14-bottom-hint{margin-top:12px}
 .v14-module .v14-span2{grid-column:1/-1}.v14-small{font-size:10px;color:#a9a49b}.v14-check{display:flex;align-items:center;gap:8px;font-size:12px;color:#ddd}.v14-check input{width:auto}
 .v14-module .v14-list{display:flex;flex-wrap:wrap;gap:6px}.v14-list button{font-size:11px;border:1px solid #514735;border-radius:8px;padding:7px;background:#202329;color:#eee}
 .v14-module .v14-list button.active{border-color:#e7c17b;background:#413522}
 .v14-module .v14-note{font-size:11px;color:#bdb6a8;line-height:1.55}.v14-module .v14-toolbar button{min-height:44px}.v14-module .v14-section{scroll-margin-top:12px}.editor-page.active{padding-bottom:calc(110px + env(safe-area-inset-bottom))!important}.editor-pages{padding-bottom:calc(100px + env(safe-area-inset-bottom))!important}.v14-module .v14-bottom-hint{margin:8px 0 0;padding:9px 10px;border-radius:9px;background:#25231f;color:#e5d2ad;font-size:11px;line-height:1.45}.v14-module .v14-field input:disabled,.v14-module .v14-field select:disabled,.v14-module .v14-field textarea:disabled{opacity:.55}
 .editor-page.active>.v14-module{display:block!important;visibility:visible!important;max-height:none!important;overflow:visible!important;clear:both!important}
 .v14-module [id^=v14]{scroll-margin-bottom:18px}
 @media(max-width:899px){.renai-bottom-nav{grid-template-columns:repeat(7,minmax(0,1fr))!important}.renai-bottom-nav button{font-size:8px!important}.renai-bottom-nav button .nav-icon{font-size:17px!important}}
 @media(max-width:520px){.v14-module{padding:12px;margin:12px -2px}.v14-grid{grid-template-columns:1fr}.v14-toolbar button{flex:1 1 calc(50% - 8px);padding:10px 7px;font-size:11px;min-height:44px}.v14-field label{font-size:12px}.v14-field input[type=range]{height:46px;min-height:46px}.v14-field input[type=range]::-webkit-slider-thumb{width:27px;height:27px}.v14-module .v14-field{gap:7px}}
 @media print{.v14-module{display:none!important}.v14-print-sheet{display:grid!important;grid-template-columns:repeat(var(--v14-cols,2),1fr);grid-auto-rows:var(--v14-card-height,53.98mm);gap:var(--v14-gap,3mm);padding:var(--v14-margin,5mm);width:210mm;min-height:297mm;break-after:page;page-break-after:always;align-content:start}.v14-print-cell{width:min(85.6mm,100%);height:var(--v14-card-height,53.98mm);overflow:hidden;break-inside:avoid}.v14-print-cell .card{width:100%!important;height:100%!important;max-width:none!important;aspect-ratio:auto!important;border-radius:0!important;box-shadow:none!important;print-color-adjust:exact;-webkit-print-color-adjust:exact}.v14-print-sheet:last-child{break-after:auto;page-break-after:auto}}
 `;document.head.appendChild(style);
 const panel=document.createElement('section');panel.id='renaiV14Template';panel.className='v14-template';panel.innerHTML=`
 <h2>Renai Studio Identity · IDENTITY STUDIO</h2><p>Editor kartu · atur dengan slider · simpan desain</p>
 <div class="v14-toolbar" aria-label="Kontrol editor"><button class="primary" id="v14Save">SAVE DESAIN</button><button id="v14Undo">UNDO</button><button id="v14Redo">REDO</button><button id="v14Duplicate">DUPLIKASI</button><button id="v14Copy">SALIN</button><button id="v14Paste">TEMPEL</button><button id="v14Deselect">DESELECT</button></div>
 <div class="v14-status" id="v14Status">Siap. Klik tulisan atau elemen langsung pada kartu untuk mengeditnya.</div>
 <div class="v14-section"><h3>OBJEK TERPILIH · PENGATURAN INDIVIDUAL</h3><p class="v14-note">Ketuk tulisan, nomor telepon, tanggal lahir, status, nomor seri, foto, logo, atau elemen lain langsung pada kartu untuk memilih dan mengeditnya satu per satu.</p><div class="v14-grid">
 <div class="v14-field v14-span2"><label>Nama elemen</label><input id="v14ObjectName" readonly value="Belum ada objek dipilih"></div><div class="v14-field v14-span2"><label>Isi teks elemen (untuk objek teks)</label><textarea id="v14Text" rows="2" placeholder="Pilih satu tulisan pada kartu untuk mengedit isinya"></textarea></div>
 <div class="v14-field"><label>Ukuran font (px)</label><input id="v14FontSize" type="range" min="1" max="300" step="1"></div>
 <div class="v14-field"><label>Font weight</label><select id="v14FontWeight"><option value="300">Light 300</option><option value="400">Regular 400</option><option value="500">Medium 500</option><option value="600">Semi-bold 600</option><option value="700">Bold 700</option><option value="800">Extra-bold 800</option><option value="900">Black 900</option></select></div>
 <div class="v14-field"><label>Warna teks / elemen</label><input id="v14Color" type="color" value="#f5f0e8"></div>
 <div class="v14-field"><label>Letter spacing (px)</label><input id="v14Letter" type="range" min="-10" max="30" step="0.1"></div>
 <div class="v14-field"><label>Line height</label><input id="v14Line" type="range" min="0.5" max="4" step="0.05"></div>
 <div class="v14-field"><label>Opacity (%)</label><input id="v14Opacity" type="range" min="0" max="100" value="100"></div>
 <div class="v14-field"><label>Kecerahan</label><input id="v14Brightness" type="range" min="0" max="200" value="100"></div><div class="v14-field"><label>Ketajaman / Kontras</label><input id="v14Sharpness" type="range" min="0" max="200" value="100"></div>
 <div class="v14-field"><label>Shadow</label><select id="v14Shadow"><option value="none">None</option><option value="0 2px 5px #0008">Soft</option><option value="0 4px 12px #000b">Strong</option><option value="0 0 10px currentColor">Glow</option></select></div>
 <div class="v14-field"><label>Skala objek</label><span class="v14-small">Atur Lebar dan Tinggi di bawah. Ukuran teks tetap.</span></div><div class="v14-field"><label>Lebar (px)</label><input id="v14Width" type="range" min="0" max="2000" step="1"></div><div class="v14-field"><label>Tinggi (px)</label><input id="v14Height" type="range" min="0" max="2000" step="1"></div><div class="v14-field"><label>Background objek</label><input id="v14Bg" type="color" value="#000000"></div><div class="v14-field"><label>Radius sudut (px)</label><input id="v14Radius" type="range" min="0" max="200" step="1"></div>
 <div class="v14-field"><label>Geser X (px)</label><input id="v14X" type="range" min="-1200" max="1200"></div>
 <div class="v14-field"><label>Geser Y (px)</label><input id="v14Y" type="range" min="-1200" max="1200"></div>
 <div class="v14-field"><label>Rotasi objek (derajat)</label><input id="v14Rotation" type="range" min="-180" max="180" step="1" value="0"></div>
 <div class="v14-field"><label>Saturasi warna (%)</label><input id="v14Saturation" type="range" min="0" max="200" step="1" value="100"></div>
 <div class="v14-field v14-span2"><label>Font family</label><select id="v14Font"><option value="inherit">Inherit / bawaan</option><option value="Arial, sans-serif">Arial</option><option value="Georgia, serif">Georgia</option><option value="'Times New Roman', serif">Times New Roman</option><option value="Verdana, sans-serif">Verdana</option><option value="'Trebuchet MS', sans-serif">Trebuchet MS</option><option value="'Courier New', monospace">Courier New</option></select></div>
 <div class="v14-field"><label>Gaya font</label><select id="v14FontStyle"><option value="normal">Normal</option><option value="italic">Italic</option></select></div><div class="v14-field"><label>Perataan teks</label><select id="v14TextAlign"><option value="left">Kiri</option><option value="center">Tengah</option><option value="right">Kanan</option><option value="justify">Rata kiri-kanan</option></select></div><div class="v14-field"><label>Decorasi teks</label><select id="v14TextDecoration"><option value="none">Normal</option><option value="underline">Garis bawah</option><option value="line-through">Coret</option></select></div><div class="v14-field"><label>Ketebalan border (px)</label><input id="v14BorderWidth" type="range" min="0" max="20" value="0"></div><div class="v14-field"><label>Warna border</label><input id="v14BorderColor" type="color" value="#c4a879"></div><div class="v14-field"><label>Padding (px)</label><input id="v14Padding" type="range" min="0" max="100" value="0"></div><div class="v14-field"><label>Object fit (foto)</label><select id="v14ObjectFit"><option value="cover">Cover</option><option value="contain">Contain</option><option value="fill">Fill</option></select></div>
 <div class="v14-field v14-span2"><label class="v14-check"><input id="v14ObjectLock" type="checkbox"> Kunci posisi objek (tidak bisa diseret)</label></div>
 <div class="v14-toolbar v14-span2"><button id="v14ResetObject">RESET STYLE</button><button id="v14DuplicateInline">DUPLIKASI</button><button id="v14BringForward">MAJUKAN LAYER</button><button id="v14SendBackward">MUNDURKAN LAYER</button><button id="v14Delete">HAPUS OBJEK</button></div><div class="v14-section v14-span2"><h3>OBJEK DEKORATIF</h3><div class="v14-grid"><div class="v14-field"><label>Jenis dekorasi</label><select id="v14DecorationType"><option value="line">Garis</option><option value="circle">Lingkaran</option><option value="box">Kotak</option><option value="star">Bintang</option></select></div><div class="v14-field"><label>Warna dekorasi</label><input id="v14DecorationColor" type="color" value="#c4a879"></div><div class="v14-toolbar v14-span2"><button id="v14AddDecoration">TAMBAH DEKORASI KE KARTU AKTIF</button></div></div></div>
 </div></div>
 <div class="v14-section"><h3>STATUS PROYEK &amp; RIWAYAT</h3><div class="v14-grid"><div class="v14-field"><span class="v14-pill" id="v14SaveState">Belum disimpan</span></div><div class="v14-field"><span class="v14-pill" id="v14HistoryState">Riwayat 1 langkah</span></div></div><p class="v14-note">Save menyimpan kondisi kartu dan data pengaturan ke perangkat. Undo/Redo berada di halaman Cetak dan memulihkan tampilan kartu serta nilai formulir.</p></div>
 `;
 // Place the complete object editor in Tampilan; keep Cetak intentionally minimal.
 // Remove the obsolete explanatory paragraph immediately below the legacy layout reset.
 const legacyLayoutReset=$('resetLayoutControls');
 if(legacyLayoutReset){const next=legacyLayoutReset.closest('.actions')?.nextElementSibling;if(next?.classList.contains('hint'))next.remove();}
 // The globe upload/reset controls are obsolete; keep the rendered globe and card artwork intact.
 ['globeUpload','resetDesign'].forEach(id=>$(id)?.closest('label.upload')?.remove());
 const appearancePage=document.querySelector('.editor-page[data-page="appearance"]');
 const printPage=document.querySelector('.editor-page[data-page="export"]');
 const sections=[...panel.querySelectorAll(':scope > .v14-section')];
 const appearanceModule=document.createElement('section');appearanceModule.className='v14-module';appearanceModule.id='renaiAppearanceStudio';
 appearanceModule.innerHTML='<p>Ketuk elemen pada pratinjau untuk memilihnya. Semua elemen dapat digeser ke seluruh bidang kartu dan diatur secara individual.</p><div id="v14SaveStateMount"></div>';
 // Tombol utama dipindahkan dari panel templat (yang tidak dipasang ke halaman).
 const mainTools=panel.querySelector(':scope > .v14-toolbar');
 if(mainTools){['v14Deselect'].forEach(id=>mainTools.querySelector('#'+id)?.remove());appearanceModule.appendChild(mainTools);}
 if(sections[0])appearanceModule.appendChild(sections[0]);
 if(sections[1]){const savedState=sections[1].querySelector('#v14SaveState');if(savedState){const field=savedState.closest('.v14-field');if(field)field.remove();appearanceModule.querySelector('#v14SaveStateMount').appendChild(savedState)}}
 const resetLayout=document.createElement('button');resetLayout.id='v14ResetLayout';resetLayout.type='button';resetLayout.className='v14-btn';resetLayout.textContent='RESET SELURUH TATA LETAK';
 const bottomActions=document.createElement('div');bottomActions.className='v14-toolbar';bottomActions.innerHTML='<button id="v14LockDesign">KUNCI DESAIN</button><button id="v14Deselect">BATALKAN PILIHAN</button>';bottomActions.appendChild(resetLayout);appearanceModule.appendChild(bottomActions);// Keep the reset action as the final item; no redundant text or status panel below it.
 const printModule=document.createElement('section');printModule.className='v14-module';printModule.id='renaiPrintStudio';
 printModule.innerHTML='<p>Unduh kartu sebagai PNG/JPG resolusi tinggi atau cetak menjadi PDF.</p><div class="v14-grid"><div class="v14-field v14-span2"><label for="v14Resolution">Resolusi gambar</label><select id="v14Resolution"><option value="1920">Standar tinggi · 1920 px sisi panjang</option><option value="4044">Resolusi tinggi · 4044 px sisi panjang</option></select></div><div class="v14-toolbar v14-span2"><button class="primary" id="v14ExportFront">UNDUH PNG DEPAN</button><button id="v14ExportBack">UNDUH PNG BELAKANG</button><button id="v14ExportFrontJpg">UNDUH JPG DEPAN</button><button id="v14ExportBackJpg">UNDUH JPG BELAKANG</button></div></div><div class="v14-status" id="v14Status">Pilih resolusi dan sisi kartu yang ingin diunduh.</div><p class="v14-note">PNG mempertahankan transparansi. JPG menggunakan latar putih karena format JPG tidak mendukung alpha channel.</p>';
 // Reuse the original, fully wired PDF controls instead of replacing their click handler.
 const legacyPaperSelect=printPage?.querySelector('#printPaperMode');
 const legacyPdfButton=printPage?.querySelector('#printBtn');
 if(legacyPaperSelect){const field=document.createElement('div');field.className='v14-field v14-span2';const label=document.createElement('label');label.htmlFor='printPaperMode';label.textContent='Ukuran halaman PDF';field.append(label,legacyPaperSelect);printModule.appendChild(field);}
 if(legacyPaperSelect){
  const orientationField=document.createElement('div');orientationField.className='v14-field v14-span2';
  orientationField.innerHTML='<label for="printPaperOrientation">Orientasi kertas A4</label><select id="printPaperOrientation"><option value="auto">Otomatis mengikuti kartu</option><option value="landscape">Landscape</option><option value="portrait">Portrait</option></select>';
  printModule.appendChild(orientationField);
 }
 if(legacyPdfButton){legacyPdfButton.textContent='CETAK / SIMPAN PDF';legacyPdfButton.className='v14-btn primary';printModule.appendChild(legacyPdfButton);}
 if(appearancePage){const brand=document.createElement('section');brand.className='v14-module';brand.innerHTML='<div class="v14-brand"><div class="v14-brand-mark">R</div><div><h2>Renai Studio Identity</h2><p>IDENTITY STUDIO · TAMPILAN KARTU</p></div></div>';const intro=appearancePage.querySelector('.page-intro');if(intro)intro.insertAdjacentElement('afterend',brand);else appearancePage.prepend(brand);appearancePage.appendChild(appearanceModule);appearanceModule.dataset.v14Location='bottom-of-appearance';}
 if(printPage){[...printPage.children].filter(n=>!n.classList.contains('page-intro')).forEach(n=>n.remove());const brand=document.createElement('section');brand.className='v14-module';brand.innerHTML='<div class="v14-brand"><div class="v14-brand-mark">R</div><div><h2>Renai Studio Identity</h2><p>IDENTITY STUDIO · CETAK & EKSPOR</p></div></div>';const intro=printPage.querySelector('.page-intro');if(intro)intro.insertAdjacentElement('afterend',brand);else printPage.prepend(brand);printPage.appendChild(printModule);printModule.dataset.v14Location='bottom-of-print';}
 panel.remove();
 const status=(msg,good=true)=>{['v14Status','v14AppearanceStatus'].forEach(id=>{const n=$(id);if(n){n.textContent=msg;n.style.color=good?'#a9d8b3':'#ffb5a9'}})};
 let selected=null,locked=false,designLocked=false,history=[],hIndex=-1,suspend=false,drag=null,dirty=false,copyBuffer=null;
 const cards=()=>[front,back];
 const inputFields=[...document.querySelectorAll('.editor-page input,.editor-page textarea,.editor-page select')].filter(x=>x.id&&!x.closest('.v14-module'));
 function capture(){return JSON.stringify({front:front.outerHTML,back:back.outerHTML,fields:inputFields.map(x=>[x.id,x.type==='checkbox'?x.checked:x.value]),layout:localStorage.getItem('renai-v132-object-transform')||''});}
 function updateHistoryLabel(){ const u=$('v14Undo'),r=$('v14Redo');if(u)u.disabled=hIndex<=0;if(r)r.disabled=hIndex>=history.length-1; }
 function pushHistory(){if(suspend)return;const snap=capture();if(history[hIndex]===snap)return;history=history.slice(0,hIndex+1);history.push(snap);if(history.length>60)history.shift();hIndex=history.length-1;dirty=true;$('v14SaveState').textContent='Perubahan belum disimpan';updateHistoryLabel();}
 let historyTimer;function queueHistory(){if(suspend)return;clearTimeout(historyTimer);historyTimer=setTimeout(pushHistory,220)}
 function restore(snap){suspend=true;try{const d=JSON.parse(snap);for(const [id,val] of d.fields||[]){const el=$(id);if(el){if(el.type==='checkbox')el.checked=val;else el.value=val;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}}const parse=(html)=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild};const nf=parse(d.front),nb=parse(d.back);front.replaceWith(nf);back.replaceWith(nb);front=nf;back=nb;bindCardEvents();if(d.layout)localStorage.setItem('renai-v132-object-transform',d.layout);selected=null;clearSelection();syncPanel();}catch(e){console.error(e);status('Tidak dapat memulihkan riwayat ini.',false)}finally{suspend=false}}
 function moveHistory(dir){const next=hIndex+dir;if(next<0||next>=history.length)return;hIndex=next;restore(history[hIndex]);dirty=true;$('v14SaveState').textContent='Perubahan belum disimpan';updateHistoryLabel();status(dir<0?'Undo berhasil. Desain dikembalikan ke kondisi sebelumnya.':'Redo berhasil. Desain dipulihkan.');}
 function save(){try{clearTimeout(historyTimer);pushHistory();localStorage.setItem(STORE,capture());localStorage.setItem(STORE+'-timestamp',new Date().toISOString());dirty=false;$('v14SaveState').textContent='Tersimpan di perangkat';status('Desain berhasil disimpan di perangkat ini.');}catch(e){status('Penyimpanan gagal: ruang penyimpanan mungkin penuh.',false)}}
 function clearSelection(){document.querySelectorAll('.v14-selected').forEach(x=>x.classList.remove('v14-selected'));}
 function getCurrent(){return selected&&selected.isConnected?selected:null;}
 const controls={fontSize:'fontSize',fontWeight:'fontWeight',color:'color',letter:'letterSpacing',line:'lineHeight',opacity:'opacity',brightness:'brightness',sharpness:'contrast',shadow:'textShadow',font:'fontFamily'};
 function installRangeReadouts(){
  appearanceModule.querySelectorAll('input[type="range"]').forEach(input=>{
   if(input.nextElementSibling?.classList.contains('v14-range-value')) return;
   const out=document.createElement('output');out.className='v14-range-value';out.textContent=input.value;input.insertAdjacentElement('afterend',out);
   input.addEventListener('input',()=>{out.textContent=input.value;});
  });
 }
 installRangeReadouts();
 function syncPanel(){const el=getCurrent();$('v14ObjectName').value=el?(el.dataset.v14Name||el.id||el.className?.toString().split(' ')[0]||el.tagName.toLowerCase()):'Belum ada objek dipilih';if(!el){$('v14Text').value='';return;}const hasChild=el.children.length>0||['IMG','SVG','INPUT'].includes(el.tagName);$('v14Text').value=hasChild?'':(el.textContent||'').trim();$('v14Text').disabled=hasChild;$('v14Text').placeholder=hasChild?'Pilih elemen teks yang lebih spesifik':'Edit isi tulisan ini';
 const cs=getComputedStyle(el);$('v14FontSize').value=parseFloat(cs.fontSize)||16;$('v14FontWeight').value=['300','400','500','600','700','800','900'].includes(cs.fontWeight)?cs.fontWeight:'400';$('v14Color').value=toHex(cs.color);$('v14Letter').value=parseFloat(cs.letterSpacing)||0;$('v14Line').value=parseFloat(cs.lineHeight)/Math.max(1,parseFloat(cs.fontSize))||1.2;$('v14Opacity').value=Math.round(parseFloat(cs.opacity)*100);const f=(cs.filter.match(/brightness\(([^)]+)\)/)||[])[1];$('v14Brightness').value=f?Math.round(parseFloat(f)*100):100;const cf=(cs.filter.match(/contrast\(([^)]+)\)/)||[])[1];$('v14Sharpness').value=cf?Math.round(parseFloat(cf)*100):100;const sat=(cs.filter.match(/saturate\(([^)]+)\)/)||[])[1];$('v14Saturation').value=sat?Math.round(parseFloat(sat)*100):100;$('v14Shadow').value=['none','0 2px 5px #0008','0 4px 12px #000b','0 0 10px currentColor'].includes(cs.textShadow)?cs.textShadow:'none';$('v14Font').value=cs.fontFamily.includes('Arial')?'Arial, sans-serif':cs.fontFamily.includes('Georgia')?'Georgia, serif':cs.fontFamily.includes('Times New Roman')?"'Times New Roman', serif":cs.fontFamily.includes('Verdana')?'Verdana, sans-serif':cs.fontFamily.includes('Trebuchet')?"'Trebuchet MS', sans-serif":cs.fontFamily.includes('Courier')?"'Courier New', monospace":'inherit';const ds=el.dataset.v14||'{}';let v={};try{v=JSON.parse(ds)}catch(_){}$('v14X').value=v.x||0;$('v14Y').value=v.y||0;$('v14Rotation').value=v.rotation||parseFloat(cs.rotate)||0;$('v14Width').value=parseFloat(cs.width)||0;$('v14Height').value=parseFloat(cs.height)||0;$('v14Bg').value=toHex(cs.backgroundColor);$('v14Radius').value=parseFloat(cs.borderRadius)||0;$('v14FontStyle').value=cs.fontStyle||'normal';$('v14TextAlign').value=cs.textAlign||'left';$('v14TextDecoration').value=(cs.textDecorationLine||'none').split(' ')[0];$('v14BorderWidth').value=parseFloat(cs.borderTopWidth)||0;$('v14BorderColor').value=toHex(cs.borderTopColor);$('v14Padding').value=parseFloat(cs.padding)||0;$('v14ObjectFit').value=cs.objectFit||'cover';$('v14ObjectLock').checked=el.dataset.v14Locked==='1';locked=$('v14ObjectLock').checked;appearanceModule.querySelectorAll('input[type="range"]').forEach(input=>{const out=input.nextElementSibling;if(out?.classList.contains('v14-range-value'))out.textContent=input.value;});}
 function toHex(color){const m=color.match(/\d+/g);if(!m||m.length<3)return '#ffffff';return '#'+m.slice(0,3).map(x=>Number(x).toString(16).padStart(2,'0')).join('')}
 function applyStyle(id,prop,convert=v=>v){const el=getCurrent();if(!el||designLocked)return;const value=convert($(id).value);el.style[prop]=value;if(prop==='borderWidth')el.style.borderStyle=Number.parseFloat(value)>0?'solid':'none';queueHistory();}
 const styleBindings={v14Width:['width',v=>Number(v)>0?Number(v)+'px':'auto'],v14Height:['height',v=>Number(v)>0?Number(v)+'px':'auto'],v14Bg:['backgroundColor',v=>v],v14Radius:['borderRadius',v=>Math.max(0,Number(v))+'px'],v14FontSize:['fontSize',v=>Math.max(1,Number(v))+'px'],v14FontWeight:['fontWeight',v=>v],v14Color:['color',v=>v],v14Letter:['letterSpacing',v=>Number(v)+'px'],v14Line:['lineHeight',v=>v],v14Opacity:['opacity',v=>Number(v)/100],v14Shadow:['textShadow',v=>v],v14Font:['fontFamily',v=>v],v14Brightness:['filter',v=>`brightness(${Number(v)/100}) contrast(${Number($('v14Sharpness').value||100)/100}) saturate(${Number($('v14Saturation').value||100)/100})`],v14Sharpness:['filter',v=>`brightness(${Number($('v14Brightness').value||100)/100}) contrast(${Number(v)/100}) saturate(${Number($('v14Saturation').value||100)/100})`],v14Saturation:['filter',v=>`brightness(${Number($('v14Brightness').value||100)/100}) contrast(${Number($('v14Sharpness').value||100)/100}) saturate(${Number(v)/100})`],v14FontStyle:['fontStyle',v=>v],v14TextAlign:['textAlign',v=>v],v14TextDecoration:['textDecoration',v=>v],v14BorderWidth:['borderWidth',v=>Math.max(0,Number(v))+'px'],v14BorderColor:['borderColor',v=>v],v14Padding:['padding',v=>Math.max(0,Number(v))+'px'],v14ObjectFit:['objectFit',v=>v]};
 Object.entries(styleBindings).forEach(([id,[prop,fn]])=>$(id).addEventListener('input',()=>applyStyle(id,prop,fn)));$('v14Text').addEventListener('input',()=>{const el=getCurrent();if(designLocked||!el||$('v14Text').disabled)return;el.textContent=$('v14Text').value;queueHistory()});
 function applyTransform(){const el=getCurrent();if(!el||designLocked)return;const v={x:Number($('v14X').value)||0,y:Number($('v14Y').value)||0,rotation:Number($('v14Rotation').value)||0};el.dataset.v14=JSON.stringify(v);el.style.translate=`${v.x}px ${v.y}px`;el.style.scale='';el.style.rotate=`${v.rotation}deg`;queueHistory();}
 ['v14X','v14Y','v14Rotation'].forEach(id=>$(id).addEventListener('input',applyTransform));
 $('v14ObjectLock').addEventListener('change',()=>{const el=getCurrent();if(designLocked||!el)return;el.dataset.v14Locked=$('v14ObjectLock').checked?'1':'0';locked=$('v14ObjectLock').checked;queueHistory()});
 function selectable(el){return !!(el&&cards().some(c=>c.contains(el))&&!['SECTION','SCRIPT','STYLE'].includes(el.tagName)&&!el.classList.contains('card')&&!el.closest('.v14-ignore')&&!el.classList.contains('v14-hidden-selection'))}
 function select(el){if(!selectable(el))return;clearSelection();selected=el;el.classList.add('v14-selected');syncPanel();status('Objek dipilih. Ubah properti di panel, atau seret langsung pada kartu.');}
 let dragFrame=0,dragPending=null;
 function paintDrag(){
  dragFrame=0;
  if(!drag||!dragPending||designLocked||drag.el.dataset.v14Locked==='1')return;
  const {clientX,clientY}=dragPending,dx=(clientX-drag.start.x)*drag.start.scaleX,dy=(clientY-drag.start.y)*drag.start.scaleY;
  if(Math.abs(dx)+Math.abs(dy)>2)drag.moved=true;
  const rawX=drag.start.tx+dx,rawY=drag.start.ty+dy;
  // Keep the complete selected object inside its card. The old free translate
  // could push a selected item beyond the clipped card edge, making it appear lost.
  const minX=-drag.start.baseLeft, maxX=drag.start.cardWidth-drag.start.baseLeft-drag.start.elementWidth;
  const minY=-drag.start.baseTop, maxY=drag.start.cardHeight-drag.start.baseTop-drag.start.elementHeight;
  const x=Math.max(Math.min(minX,maxX),Math.min(Math.max(minX,maxX),rawX));
  const y=Math.max(Math.min(minY,maxY),Math.min(Math.max(minY,maxY),rawY));
  drag.el.style.translate=`${x.toFixed(2)}px ${y.toFixed(2)}px`;
  const v=drag.start.data;v.x=Math.round(x);v.y=Math.round(y);drag.el.dataset.v14=JSON.stringify(v);
  $('v14X').value=v.x;$('v14Y').value=v.y;
 }
 function finishDrag(){
  if(dragPending&&!dragFrame)paintDrag();
  if(dragFrame){cancelAnimationFrame(dragFrame);dragFrame=0;paintDrag();}
  if(drag?.moved){queueHistory();syncPanel();}
  drag=null;dragPending=null;
  cards().forEach(c=>c.classList.remove('v14-is-dragging'));
 }
 function bindCardEvents(){cards().forEach(card=>{
  card.addEventListener('click',e=>{if(designLocked||e.target.closest('.v14-selected'))return;const el=e.target.closest('*');if(selectable(el)){e.stopPropagation();select(el)}});
  card.addEventListener('pointerdown',e=>{
   if(designLocked||e.button!==0)return;
   const el=e.target.closest('.v14-selected');if(!el||el.dataset.v14Locked==='1')return;
   const rect=card.getBoundingClientRect(),er=el.getBoundingClientRect(),raw=el.style.translate||'0px 0px',parts=raw.split(/\s+/);
   let data={};try{data=JSON.parse(el.dataset.v14||'{}')}catch(_){}
   const tx=parseFloat(parts[0])||0,ty=parseFloat(parts[1])||0;
   drag={el,start:{x:e.clientX,y:e.clientY,tx,ty,scaleX:card.clientWidth/Math.max(1,rect.width),scaleY:card.clientHeight/Math.max(1,rect.height),baseLeft:er.left-rect.left-tx,baseTop:er.top-rect.top-ty,elementWidth:er.width,elementHeight:er.height,cardWidth:card.clientWidth,cardHeight:card.clientHeight,data:{...data}} ,moved:false};
   card.classList.add('v14-is-dragging');el.setPointerCapture?.(e.pointerId);
  });
  card.addEventListener('pointermove',e=>{if(!drag||designLocked||drag.el.dataset.v14Locked==='1')return;dragPending={clientX:e.clientX,clientY:e.clientY};if(!dragFrame)dragFrame=requestAnimationFrame(paintDrag);});
  card.addEventListener('pointerup',finishDrag);card.addEventListener('pointercancel',finishDrag);card.addEventListener('lostpointercapture',finishDrag);
 });} bindCardEvents();
 $('v14Deselect').onclick=()=>{clearSelection();selected=null;$('v14ObjectName').value='Belum ada objek dipilih';status('Pilihan objek dibersihkan.')};

 const layoutBaseline=new Map();
 function rememberLayout(){cards().forEach((card,ci)=>{[card,...card.querySelectorAll('*')].forEach((el,i)=>{const key=(ci===0?'front':'back')+'-'+i;el.setAttribute('data-v14-baseline-key',key);layoutBaseline.set(key,{style:el.getAttribute('style'),v14:el.getAttribute('data-v14'),locked:el.getAttribute('data-v14-locked')});});});}
 cards().forEach(card=>[card,...card.querySelectorAll('*')].forEach(el=>el.style.removeProperty('rotate')));
 rememberLayout();
 $('v14ResetLayout').onclick=()=>{if(designLocked)return;if(!confirm('Kembalikan posisi, ukuran, dan tata letak elemen ke kondisi awal? Data identitas dan foto tidak dihapus.'))return;cards().forEach(card=>{[...card.querySelectorAll('.v14-decoration')].forEach(el=>el.remove());[card,...card.querySelectorAll('[data-v14-baseline-key]')].forEach(el=>{const base=layoutBaseline.get(el.getAttribute('data-v14-baseline-key'));if(!base)return;if(base.style===null)el.removeAttribute('style');else el.setAttribute('style',base.style);if(base.v14===null)delete el.dataset.v14;else el.setAttribute('data-v14',base.v14);if(base.locked===null)delete el.dataset.v14Locked;else el.setAttribute('data-v14-locked',base.locked);});});clearSelection();selected=null;syncPanel();queueHistory();status('Tata letak dikembalikan. Data identitas dan foto tetap dipertahankan.');};
 $('v14ResetObject').onclick=()=>{const el=getCurrent();if(designLocked||!el)return;['fontSize','fontWeight','color','letterSpacing','lineHeight','opacity','filter','textShadow','fontFamily','fontStyle','textAlign','textDecoration','borderWidth','borderColor','padding','objectFit','translate','rotate'].forEach(p=>el.style.removeProperty(p));delete el.dataset.v14;syncPanel();queueHistory()};
 function sanitizeClone(clone){
  [clone,...clone.querySelectorAll('*')].forEach(node=>{
   node.removeAttribute('id');node.removeAttribute('data-v14-baseline-key');node.classList.remove('v14-selected','renai-object-selected');
   delete node.dataset.v14Locked;
  });
  return clone;
 }
 function duplicateSelected(){
  const el=getCurrent();if(designLocked||!el)return null;
  const clone=sanitizeClone(el.cloneNode(true));
  let v={};try{v=JSON.parse(el.dataset.v14||'{}')}catch(_){}
  v.x=(Number(v.x)||0)+14;v.y=(Number(v.y)||0)+14;clone.dataset.v14=JSON.stringify(v);
  clone.style.translate=`${v.x}px ${v.y}px`;
  el.parentNode.insertBefore(clone,el.nextSibling);select(clone);queueHistory();return clone;
 }
 $('v14Duplicate').onclick=duplicateSelected;$('v14DuplicateInline').onclick=duplicateSelected;
 $('v14Copy').onclick=()=>{const el=getCurrent();if(!el||designLocked)return;copyBuffer=el.cloneNode(true);$('v14Status').textContent='Objek disalin. Pilih elemen tujuan lalu tekan TEMPEL.';};
 $('v14Paste').onclick=()=>{
  if(!copyBuffer||designLocked)return;
  const source=getCurrent(),targetCard=source?.closest('.card')||(front.classList.contains('hidden')?back:front);
  const clone=sanitizeClone(copyBuffer.cloneNode(true));
  clone.dataset.v14=JSON.stringify({x:16,y:16,scale:100});
  clone.style.translate='16px 16px';
  if(source?.parentElement)source.parentElement.insertBefore(clone,source.nextSibling);
  else targetCard.appendChild(clone);
  select(clone);queueHistory();status('Objek ditempel dan siap diedit.');
 };
 document.addEventListener('keydown',e=>{
  if(e.target.matches?.('input,textarea,select,[contenteditable="true"]'))return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='c'){const el=getCurrent();if(el){copyBuffer=el.cloneNode(true);e.preventDefault();}}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='v'&&copyBuffer){$('v14Paste').click();e.preventDefault();}
 });
 $('v14Delete').onclick=()=>{const el=getCurrent();if(designLocked||!el)return;if(!confirm('Hapus elemen terpilih dari desain?'))return;el.remove();selected=null;$('v14ObjectName').value='Belum ada objek dipilih';queueHistory()};
 $('v14BringForward').onclick=()=>{const el=getCurrent();if(designLocked||!el)return;const z=Number(getComputedStyle(el).zIndex)||1;el.style.zIndex=String(z+1);queueHistory()};
 $('v14SendBackward').onclick=()=>{const el=getCurrent();if(designLocked||!el)return;const z=Number(getComputedStyle(el).zIndex)||1;el.style.zIndex=String(Math.max(0,z-1));queueHistory()};
 $('v14AddDecoration').onclick=()=>{if(designLocked)return;const active=front.classList.contains('hidden')?back:front;const type=$('v14DecorationType').value,color=$('v14DecorationColor').value;const shape=document.createElement('div');shape.className='v14-decoration';shape.dataset.v14Name='Dekorasi '+type;shape.dataset.v14=JSON.stringify({x:12,y:12,scale:100});shape.style.cssText='position:absolute;left:12px;top:12px;width:48px;height:8px;z-index:30;background:'+color+';pointer-events:auto;';if(type==='circle'){shape.style.width='32px';shape.style.height='32px';shape.style.borderRadius='50%'}else if(type==='box'){shape.style.width='42px';shape.style.height='28px';shape.style.background='transparent';shape.style.border='2px solid '+color}else if(type==='star'){shape.textContent='★';shape.style.width='auto';shape.style.height='auto';shape.style.background='transparent';shape.style.color=color;shape.style.fontSize='28px';shape.style.lineHeight='1'}active.appendChild(shape);select(shape);queueHistory();status('Objek dekoratif ditambahkan pada kartu aktif. Seret atau atur posisinya melalui panel objek.')};
 $('v14Save').onclick=save;$('v14Undo').onclick=()=>moveHistory(-1);$('v14Redo').onclick=()=>moveHistory(1);$('v14LockDesign').onclick=()=>{designLocked=!designLocked;$('v14LockDesign').textContent=designLocked?'BUKA KUNCI DESAIN':'KUNCI DESAIN';$('v14LockDesign').classList.toggle('primary',designLocked);document.querySelectorAll('.editor-pages input,.editor-pages textarea,.editor-pages select,.editor-pages button').forEach(el=>{if(el.closest('.v14-module')||el.matches('.editor-nav button'))return;if(designLocked){if(!el.dataset.v14WasDisabled)el.dataset.v14WasDisabled=el.disabled?'1':'0';el.disabled=true}else{el.disabled=el.dataset.v14WasDisabled==='1';delete el.dataset.v14WasDisabled;}});if(designLocked){clearSelection();selected=null;$('v14ObjectName').value='Desain dikunci';status('Desain dikunci. Tekan BUKA KUNCI DESAIN untuk melanjutkan pengeditan.')}else status('Kunci desain dibuka. Kamu dapat mengedit kembali.');};document.addEventListener('beforeinput',e=>{if(designLocked&&e.target.closest?.('#frontCard,#backCard'))e.preventDefault()},true);
 // Record normal form edits after the existing V13 field-to-card bindings have updated the preview.
 inputFields.forEach(el=>{el.addEventListener('input',queueHistory);el.addEventListener('change',queueHistory)});
 // Replace legacy export handlers with V14 high-resolution exports.
 async function renderCard(which){if(window.renaiProjectReady)await window.renaiProjectReady;if(window.renaiAssetsReady)await window.renaiAssetsReady;const card=$(which==='front'?'frontCard':'backCard');if(!card)throw Error('Kartu tidak ditemukan.');if(document.fonts?.ready)await document.fonts.ready;await Promise.all([...card.querySelectorAll('img')].map(im=>im.decode?im.decode().catch(()=>{}):Promise.resolve()));const referenceCard=card.classList.contains('hidden')?(card===front?back:front):card;const r=referenceCard.getBoundingClientRect();const outW=Number($('v14Resolution').value)||4044;const vertical=card.classList.contains('card-vertical');const outH=Math.round(outW/(vertical?53.98/85.6:85.6/53.98));const clone=card.cloneNode(true);clone.classList.remove('hidden','v14-selected');clone.querySelectorAll('.v14-selected').forEach(x=>x.classList.remove('v14-selected'));
const sourceCanvases=[...card.querySelectorAll('canvas')],cloneCanvases=[...clone.querySelectorAll('canvas')];
sourceCanvases.forEach((source,index)=>{const target=cloneCanvases[index];if(target){target.width=source.width;target.height=source.height;try{target.getContext('2d').drawImage(source,0,0)}catch(error){console.warn('Canvas asset copy skipped',error)}}});
clone.querySelectorAll('img').forEach(im=>{const src=im.getAttribute('src');if(!src||src===''||src===location.href)im.remove()});clone.style.cssText+=`;display:block;position:fixed;left:-20000px;top:0;width:${r.width}px;height:${r.height}px;max-width:none;min-width:0;box-shadow:none;visibility:visible;`;document.body.appendChild(clone);let canvas;try{if(window.html2canvas){canvas=await window.html2canvas(clone,{backgroundColor:null,scale:Math.min(6,outW/Math.max(1,r.width)),logging:false,useCORS:true,allowTaint:false,windowWidth:Math.max(document.documentElement.clientWidth,450)});}else{throw new Error('modul ekspor belum termuat. Sambungkan internet, lalu muat ulang halaman.')}}finally{clone.remove()}const final=document.createElement('canvas');final.width=outW;final.height=outH;const ctx=final.getContext('2d',{alpha:true});ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(canvas,0,0,outW,outH);return final;}
 async function svgForeignObjectCanvas(node,w,h,outW,outH){const clone=node.cloneNode(true);const all=[clone,...clone.querySelectorAll('*')],orig=[node,...node.querySelectorAll('*')];all.forEach((el,i)=>{const cs=getComputedStyle(orig[i]);let css='';for(let j=0;j<cs.length;j++){const k=cs[j];css+=`${k}:${cs.getPropertyValue(k)};`}el.setAttribute('style',(el.getAttribute('style')||'')+';'+css)});const xml=new XMLSerializer().serializeToString(clone);const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${outW}" height="${outH}" viewBox="0 0 ${w} ${h}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="width:${w}px;height:${h}px">${xml}</div></foreignObject></svg>`;const blob=new Blob([svg],{type:'image/svg+xml;charset=utf-8'});const url=URL.createObjectURL(blob);try{const img=new Image();img.src=url;await img.decode();const c=document.createElement('canvas');c.width=outW;c.height=outH;const ctx=c.getContext('2d');ctx.drawImage(img,0,0,outW,outH);return c}catch(e){throw Error('Ekspor offline tidak didukung browser ini. Gunakan Chrome Android terbaru atau aktifkan koneksi untuk memuat renderer.') }finally{URL.revokeObjectURL(url)}}
 async function exportCard(which,mime='image/png'){const btn=$(which==='front'?(mime==='image/jpeg'?'v14ExportFrontJpg':'v14ExportFront'):(mime==='image/jpeg'?'v14ExportBackJpg':'v14ExportBack'));btn.disabled=true;const old=btn.textContent;btn.textContent='RENDERING…';let canvas=null,url=null;try{canvas=await renderCard(which);const width=canvas.width,height=canvas.height;if(mime==='image/jpeg'){const opaque=document.createElement('canvas');opaque.width=width;opaque.height=height;const ox=opaque.getContext('2d');ox.fillStyle='#ffffff';ox.fillRect(0,0,width,height);ox.drawImage(canvas,0,0);canvas=opaque;}const blob=await new Promise(res=>canvas.toBlob(res,mime,mime==='image/jpeg'?.94:undefined));if(!blob)throw Error('Gagal membuat file gambar.');url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`Renai-Studio-${which.toUpperCase()}-${width}x${height}.${mime==='image/jpeg'?'jpg':'png'}`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);status(`Ekspor ${which} selesai · ${width} × ${height} px.`)}catch(e){console.error(e);status(e.message||'Ekspor gagal.',false);alert(e.message||'Ekspor gagal.')}finally{if(canvas)canvas.width=canvas.height=0;if(url)setTimeout(()=>URL.revokeObjectURL(url),1500);btn.disabled=false;btn.textContent=old}}
 // Remove old listeners by replacing the buttons, then bind only the V14 handlers.
 ['pngFrontBtn','pngBackBtn'].forEach(id=>{const old=$(id);if(old){const fresh=old.cloneNode(true);old.replaceWith(fresh)}});
 $('v14ExportFront').onclick=()=>exportCard('front','image/png');$('v14ExportBack').onclick=()=>exportCard('back','image/png');$('v14ExportFrontJpg').onclick=()=>exportCard('front','image/jpeg');$('v14ExportBackJpg').onclick=()=>exportCard('back','image/jpeg');
 // Keep current editor preview selected and visible. Initial state can be restored from V14 save.
 const pristineCards={front:{html:front.innerHTML,className:front.className,style:front.getAttribute('style')||''},back:{html:back.innerHTML,className:back.className,style:back.getAttribute('style')||''}};
 window.renaiResetProjectCards=()=>{front.innerHTML=pristineCards.front.html;back.innerHTML=pristineCards.back.html;front.className=pristineCards.front.className;back.className=pristineCards.back.className;front.setAttribute('style',pristineCards.front.style);back.setAttribute('style',pristineCards.back.style);cards().forEach(card=>[card,...card.querySelectorAll('*')].forEach(el=>el.style.removeProperty('rotate')));selected=null;clearSelection();syncPanel();};
 window.renaiResetHistory=()=>{clearTimeout(historyTimer);history=[capture()];hIndex=0;dirty=false;updateHistoryLabel();};
 const initial=capture();history=[initial];hIndex=0;updateHistoryLabel();
 try{const saved=localStorage.getItem(STORE);if(saved){const parsed=JSON.parse(saved);if(parsed.front&&parsed.back){restore(saved);cards().forEach(card=>[card,...card.querySelectorAll('*')].forEach(el=>el.style.removeProperty('rotate')));history=[capture()];hIndex=0;$('v14SaveState').textContent='Tersimpan sebelumnya';updateHistoryLabel();status('Proyek tersimpan sebelumnya ditemukan dan dimuat.')}}}catch(e){console.warn('V14 saved project could not be restored',e)}
 window.RENAI_V14={
  selectElement(el){if(el&&selectable(el)){select(el);return true;}return false;},
  duplicateSelected,
  getSelected(){return getCurrent();}
 };
})();

;
/* ---- legacy-07 ---- */

(()=>{
 const $=id=>document.getElementById(id), projectDB='renai-gvtl-projects-v151', projectStore='projects';
 let activeProject=localStorage.getItem('renai-active-project-v151')||null, restoring=false, saveTimer=0, saveChain=Promise.resolve(), dirty=false, editRevision=0;const workspaceKey='renai-project-workspace-v152';
 const formIds=['cardFormat','printSides','printPaperMode','frontBgBrightness','backBgBrightness','companyNameInput','companyTaglineInput','companyFooterInput','companySeriesInput','returnNoteInput','nameInput','nicknameInput','roleInput','idInput','personalPhone','personalEmail','companyPhone','companyEmail','addressInput','statusInput','birthDateInput','startDate','endDate','urlInput','sideNameInput','signatureTextInput','frontFontScale','backFontScale','ownerNameFontScale','frontFontBrightness','backFontBrightness','frontBgBrightness','backBgBrightness'];
 function openDB(){return new Promise((res,rej)=>{const q=indexedDB.open(projectDB,1);q.onupgradeneeded=()=>{if(!q.result.objectStoreNames.contains(projectStore))q.result.createObjectStore(projectStore,{keyPath:'id'});};q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error);});}
 async function dbAll(){const db=await openDB();return new Promise((res,rej)=>{const tx=db.transaction(projectStore,'readonly'),q=tx.objectStore(projectStore).getAll();q.onsuccess=()=>res(q.result||[]);q.onerror=()=>rej(q.error);});}
 async function dbPut(v){const db=await openDB();return new Promise((res,rej)=>{const tx=db.transaction(projectStore,'readwrite');tx.objectStore(projectStore).put(v);tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error||new Error('IndexedDB write failed'));tx.onabort=()=>rej(tx.error||new Error('IndexedDB transaction aborted'));});}
 async function dbDelete(id){const db=await openDB();return new Promise((res,rej)=>{const tx=db.transaction(projectStore,'readwrite');tx.objectStore(projectStore).delete(id);tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error);});}
 function cleanProjectValue(v){if(v==null)return '';if(typeof v==='string'||typeof v==='number'||typeof v==='boolean')return String(v);if(Array.isArray(v))return v.map(cleanProjectValue).filter(Boolean).join(' · ');if(typeof v==='object'){for(const k of ['value','text','label','name','content'])if(v[k]!=null)return cleanProjectValue(v[k]);return '';}return ''; }
 function dataURL(src){return new Promise(resolve=>{if(!src)return resolve('');if(src.startsWith('data:'))return resolve(src);fetch(src).then(r=>{if(!r.ok)throw Error('asset fetch failed');return r.blob();}).then(blob=>{const fr=new FileReader();fr.onload=()=>resolve(fr.result);fr.onerror=()=>resolve('');fr.readAsDataURL(blob);}).catch(()=>resolve(''));});}
 async function snapshot(){if(window.renaiAssetsReady)await window.renaiAssetsReady;const inputs={},texts={},controls={},images={},backgrounds={},ranges={};formIds.forEach(id=>{if($(id))inputs[id]=$(id).value;});document.querySelectorAll('#frontCard [data-card-editable],#backCard [data-card-editable]').forEach(e=>{if(e.id)texts[e.id]=e.innerHTML;});document.querySelectorAll('.editor-page input,.editor-page select,.editor-page textarea').forEach(el=>{if(el.id&&el.type!=='file'&&el.type!=='button')controls[el.id]=el.type==='checkbox'?el.checked:el.value;});document.querySelectorAll('.editor-page input[type=range]').forEach(el=>{if(el.id)ranges[el.id]=el.value;});let layout={};try{layout=window.renaiReadObjectLayout?window.renaiReadObjectLayout():JSON.parse(localStorage.getItem('renai-v132-object-transform')||'{}');}catch(_){};for(const side of ['frontCard','backCard']){const root=$(side);for(const img of root?.querySelectorAll('img[id]')||[]){if(img.id&&img.getAttribute('src'))images[img.id]=await dataURL(img.src);}for(const el of [root,...(root?.querySelectorAll('*')||[])]){if(el?.id){const bg=getComputedStyle(el).backgroundImage;if(bg&&bg!=='none'){const m=bg.match(/url\(["']?(.*?)["']?\)/);if(m)backgrounds[el.id]=await dataURL(m[1]);}}}}const cards={};['frontCard','backCard'].forEach(id=>{const el=$(id);if(el)cards[id]={html:el.innerHTML,className:el.className,style:el.getAttribute('style')||''};});return {card:window.renaiCard?.get(),schema:3,inputs,controls,texts,layout,ranges,images,backgrounds,cards,accent:$('accentColor')?.value||'#c4a879',signature:$('signaturePad')?.toDataURL('image/png')||'',savedAt:Date.now()};}
 async function applySnapshot(s){if(!s)return;restoring=true;try{if(window.renaiAssetsReady)await window.renaiAssetsReady;Object.entries(s.inputs||{}).forEach(([id,v])=>{if($(id))$(id).value=cleanProjectValue(v);});Object.entries(s.controls||{}).forEach(([id,v])=>{const el=$(id);if(el&&el.type!=='file'){if(el.type==='checkbox')el.checked=!!v;else el.value=cleanProjectValue(v);}});if(typeof update==='function')update();Object.entries(s.ranges||{}).forEach(([id,v])=>{const el=$(id);if(el)el.value=v;});document.querySelectorAll('.editor-page input[type=range]').forEach(el=>el.dispatchEvent(new Event('input',{bubbles:true})));Object.entries(s.cards||{}).forEach(([id,v])=>{const el=$(id);if(el&&v&&typeof v.html==='string'){el.innerHTML=renaiSafe(v.html);if(v.className)el.className=v.className;if(v.style)el.setAttribute('style',v.style);}});['frontCard','backCard'].forEach(id=>{const root=$(id);if(root)[root,...root.querySelectorAll('*')].forEach(el=>el.style.removeProperty('rotate'));});Object.entries(s.texts||{}).forEach(([id,v])=>{if($(id))$(id).innerHTML=renaiSafe(cleanProjectValue(v));});Object.entries(s.images||{}).forEach(([id,v])=>{const el=$(id);if(el&&v){el.src=v;el.classList.remove('hidden');}});Object.entries(s.backgrounds||{}).forEach(([id,v])=>{const el=$(id);if(el&&v)el.style.backgroundImage='url("'+v+'")';});if(s.layout){localStorage.setItem('renai-v132-object-transform',JSON.stringify(s.layout));window.renaiApplyObjectLayout?.(s.layout);window.renaiApplyProjectExtra?.();}if(s.accent&&$('accentColor')){$('accentColor').value=s.accent;$('accentColor').dispatchEvent(new Event('input',{bubbles:true}));}if(s.signature&&$('signaturePad')){await new Promise(resolve=>{const im=new Image();im.onload=()=>{const c=$('signaturePad').getContext('2d');c.clearRect(0,0,$('signaturePad').width,$('signaturePad').height);c.drawImage(im,0,0);const out=$('signatureImage');if(out){out.src=s.signature;out.classList.remove('hidden');$('signaturePlaceholder')?.classList.add('hidden');}resolve();};im.onerror=resolve;im.src=s.signature;});}if($('cardFormat')){const vertical=$('cardFormat').value==='employee-vertical';['frontCard','backCard'].forEach(id=>$(id)?.classList.toggle('card-vertical',vertical));}await Promise.all([...document.querySelectorAll('#frontCard img,#backCard img')].map(im=>im.decode?im.decode().catch(()=>{}):Promise.resolve()));window.renaiApplyObjectLayout?.(s.layout||{});window.renaiApplyProjectExtra?.();await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));window.renaiCard?.set(s.card);window.renaiResetHistory?.();}finally{restoring=false;}}
 window.renaiSaveProject=async()=>{clearTimeout(saveTimer);saveChain=saveChain.catch(()=>{}).then(()=>saveActive(true));await saveChain;};
function status(t){if($('projectStatus'))$('projectStatus').textContent=t;}
 async function renderProjects(){const list=$('projectList');if(!list)return;try{const all=(await dbAll()).sort((a,b)=>(b.updated||0)-(a.updated||0));list.innerHTML='';if(!all.length){list.innerHTML='<p class="hint">Belum ada proyek tersimpan. Buat proyek baru atau simpan desain saat ini.</p>';return;}all.forEach(pr=>{const card=document.createElement('div');card.className='project-card';card.dataset.projectId=pr.id;const title=document.createElement('strong');title.textContent=pr.name||'Proyek tanpa nama';const meta=document.createElement('p');meta.className='hint';meta.textContent='Diperbarui: '+new Date(pr.updated||Date.now()).toLocaleString('id-ID');const actions=document.createElement('div');actions.className='actions';[['BUKA','open'],['PERBARUI','update'],['GANTI NAMA','rename'],['HAPUS','delete']].forEach(([label,act])=>{const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=label;b.addEventListener('click',async()=>{try{if(act==='open'){await flushSave();const working={id:'p-'+Date.now()+'-'+Math.random().toString(36).slice(2,8),name:pr.name,data:pr.data,updated:Date.now(),forkedFrom:pr.id};await dbPut(working);await applySnapshot(working.data);activeProject=working.id;localStorage.setItem('renai-active-project-v151',activeProject);localStorage.setItem(workspaceKey,'active');$('projectName').value=working.name;dirty=false;status('Salinan kerja dibuat dari '+pr.name+'. Proyek asal tetap aman.');}else if(act==='update'){await saveActive(true,pr.id);status('Proyek berhasil diperbarui.');}else if(act==='rename'){const n=prompt('Nama proyek baru:',pr.name);if(n&&n.trim()){pr.name=n.trim();pr.updated=Date.now();await dbPut(pr);if(activeProject===pr.id)$('projectName').value=pr.name;}}else if(act==='delete'){if(confirm('Hapus proyek “'+pr.name+'”? Tindakan ini tidak dapat dibatalkan.')){await dbDelete(pr.id);if(activeProject===pr.id){activeProject=null;localStorage.removeItem('renai-active-project-v151');localStorage.setItem(workspaceKey,'blank');}}}await renderProjects();}catch(e){console.error(e);status('Gagal memproses proyek: '+(e.message||'penyimpanan tidak tersedia'));}});actions.appendChild(b);});card.append(title,meta,actions);list.appendChild(card);});}catch(e){console.error(e);status('Penyimpanan proyek tidak tersedia: '+(e.message||''));}}
 async function saveActive(force=false,forcedId=null){if(restoring)return;const id=forcedId||activeProject;if(!id&&!force)return;const revisionAtStart=editRevision;status('Menyimpan…');const data=await snapshot();const all=await dbAll();const existing=all.find(p=>p.id===id);const name=((forcedId&&forcedId!==activeProject?existing?.name:$('projectName')?.value)||existing?.name||'Proyek '+new Date().toLocaleDateString('id-ID')).trim();const rec={id:id||('p-'+Date.now()+'-'+Math.random().toString(36).slice(2,8)),name,data,updated:Date.now()};await dbPut(rec);activeProject=rec.id;localStorage.setItem('renai-active-project-v151',activeProject);localStorage.setItem(workspaceKey,'active');dirty=editRevision!==revisionAtStart;status(dirty?'Perubahan baru · menyimpan…':'Tersimpan · '+new Date().toLocaleTimeString('id-ID'));await renderProjects();if(dirty){clearTimeout(saveTimer);saveTimer=setTimeout(()=>{saveChain=saveChain.then(()=>saveActive()).catch(e=>{console.error(e);status('Gagal Menyimpan · '+(e.message||'coba simpan ulang'));});},250);}}
 function queueSave(){if(restoring||!activeProject)return;editRevision++;dirty=true;status('Perubahan belum disimpan…');clearTimeout(saveTimer);saveTimer=setTimeout(()=>{saveChain=saveChain.then(()=>saveActive()).catch(e=>{console.error(e);status('Gagal Menyimpan · '+(e.message||'coba simpan ulang'));});},650);}
 async function flushSave(){clearTimeout(saveTimer);if(!activeProject||!dirty)return saveChain;saveChain=saveChain.then(()=>saveActive()).catch(e=>{console.error(e);status('Gagal Menyimpan · '+(e.message||''));throw e;});return saveChain;}
 $('saveProjectBtn')?.addEventListener('click',async()=>{try{clearTimeout(saveTimer);saveChain=saveChain.catch(()=>{}).then(()=>saveActive(true));await saveChain;}catch(e){console.error(e);status('Gagal Menyimpan · '+(e.message||'ruang penyimpanan penuh'));}});
 $('newProjectBtn')?.addEventListener('click',async()=>{if(!confirm('Mulai proyek baru? Proyek yang sedang aktif akan disimpan terlebih dahulu.'))return;try{await flushSave();activeProject=null;localStorage.removeItem('renai-active-project-v151');localStorage.setItem(workspaceKey,'blank');localStorage.removeItem('renai-v132-object-transform');window.renaiApplyObjectLayout?.({});window.renaiResetProjectCards?.();const signaturePad=$('signaturePad');if(signaturePad){const signatureContext=signaturePad.getContext('2d');signatureContext?.clearRect(0,0,signaturePad.width,signaturePad.height);}$('projectName').value='';formIds.forEach(id=>{const el=$(id);if(el){if(el.type==='range')el.value=el.defaultValue;else el.value='';}});document.querySelectorAll('#frontCard [data-card-editable],#backCard [data-card-editable]').forEach(el=>{if(el.dataset.originalText!==undefined)el.innerHTML=el.dataset.originalText;});document.querySelectorAll('.editor-page input[type=range]').forEach(el=>{el.value=el.defaultValue;el.dispatchEvent(new Event('input',{bubbles:true}));});if(typeof update==='function')update();window.renaiResetHistory?.();dirty=false;$('projectName').value='Proyek Baru '+new Date().toLocaleString('id-ID');await saveActive(true);status('Proyek baru dibuat dan siap diedit. Proyek sebelumnya tetap tersimpan.');}catch(e){status('Tidak dapat memulai proyek baru: '+(e.message||''));}});
 // Object-specific settings are persisted as part of each project snapshot.
 const extra=[['layoutWidth','width'],['layoutHeight','height'],['layoutOpacity','opacity'],['layoutLetterSpacing','letterSpacing']];
 function getLayout(){try{return JSON.parse(localStorage.getItem('renai-v132-object-transform')||'{}');}catch(_){return {};}}
 function activeKey(){return document.querySelector('#renaiObjectGrid [data-object].active')?.dataset.object||'identity';}
 function selectedNodes(){return window.renaiSelectedLayoutNodes?window.renaiSelectedLayoutNodes(activeKey()):[];}
 function applyExtra(){const l=getLayout(),key=activeKey(),v=l[key]||{},nodes=selectedNodes();nodes.forEach(el=>{if(v.width!=null)el.style.width=v.width+'%';if(v.height!=null)el.style.height=v.height+'%';if(v.opacity!=null)el.style.opacity=v.opacity/100;if(v.letterSpacing!=null)el.style.letterSpacing=v.letterSpacing+'px';if(v.weight)el.style.fontWeight=v.weight;if(v.color)el.style.color=v.color;if(v.align)el.style.textAlign=v.align;if(v.hidden){if(el.dataset.renaiWasDisplay===undefined)el.dataset.renaiWasDisplay=el.style.display||'';el.style.display='none';}else if(el.dataset.renaiWasDisplay!==undefined){el.style.display=el.dataset.renaiWasDisplay;delete el.dataset.renaiWasDisplay;}});extra.forEach(([id,k])=>{if($(id)){$(id).value=v[k]??(k==='letterSpacing'?0:k==='opacity'?100:100);const o=$(id+'Value');if(o)o.textContent=$(id).value+(k==='letterSpacing'?' px':'%');}});if($('layoutFontWeight'))$('layoutFontWeight').value=v.weight||'400';if($('layoutTextColor'))$('layoutTextColor').value=v.color||'#ffffff';if($('layoutTextAlign'))$('layoutTextAlign').value=v.align||'left';if($('toggleObjectVisibility'))$('toggleObjectVisibility').textContent=v.hidden?'TAMPILKAN OBJEK':'SEMBUNYIKAN OBJEK';if($('toggleObjectLock'))$('toggleObjectLock').textContent=v.locked?'BUKA KUNCI POSISI':'KUNCI POSISI';}
 window.renaiApplyProjectExtra=applyExtra;
 extra.forEach(([id,k])=>$(id)?.addEventListener('input',e=>{const l=getLayout(),key=activeKey();l[key]=l[key]||{};if(l[key].locked)return;l[key][k]=Number(e.target.value);localStorage.setItem('renai-v132-object-transform',JSON.stringify(l));applyExtra();queueSave();}));
 ['layoutFontWeight','layoutTextColor','layoutTextAlign'].forEach(id=>$(id)?.addEventListener('change',e=>{const l=getLayout(),key=activeKey(),k=id==='layoutFontWeight'?'weight':id==='layoutTextColor'?'color':'align';l[key]=l[key]||{};if(l[key].locked)return;l[key][k]=e.target.value;localStorage.setItem('renai-v132-object-transform',JSON.stringify(l));applyExtra();queueSave();}));
 $('toggleObjectVisibility')?.addEventListener('click',()=>{const l=getLayout(),key=activeKey();l[key]=l[key]||{};if(l[key].locked)return;l[key].hidden=!l[key].hidden;localStorage.setItem('renai-v132-object-transform',JSON.stringify(l));applyExtra();queueSave();});
 $('toggleObjectLock')?.addEventListener('click',()=>{const l=getLayout(),key=activeKey();l[key]=l[key]||{};l[key].locked=!l[key].locked;localStorage.setItem('renai-v132-object-transform',JSON.stringify(l));applyExtra();queueSave();});
 $('renaiObjectGrid')?.addEventListener('click',()=>setTimeout(applyExtra,0));$('layoutTarget')?.addEventListener('change',()=>setTimeout(applyExtra,0));
 const clearExtra=all=>{const l=getLayout(),keys=all?Object.keys(l):[activeKey()];keys.forEach(k=>{if(!l[k])return;['width','height','opacity','letterSpacing','weight','color','align','hidden','locked'].forEach(prop=>delete l[k][prop]);});localStorage.setItem('renai-v132-object-transform',JSON.stringify(l));document.querySelectorAll('#frontCard *,#backCard *').forEach(el=>['width','height','opacity','letter-spacing','font-weight','color','text-align','display'].forEach(prop=>{if(!['frontCard','backCard'].includes(el.id))el.style.removeProperty(prop);}));applyExtra();queueSave();};
 $('resetLayoutControls')?.addEventListener('click',()=>setTimeout(()=>clearExtra(false),0));$('resetAllLayoutControls')?.addEventListener('click',()=>setTimeout(()=>clearExtra(true),0));applyExtra();
 // Changes in any existing editor control or directly edited card text schedule a project snapshot.
 document.addEventListener('input',e=>{if(!restoring&&(e.target.closest?.('.editor-page')||e.target.matches?.('#frontCard [contenteditable="true"],#backCard [contenteditable="true"]')))queueSave();});
 document.addEventListener('change',e=>{if(!restoring&&(e.target.closest?.('.editor-page')||e.target.matches?.('#frontCard [contenteditable="true"],#backCard [contenteditable="true"]')))queueSave();});
 $('signaturePad')?.addEventListener('pointerup',()=>queueSave());$('signaturePad')?.addEventListener('pointercancel',()=>queueSave());
 const cardObserver=new MutationObserver(records=>{if(restoring)return;const onlyLiveDrag=records.length>0&&records.every(r=>{const card=r.target.closest?.('.card');return card?.classList.contains('v14-is-dragging')&&['style','data-v14'].includes(r.attributeName);});if(!onlyLiveDrag)queueSave();});['frontCard','backCard'].forEach(id=>{const root=$(id);if(root)cardObserver.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['style','src','data-v14','data-v14-locked','class']});});
 document.addEventListener('pointerup',e=>{if(e.target.closest?.('#frontCard,#backCard'))queueSave();},true);
 window.addEventListener('pagehide',()=>{if(activeProject&&dirty){clearTimeout(saveTimer);saveChain=saveChain.catch(()=>{}).then(async()=>{const data=await snapshot();const all=await dbAll(),old=all.find(p=>p.id===activeProject);await dbPut({id:activeProject,name:$('projectName')?.value||old?.name||'Proyek',data,updated:Date.now()});dirty=false;});saveChain.catch(e=>{console.error('pagehide save failed',e);});}});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&activeProject&&dirty){clearTimeout(saveTimer);saveChain=saveChain.catch(()=>{}).then(()=>saveActive()).catch(e=>{console.error(e);status('Gagal Menyimpan');});}});
 // Restore the last active project only after the asset store and editor DOM are ready.
 window.renaiProjectReady=new Promise(resolve=>{const boot=async()=>{try{if(window.renaiAssetsReady)await window.renaiAssetsReady;const all=await dbAll();let target=all.find(p=>p.id===activeProject);if(!target&&all.length&&localStorage.getItem(workspaceKey)!=='blank'){target=all.sort((a,b)=>(b.updated||0)-(a.updated||0))[0];activeProject=target.id;localStorage.setItem('renai-active-project-v151',activeProject);localStorage.setItem(workspaceKey,'active');}if(target){await applySnapshot(target.data);localStorage.setItem(workspaceKey,'active');$('projectName').value=target.name||'';dirty=false;status('Proyek dipulihkan: '+(target.name||'Tanpa nama'));}else{status('Siap · belum ada proyek aktif');}await renderProjects();}catch(e){console.error('Project restore failed',e);status('Pemulihan gagal: '+(e.message||''));}finally{resolve();}};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();});
 // Export at exact card aspect ratio; await fonts/assets and release temporary resources.
 const copyStyles=(source,clone)=>{if(source.nodeType!==1||clone.nodeType!==1)return;const cs=getComputedStyle(source);let css='';for(let i=0;i<cs.length;i++){const k=cs[i];css+=k+':'+cs.getPropertyValue(k)+';';}clone.style.cssText+=';'+css;if(source.tagName==='CANVAS'){try{clone.getContext('2d').drawImage(source,0,0);}catch(_){}}const a=source.children,b=clone.children;for(let i=0;i<Math.min(a.length,b.length);i++)copyStyles(a[i],b[i]);};window.renaiCopyComputedStyles=copyStyles;
 async function exportImage(which,type){const card=$(which==='front'?'frontCard':'backCard'),btn=$(type==='image/jpeg'?(which==='front'?'jpgFrontBtn':'jpgBackBtn'):(which==='front'?'pngFrontBtn':'pngBackBtn'));if(!card)return;const old=btn?.textContent;if(btn){btn.disabled=true;btn.textContent='MENYIAPKAN…';}let canvas=null,out=null,url=null,clone=null;try{await window.renaiProjectReady;if(window.renaiAssetsReady)await window.renaiAssetsReady;await flushSave();if(typeof update==='function')update();if(document.fonts?.ready)await document.fonts.ready;await Promise.all([...card.querySelectorAll('img')].map(i=>i.decode?i.decode().catch(()=>{}):Promise.resolve()));const r=card.getBoundingClientRect(),vertical=card.classList.contains('card-vertical'),w=vertical?638:1011,h=vertical?1011:638;if(!r.width||!r.height)throw Error('Ukuran kartu tidak valid.');clone=card.cloneNode(true);copyStyles(card,clone);clone.classList.remove('hidden');clone.style.cssText+=`;display:block!important;position:fixed!important;left:-20000px!important;top:0!important;width:${r.width}px!important;height:${r.height}px!important;min-width:${r.width}px!important;max-width:${r.width}px!important;visibility:visible!important;transform:none!important;`;document.body.appendChild(clone);canvas=await html2canvas(clone,{backgroundColor:null,scale:w/r.width,width:r.width,height:r.height,windowWidth:Math.max(innerWidth,450),windowHeight:Math.max(innerHeight,700),useCORS:true,allowTaint:false,logging:false});out=document.createElement('canvas');out.width=w;out.height=h;out.getContext('2d').drawImage(canvas,0,0,w,h);const blob=await new Promise(resolve=>out.toBlob(resolve,type,type==='image/jpeg'?.94:undefined));if(!blob)throw Error('Gagal membuat file gambar.');url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`RENAI-${which.toUpperCase()}-${vertical?'VERTICAL':'PVC'}-${type==='image/jpeg'?'HIGH.jpg':'300dpi.png'}`;document.body.appendChild(a);a.click();a.remove();}catch(e){console.error(e);alert('Ekspor gagal: '+(e.message||'coba lagi setelah halaman selesai dimuat.'));}finally{clone?.remove();if(canvas)canvas.width=canvas.height=0;if(out)out.width=out.height=0;if(url)setTimeout(()=>URL.revokeObjectURL(url),1500);if(btn){btn.disabled=false;btn.textContent=old;}}}
 [['pngFrontBtn','front','image/png'],['pngBackBtn','back','image/png'],['jpgFrontBtn','front','image/jpeg'],['jpgBackBtn','back','image/jpeg']].forEach(([id,side,type])=>{const b=$(id);if(!b)return;const fresh=b.cloneNode(true);b.replaceWith(fresh);fresh.addEventListener('click',()=>exportImage(side,type));});
 window.renaiFlushProjectSave=async()=>{
  clearTimeout(saveTimer);
  if(activeProject){
   saveChain=saveChain.catch(()=>{}).then(async()=>{
    await saveActive();
   });
   await saveChain;
  }
  return {saved:!!activeProject,projectId:activeProject};
 };
 window.renaiCurrentProjectId=()=>activeProject;
 window.renaiActivateProjectCopy=async rec=>{await applySnapshot(rec.data);activeProject=rec.id;localStorage.setItem('renai-active-project-v151',activeProject);localStorage.setItem(workspaceKey,'active');$('projectName').value=rec.name||'';dirty=false;editRevision++;status('Salinan aktif: '+(rec.name||'Proyek'));await renderProjects();};window.renaiRefreshProjects=renderProjects;
})();


;
/* ---- studio-v155 ---- */
/* Renai Studio Identity V155 — portrait layouts, template studio, stickers and safe project duplication. */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const style=document.createElement('style');style.id='renai-v155-studio-style';style.textContent=`
/* Portrait card: use a deliberate vertical composition rather than compressing landscape rules. */
#frontCard.card-vertical,#backCard.card-vertical{box-sizing:border-box;width:min(100%,340px)!important;height:auto!important;aspect-ratio:53.98/85.60!important;max-height:none!important;min-height:0!important;padding:4.2%!important;overflow:hidden!important;}
#frontCard.card-vertical .card-head{height:14%!important;min-height:0!important;display:grid!important;grid-template-columns:28px minmax(0,1fr) 26px!important;gap:7px!important;align-items:center!important;padding:0 0 3%!important;}
#frontCard.card-vertical .logo,#frontCard.card-vertical .logo-fallback{width:27px!important;height:27px!important;min-width:27px!important;}
#frontCard.card-vertical .company{min-width:0!important;max-width:none!important;overflow:hidden!important;}
#frontCard.card-vertical .company strong{display:block!important;font-size:clamp(8px,2.7vw,12px)!important;line-height:1.12!important;letter-spacing:.07em!important;white-space:normal!important;overflow-wrap:anywhere!important;}
#frontCard.card-vertical .company span{display:block!important;font-size:6px!important;line-height:1.2!important;letter-spacing:.08em!important;white-space:normal!important;}
#frontCard.card-vertical .seal-wrap{min-width:0!important;gap:2px!important;}
#frontCard.card-vertical .seal,#frontCard.card-vertical .seal-img{width:24px!important;height:24px!important;}
#frontCard.card-vertical .front-body{height:78%!important;min-height:0!important;display:grid!important;grid-template-columns:1fr!important;grid-template-rows:minmax(0,35%) minmax(0,1fr)!important;gap:2.5%!important;align-content:start!important;justify-items:center!important;padding:3% 0 0!important;}
#frontCard.card-vertical .portrait-wrap{width:30%!important;height:auto!important;aspect-ratio:3/4!important;max-height:none!important;min-height:0!important;flex:none!important;padding:3px!important;}
#frontCard.card-vertical .identity{width:100%!important;max-width:100%!important;min-width:0!important;padding:0 1%!important;text-align:center!important;overflow:hidden!important;}
#frontCard.card-vertical .eyebrow{font-size:6px!important;line-height:1.2!important;margin:0 0 3px!important;letter-spacing:.16em!important;}
#frontCard.card-vertical .person{font-size:clamp(11px,3.5vw,15px)!important;line-height:1.12!important;overflow-wrap:anywhere!important;margin:0 0 3px!important;}
#frontCard.card-vertical .nickname,#frontCard.card-vertical .role{font-size:clamp(6px,1.9vw,8px)!important;line-height:1.2!important;overflow-wrap:anywhere!important;}
#frontCard.card-vertical .rule{margin:4px 0!important;}
#frontCard.card-vertical .meta{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:4px!important;width:100%!important;font-size:6px!important;line-height:1.2!important;text-align:left!important;}
#frontCard.card-vertical .meta>span{min-width:0!important;overflow-wrap:anywhere!important;}
#frontCard.card-vertical .meta>span+span{border-left:1px solid #b99a61!important;padding-left:4px!important;}
#frontCard.card-vertical .meta b{display:block!important;font-size:5px!important;line-height:1.2!important;letter-spacing:.04em!important;}
#frontCard.card-vertical .front-signature{display:flex!important;justify-content:center!important;align-items:center!important;gap:6px!important;max-width:100%!important;margin:5px auto 0!important;}
#frontCard.card-vertical .signature-placeholder{font-size:15px!important;width:72px!important;height:18px!important;}
#frontCard.card-vertical .signature-img{width:72px!important;height:18px!important;object-fit:contain!important;}
#frontCard.card-vertical .front-foot{left:4%!important;right:4%!important;bottom:2.5%!important;font-size:5px!important;line-height:1.2!important;letter-spacing:.04em!important;}
#frontCard.card-vertical .digital-globe{right:3%!important;top:20%!important;width:17%!important;opacity:.45!important;}
#frontCard.card-vertical .side-name,#frontCard.card-vertical .card-code{display:none!important;}
#backCard.card-vertical{padding:4.2%!important;}
#backCard.card-vertical .back-head{height:13%!important;min-height:0!important;padding:0 0 3%!important;}
#backCard.card-vertical .back-title{font-size:clamp(9px,2.7vw,12px)!important;line-height:1.15!important;overflow-wrap:anywhere!important;}
#backCard.card-vertical .back-main{height:78%!important;display:flex!important;flex-direction:column!important;gap:5px!important;padding-top:3%!important;min-height:0!important;}
#backCard.card-vertical .details{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px!important;min-height:0!important;}
#backCard.card-vertical .detail{min-width:0!important;overflow-wrap:anywhere!important;}
#backCard.card-vertical .detail label{font-size:5px!important;line-height:1.15!important;}
#backCard.card-vertical .detail div{font-size:6px!important;line-height:1.25!important;overflow-wrap:anywhere!important;}
#backCard.card-vertical .qr-box{gap:3px!important;}
#backCard.card-vertical #qr{width:62px!important;}
#backCard.card-vertical .back-foot{bottom:2.5%!important;left:4%!important;right:4%!important;}
#backCard.card-vertical .legal{font-size:5px!important;line-height:1.2!important;}
.renai-v155-template-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:12px 0;}
.renai-v155-template{border:1px solid #555b63;border-radius:12px;padding:9px;background:#171a1f;color:#eee;text-align:left;min-width:0;}
.renai-v155-template strong{display:block;font-size:11px;margin-bottom:4px;color:#e5c58b;}
.renai-v155-template span{display:block;font-size:9px;line-height:1.35;color:#b8bdc5;}
.renai-v155-template.active{border-color:#16b88b;box-shadow:0 0 0 2px #16b88b33;}
.renai-v155-preview{height:54px;border-radius:6px;margin-bottom:7px;border:1px solid #bda46e;background:linear-gradient(135deg,#07090d,#24364a 55%,#0b1017);position:relative;overflow:hidden;}
.renai-v155-preview:before{content:'';position:absolute;inset:10% 8%;border:1px solid #d8bc7c66;border-radius:4px;}
.renai-v155-preview:after{content:'';position:absolute;left:12%;top:22%;width:17%;height:56%;border-radius:4px;background:linear-gradient(135deg,#c7a968,#1a2936);box-shadow:25px 0 0 -9px #18a982;}
#frontCard.renai-tpl-02{background:linear-gradient(135deg,#071c22,#0b3940 55%,#061317)!important;border-color:#42d6bd!important;}
#frontCard.renai-tpl-02:before{background:repeating-linear-gradient(0deg,transparent 0 12px,#54dfce12 13px),linear-gradient(120deg,transparent 35%,#41d7c433 36%,transparent 39%)!important;}
#frontCard.renai-tpl-03{background:linear-gradient(145deg,#101018,#29233e 55%,#090910)!important;border-color:#b6a0ff!important;}
#frontCard.renai-tpl-04{background:linear-gradient(145deg,#071b16,#163b2c 52%,#050c09)!important;border-color:#8ac9a0!important;}
#frontCard.renai-tpl-05{background:linear-gradient(145deg,#f0eee7,#d6d0c2 60%,#b8b09e)!important;color:#17191b!important;border-color:#b69b62!important;}
#frontCard.renai-tpl-05 .person,#frontCard.renai-tpl-05 .meta,#frontCard.renai-tpl-05 .company strong{color:#17191b!important;}
#frontCard.renai-tpl-06{background:linear-gradient(145deg,#081a33,#143c70 60%,#050d1c)!important;border-color:#6db4ff!important;}
#frontCard.renai-tpl-07{background:linear-gradient(145deg,#2a160d,#5b3218 55%,#120b07)!important;border-color:#e0a86c!important;}
#frontCard.renai-tpl-08{background:linear-gradient(145deg,#080a0e,#222a32 55%,#050607)!important;border-color:#9ba8b7!important;}
#frontCard.renai-tpl-09{background:linear-gradient(145deg,#21130b,#4b321b 50%,#0d0906)!important;border-color:#e4c47e!important;}
#frontCard.renai-tpl-10{background:linear-gradient(145deg,#10191f,#263b43 50%,#090f13)!important;border-color:#b5d2d8!important;}
#frontCard.renai-tpl-05 .eyebrow,#frontCard.renai-tpl-05 .role,#frontCard.renai-tpl-05 .meta b{color:#795c2b!important;}
.renai-v155-company-stack{display:flex;flex-wrap:wrap;justify-content:center;gap:3px;margin:3px auto 0;max-width:100%;position:relative;z-index:5;}
.renai-v155-company-stack span{font-size:5px;line-height:1.2;padding:2px 4px;border:1px solid currentColor;border-radius:10px;letter-spacing:.06em;overflow-wrap:anywhere;}
.renai-v155-sticker{position:absolute;z-index:20;left:50%;top:50%;transform:translate(-50%,-50%);padding:6px 10px;border:1px solid #f2d58f;border-radius:8px;background:linear-gradient(135deg,#17130c,#49371b);color:#f8dfaa;font:700 10px/1.15 Arial,sans-serif;letter-spacing:.12em;text-align:center;box-shadow:0 2px 10px #0009;max-width:65%;overflow-wrap:anywhere;cursor:move;touch-action:none;}
.renai-v155-sticker.round{border-radius:50%;width:58px;height:58px;display:grid;place-items:center;padding:5px;}
.renai-v155-sticker.minimal{background:#f5f2e9;color:#17191b;border-color:#a88b53;box-shadow:none;}

/* Each preset changes composition as well as color. */
#frontCard.renai-tpl-02 .front-body{grid-template-columns:27% minmax(0,1fr)!important;display:grid!important;align-items:center!important;}
#frontCard.renai-tpl-02 .portrait-wrap{width:100%!important;}
#frontCard.renai-tpl-02 .identity{text-align:left!important;padding-right:17%!important;}
#frontCard.renai-tpl-03 .card-head{justify-content:center!important;text-align:center!important;}
#frontCard.renai-tpl-03 .front-body{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;gap:2%!important;}
#frontCard.renai-tpl-03 .portrait-wrap{width:24%!important;height:auto!important;aspect-ratio:3/4!important;}
#frontCard.renai-tpl-03 .identity{text-align:center!important;padding:0!important;width:100%!important;}
#frontCard.renai-tpl-04 .front-body{grid-template-columns:minmax(0,1fr) 24%!important;display:grid!important;}
#frontCard.renai-tpl-04 .portrait-wrap{grid-column:2;grid-row:1;width:100%!important;}
#frontCard.renai-tpl-04 .identity{grid-column:1;grid-row:1;text-align:left!important;padding:0 2% 0 0!important;}
#frontCard.renai-tpl-05 .front-body{grid-template-columns:20% minmax(0,1fr)!important;display:grid!important;}
#frontCard.renai-tpl-05 .portrait-wrap{width:100%!important;border-radius:2px!important;}
#frontCard.renai-tpl-05 .identity{padding:0 0 0 4%!important;text-align:left!important;}
#frontCard.renai-tpl-06 .card-head{border-bottom:2px solid #6db4ff!important;}
#frontCard.renai-tpl-06 .front-body{grid-template-columns:30% minmax(0,1fr)!important;display:grid!important;}
#frontCard.renai-tpl-06 .portrait-wrap{width:100%!important;border-radius:18px!important;}
#frontCard.renai-tpl-07 .front-body{grid-template-columns:34% minmax(0,1fr)!important;display:grid!important;}
#frontCard.renai-tpl-07 .portrait-wrap{width:100%!important;border:3px double #e0a86c!important;}
#frontCard.renai-tpl-08 .front-body{grid-template-columns:22% minmax(0,1fr)!important;display:grid!important;}
#frontCard.renai-tpl-08 .portrait-wrap{width:100%!important;filter:grayscale(.25);}
#frontCard.renai-tpl-09 .company{max-width:60%!important;}
#frontCard.renai-tpl-09 .renai-v155-company-stack{justify-content:flex-start!important;}
#frontCard.renai-tpl-09 .renai-v155-company-stack span{font-size:6px!important;background:#4b321b66;}
#frontCard.renai-tpl-10 .company{max-width:58%!important;}
#frontCard.renai-tpl-10 .renai-v155-company-stack{justify-content:flex-start!important;gap:2px!important;}
#frontCard.renai-tpl-10 .renai-v155-company-stack span{font-size:5px!important;padding:2px 3px!important;background:#263b4388;}
#frontCard.card-vertical.renai-tpl-02 .front-body,#frontCard.card-vertical.renai-tpl-04 .front-body,#frontCard.card-vertical.renai-tpl-05 .front-body,#frontCard.card-vertical.renai-tpl-06 .front-body,#frontCard.card-vertical.renai-tpl-07 .front-body,#frontCard.card-vertical.renai-tpl-08 .front-body{display:grid!important;grid-template-columns:1fr!important;grid-template-rows:minmax(0,35%) minmax(0,1fr)!important;}
#frontCard.card-vertical.renai-tpl-03 .front-body{display:flex!important;flex-direction:column!important;}
#frontCard.card-vertical.renai-tpl-09 .renai-v155-company-stack,#frontCard.card-vertical.renai-tpl-10 .renai-v155-company-stack{margin-top:4px!important;}
@media(max-width:600px){.renai-v155-template-grid{grid-template-columns:repeat(2,minmax(0,1fr));}}

`;document.head.appendChild(style);
const templates=[
['01','Executive Signature','Hitam dan champagne gold; hierarki eksekutif klasik.',''],
['02','Corporate Tech','Grid digital teal dan garis sirkuit.','renai-tpl-02'],
['03','Royal Violet','Aksen ungu premium dengan komposisi formal.','renai-tpl-03'],
['04','Green Holdings','Identitas grup perusahaan bernuansa emerald.','renai-tpl-04'],
['05','Ivory Minimal','Latar terang, tipografi kontras, tampilan bersih.','renai-tpl-05'],
['06','Blue Authority','Biru korporat dengan karakter institusional.','renai-tpl-06'],
['07','Copper Prestige','Tembaga gelap untuk identitas premium.','renai-tpl-07'],
['08','Graphite Industrial','Abu grafit untuk perusahaan industri.','renai-tpl-08'],
['09','Double Company','Dua identitas perusahaan dalam satu kartu.','renai-tpl-09'],
['10','Triple Company','Tiga identitas perusahaan dalam satu kartu.','renai-tpl-10']
];
function navButton(nav,key,label){if(!nav||nav.querySelector(`[data-page="${key}"]`))return;const b=document.createElement('button');b.type='button';b.dataset.page=key;b.className=nav.classList.contains('editor-nav')?'editor-nav-btn':'';b.innerHTML=nav.classList.contains('editor-nav')?label:`<span class="nav-icon">✦</span><span class="nav-label">${label}</span>`;nav.appendChild(b);}
function makePage(key,title,subtitle,html){const pages=document.querySelector('.editor-pages');if(!pages||pages.querySelector(`[data-page="${key}"]`))return;const s=document.createElement('section');s.className='editor-page';s.dataset.page=key;s.innerHTML=`<div class="page-intro"><h2>${title}</h2><p>${subtitle}</p></div>${html}`;pages.appendChild(s);}
navButton(document.querySelector('.editor-nav'),'templates','Template kartu');navButton(document.querySelector('.editor-nav'),'stickers','Sticker studio');makePage('templates','Template kartu perusahaan','Sepuluh komposisi desain. Pilih template, sesuaikan data, lalu simpan sebagai proyek.','<p class="hint">Template mengubah karakter visual kartu tanpa menghapus data identitas atau aset. Varian dua dan tiga perusahaan menyediakan kolom identitas tambahan.</p><div class="renai-v155-template-grid" id="renaiV155Templates"></div><div class="field"><label>Identitas perusahaan kedua</label><input id="renaiCompanyTwo" maxlength="48" placeholder="Nama perusahaan kedua"></div><div class="field"><label>Identitas perusahaan ketiga</label><input id="renaiCompanyThree" maxlength="48" placeholder="Nama perusahaan ketiga"></div><button type="button" id="renaiApplyCompanyStack">TERAPKAN IDENTITAS PERUSAHAAN</button>');
makePage('stickers','Executive Sticker Studio','Buat label dekoratif untuk kartu bank atau kartu perusahaan.','<div class="field"><label>Teks stiker</label><input id="renaiStickerText" maxlength="30" placeholder="PRIVATE BANKING / EXECUTIVE / VIP"></div><div class="field"><label>Gaya stiker</label><select id="renaiStickerStyle"><option value="premium">Premium gold</option><option value="round">Emblem bulat</option><option value="minimal">Ivory minimal</option></select></div><div class="field"><label>Ukuran</label><input id="renaiStickerSize" type="range" min="7" max="18" value="10"><output id="renaiStickerSizeValue">10 px</output></div><div class="actions"><button type="button" id="renaiAddSticker">PASANG PADA KARTU AKTIF</button><button type="button" class="secondary" id="renaiRemoveStickers">HAPUS STIKER</button></div><p class="hint">Stiker dapat digeser langsung pada preview kartu. Posisi dan desain stiker ikut tersimpan dalam proyek.</p>');
const grid=$('renaiV155Templates');let activeTemplate='01';
function applyTemplate(id){activeTemplate=id;const item=templates.find(t=>t[0]===id);if(!item)return;['frontCard','backCard'].forEach(cid=>{const c=$(cid);if(!c)return;[...c.classList].filter(x=>/^renai-tpl-/.test(x)).forEach(x=>c.classList.remove(x));if(item[3])c.classList.add(item[3]);c.dataset.renaiTemplate=id;});grid?.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.template===id));window.dispatchEvent(new Event('renai:studio-change'));}
templates.forEach(t=>{const b=document.createElement('button');b.type='button';b.className='renai-v155-template';b.dataset.template=t[0];b.innerHTML=`<div class="renai-v155-preview"></div><strong>${t[0]} · ${t[1]}</strong><span>${t[2]}</span>`;b.addEventListener('click',()=>{applyTemplate(t[0]);});grid.appendChild(b);});
function renderCompanyStack(){const names=[$('companyNameInput')?.value,$('renaiCompanyTwo')?.value,$('renaiCompanyThree')?.value].map(x=>(x||'').trim()).filter(Boolean);document.querySelectorAll('#frontCard .renai-v155-company-stack').forEach(x=>x.remove());if(names.length<2)return;const wrap=document.createElement('div');wrap.className='renai-v155-company-stack';names.slice(0,3).forEach(n=>{const span=document.createElement('span');span.textContent=n;wrap.appendChild(span);});const target=$('frontCard')?.querySelector('.identity')||$('frontCard');target?.prepend(wrap);const id=$('frontCard')?.querySelector('.identity');if(id)id.style.paddingTop='2px';window.dispatchEvent(new Event('renai:studio-change'));}
$('renaiApplyCompanyStack')?.addEventListener('click',()=>{renderCompanyStack();if(typeof window.renaiQueueProjectSave==='function')window.renaiQueueProjectSave();});
function activeCard(){return $('backCard')&&!$('backCard').classList.contains('hidden')?$('backCard'):$('frontCard');}
$('renaiStickerSize')?.addEventListener('input',e=>{if($('renaiStickerSizeValue'))$('renaiStickerSizeValue').textContent=e.target.value+' px';});
$('renaiAddSticker')?.addEventListener('click',()=>{const text=($('renaiStickerText')?.value||'').trim();if(!text){alert('Masukkan teks stiker terlebih dahulu.');return;}const card=activeCard();if(!card)return;const s=document.createElement('div');s.className='renai-v155-sticker '+($('renaiStickerStyle')?.value||'');s.textContent=text.toUpperCase();s.style.fontSize=($('renaiStickerSize')?.value||10)+'px';s.dataset.sticker='1';card.appendChild(s);makeDraggable(s,card);if(typeof window.renaiQueueProjectSave==='function')window.renaiQueueProjectSave();});
$('renaiRemoveStickers')?.addEventListener('click',()=>{document.querySelectorAll('.renai-v155-sticker').forEach(s=>s.remove());if(typeof window.renaiQueueProjectSave==='function')window.renaiQueueProjectSave();});
function makeDraggable(node,root){if(node.dataset.dragReady==='1')return;node.dataset.dragReady='1';let start=null;node.addEventListener('pointerdown',e=>{e.preventDefault();const r=root.getBoundingClientRect(),n=node.getBoundingClientRect();start={x:e.clientX,y:e.clientY,left:(n.left-r.left)/r.width*100,top:(n.top-r.top)/r.height*100};node.setPointerCapture?.(e.pointerId);});node.addEventListener('pointermove',e=>{if(!start)return;const r=root.getBoundingClientRect();const left=Math.max(0,Math.min(100,start.left+(e.clientX-start.x)/r.width*100));const top=Math.max(0,Math.min(100,start.top+(e.clientY-start.y)/r.height*100));node.style.left=left+'%';node.style.top=top+'%';});const end=()=>{if(start&&typeof window.renaiQueueProjectSave==='function')window.renaiQueueProjectSave();start=null;};node.addEventListener('pointerup',end);node.addEventListener('pointercancel',end);}
function restoreDecorations(){document.querySelectorAll('#frontCard .renai-v155-sticker,#backCard .renai-v155-sticker').forEach(s=>makeDraggable(s,s.closest('.card')));document.querySelectorAll('#frontCard,#backCard').forEach(c=>{const t=c.dataset.renaiTemplate;if(t)applyTemplate(t);});}
const observer=new MutationObserver(()=>{document.querySelectorAll('.renai-v155-sticker:not([data-drag-ready])').forEach(s=>{const root=s.closest('.card');if(root){s.dataset.dragReady='1';makeDraggable(s,root);}});});['frontCard','backCard'].forEach(id=>$(id)&&observer.observe($(id),{childList:true,subtree:true}));
// Add an explicit duplicate command to each saved project.
const projectListObserver=new MutationObserver(()=>{document.querySelectorAll('.project-card').forEach(card=>{if(card.querySelector('.renai-v155-duplicate'))return;const actions=card.querySelector('.actions');if(!actions)return;const b=document.createElement('button');b.type='button';b.className='secondary renai-v155-duplicate';b.textContent='SALIN PROYEK';actions.appendChild(b);});});const projectList=$('projectList');if(projectList)projectListObserver.observe(projectList,{childList:true,subtree:true});
document.addEventListener('click',async e=>{const b=e.target.closest('.renai-v155-duplicate');if(!b)return;e.preventDefault();e.stopImmediatePropagation();const card=b.closest('.project-card'),title=card?.querySelector('strong')?.textContent||'Proyek';const all=await readProjects().catch(()=>[]);const rec=all.find(p=>p.id===card?.dataset.projectId)||all.find(p=>p.name===title);if(!rec)return;const name=prompt('Nama salinan proyek:',title+' - Salinan');if(!name||!name.trim())return;try{const copy={id:'p-'+Date.now()+'-'+Math.random().toString(36).slice(2,8),name:name.trim(),data:JSON.parse(JSON.stringify(rec.data)),updated:Date.now(),forkedFrom:rec.id};await putProject(copy);if(window.renaiActivateProjectCopy)await window.renaiActivateProjectCopy(copy);alert('Salinan dibuat dan sekarang aktif. Proyek asal tetap tersimpan.');}catch(err){alert('Gagal menyalin proyek: '+(err.message||'kesalahan penyimpanan'));}},true);
// Capture old-project rename as "save as new project"; original record is never renamed or deleted.
document.addEventListener('click',async e=>{const b=e.target.closest('.project-card .actions button');if(!b)return;const label=(b.textContent||'').trim().toUpperCase();if(label!=='GANTI NAMA')return;e.preventDefault();e.stopImmediatePropagation();const card=b.closest('.project-card'),title=card?.querySelector('strong')?.textContent||'Proyek';const all=await readProjects().catch(()=>[]);const rec=all.find(p=>p.id===card?.dataset.projectId)||all.find(p=>p.name===title);if(!rec)return;const name=prompt(rec.forkedFrom?'Nama proyek kerja:':'Nama untuk salinan proyek baru:',title+(rec.forkedFrom?'':' - Salinan'));if(!name||!name.trim())return;try{const activeId=localStorage.getItem('renai-active-project-v151');if(rec.forkedFrom){rec.name=name.trim();rec.updated=Date.now();if(rec.id===activeId)rec.data=await captureCurrentSnapshot(rec.data);await putProject(rec);if($('projectName'))$('projectName').value=rec.name;if(card?.querySelector('strong'))card.querySelector('strong').textContent=rec.name;window.renaiRefreshProjects?.();alert('Nama salinan kerja diperbarui. Proyek asal tetap dipertahankan.');return;}let data=rec.data;if(rec.id===activeId){await new Promise(r=>setTimeout(r,150));data=await captureCurrentSnapshot(rec.data);}const copy={id:'p-'+Date.now()+'-'+Math.random().toString(36).slice(2,8),name:name.trim(),data:JSON.parse(JSON.stringify(data)),updated:Date.now(),forkedFrom:rec.id};await putProject(copy);if(window.renaiActivateProjectCopy)await window.renaiActivateProjectCopy(copy);alert('Salinan proyek baru dibuat dan diaktifkan. Proyek asal tetap dipertahankan.');}catch(err){console.error(err);alert('Salinan proyek gagal dibuat: '+(err.message||'kesalahan penyimpanan'));}},true);
function openDb(){return new Promise((resolve,reject)=>{const q=indexedDB.open('renai-gvtl-projects-v151',1);q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);});}
async function readProjects(){const db=await openDb();return new Promise((resolve,reject)=>{const q=db.transaction('projects','readonly').objectStore('projects').getAll();q.onsuccess=()=>resolve(q.result||[]);q.onerror=()=>reject(q.error);});}
async function putProject(p){const db=await openDb();return new Promise((resolve,reject)=>{const tx=db.transaction('projects','readwrite');tx.objectStore('projects').put(p);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});}
async function captureCurrentSnapshot(fallback){const s=JSON.parse(JSON.stringify(fallback||{}));s.cards=s.cards||{};['frontCard','backCard'].forEach(id=>{const c=$(id);if(c)s.cards[id]={html:c.innerHTML,className:c.className,style:c.getAttribute('style')||''};});s.inputs=s.inputs||{};s.controls=s.controls||{};document.querySelectorAll('.editor-page input,.editor-page select,.editor-page textarea').forEach(el=>{if(el.id&&el.type!=='file')s.controls[el.id]=el.type==='checkbox'?el.checked:el.value;});try{s.layout=JSON.parse(localStorage.getItem('renai-v132-object-transform')||'{}');}catch(_){}s.savedAt=Date.now();return s;}
window.addEventListener('load',()=>{setTimeout(()=>{restoreDecorations();const front=$('frontCard');if(front?.dataset.renaiTemplate)applyTemplate(front.dataset.renaiTemplate);},600);});
})();

;
/* ---- studio-v156 ---- */
/* Renai Studio Identity V156 — responsive shell, mobile navigation and home dashboard. */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const style=document.createElement('style');style.id='renai-v156-responsive-style';style.textContent=`
:root{--renai-v156-cyan:#27c5d5;--renai-v156-green:#12b98b;--renai-v156-nav:72px}
/* Shared responsive shell */
.app{width:100%;max-width:1440px;margin-inline:auto}
.layout,.preview,aside.panel,.editor-pages,.editor-page{min-width:0}
.editor-nav{grid-template-columns:repeat(3,minmax(0,1fr))!important}
.editor-nav-btn{min-width:0;white-space:normal;overflow-wrap:anywhere}
/* Brand home */
.renai-home{display:grid;gap:14px}
.renai-home-hero{position:relative;overflow:hidden;border:1px solid #286b70;border-radius:18px;padding:22px;background:radial-gradient(ellipse at 90% 0%,#0d777255,transparent 45%),linear-gradient(135deg,#101c25,#101d20 55%,#101216);}
.renai-home-hero:after{content:'RG';position:absolute;right:12px;bottom:-34px;font-size:120px;font-weight:900;letter-spacing:-.12em;color:#4de0ce0d;pointer-events:none}
.renai-home-kicker{font-size:10px;letter-spacing:.22em;color:#45d4c2;font-weight:800}
.renai-home-hero h2{font-size:clamp(22px,4vw,34px)!important;line-height:1.1;margin:10px 0 7px!important;color:#f4f0e8!important;letter-spacing:.04em!important}
.renai-home-hero p{max-width:580px;color:#aab8bd;font-size:12px;line-height:1.6;margin:0}
.renai-home-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin-top:17px}
.renai-home-actions button{min-height:46px!important;white-space:normal}
.renai-home-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.renai-home-tile{display:flex;flex-direction:column;gap:6px;text-align:left;min-height:94px;padding:13px!important;background:#1a2229!important;color:#e8edf0!important;border:1px solid #35434c!important;border-radius:13px!important;letter-spacing:0!important}
.renai-home-tile .tile-icon{font-size:20px;color:#44d0c1}
.renai-home-tile strong{font-size:12px}.renai-home-tile small{font-size:10px;color:#9eabb3;line-height:1.4;font-weight:400}
.renai-home-section-title{font-size:11px;letter-spacing:.16em;color:#55cfc5;font-weight:800;margin:4px 0 0}
.renai-home-recent{border:1px solid #343e45;background:#151a1f;border-radius:13px;padding:13px}
.renai-home-recent .project-card{margin-top:8px}
/* Mobile bottom bar: five stable destinations plus a full-screen menu for every page. */
.renai-bottom-nav{grid-template-columns:repeat(5,minmax(0,1fr))!important}
.renai-bottom-nav button{min-width:0!important;overflow:hidden}
.renai-bottom-nav .nav-label{display:block;max-width:100%;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
.renai-menu-sheet{position:fixed;inset:0;z-index:10020;display:none;align-items:flex-end;background:#0009;backdrop-filter:blur(5px)}
.renai-menu-sheet.open{display:flex}
.renai-menu-card{width:100%;max-height:min(82dvh,720px);overflow:auto;padding:18px 15px calc(18px + env(safe-area-inset-bottom));background:#151a20;border:1px solid #3a4b53;border-radius:20px 20px 0 0;box-shadow:0 -15px 50px #0009}
.renai-menu-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.renai-menu-head strong{font-size:13px;letter-spacing:.15em;color:#59d7c9}
.renai-menu-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.renai-menu-grid button{min-height:52px!important;text-align:left;background:#202831!important;color:#e6edf1!important;border:1px solid #3c4a53!important;letter-spacing:0!important;white-space:normal}
.renai-menu-grid button span{display:block;font-size:10px;color:#9baab2;font-weight:400;margin-top:3px}
/* Loading screen */
.renai-v156-loader{position:fixed;inset:0;z-index:20000;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 40%,#17353b,#080c12 68%);opacity:1;visibility:visible;transition:opacity .28s ease,visibility .28s ease}
.renai-v156-loader.done{opacity:0;visibility:hidden;pointer-events:none}
.renai-loader-inner{text-align:center;padding:24px}
.renai-loader-mark{width:64px;height:64px;margin:0 auto 16px;border:1px solid #4bd6c4;border-radius:18px;display:grid;place-items:center;color:#62e4d3;font-weight:900;font-size:22px;box-shadow:0 0 35px #22c8ad30}
.renai-loader-title{font-size:12px;letter-spacing:.22em;color:#edf6f3;font-weight:800}
.renai-loader-caption{font-size:10px;color:#8fa7a8;margin-top:8px}
.renai-loader-bar{width:150px;height:2px;background:#283d42;margin:17px auto 0;overflow:hidden}
.renai-loader-bar:after{content:'';display:block;width:40%;height:100%;background:#4dd9c4;animation:renaiLoad 1s ease-in-out infinite alternate}
@keyframes renaiLoad{from{transform:translateX(-5%)}to{transform:translateX(155%)}}
@media(max-width:899px){
 :root{--renai-nav:70px}
 html,body{width:100%;max-width:100%;overflow-x:hidden!important}
 .app{max-width:none!important}
 .layout{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto minmax(0,1fr)!important}
 .preview{min-width:0!important}
 .stage{width:100%!important}
 aside.panel{min-width:0!important}
 .editor-pages{width:100%!important;max-width:100%!important}
 .editor-page{width:100%!important;max-width:100%!important;overflow-wrap:anywhere}
 .editor-page input,.editor-page select,.editor-page textarea{max-width:100%!important}
 .editor-page .actions{display:flex;flex-wrap:wrap}
 .editor-page .actions button{flex:1 1 145px;max-width:100%}
 .renai-home-hero{padding:18px 15px}
 .renai-home-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .renai-home-actions{grid-template-columns:repeat(2,minmax(0,1fr))}
 .renai-bottom-nav{grid-template-columns:repeat(5,minmax(0,1fr))!important;height:calc(var(--renai-nav) + env(safe-area-inset-bottom))!important;padding:5px 6px calc(5px + env(safe-area-inset-bottom))!important}
 .renai-bottom-nav button{min-height:0!important;height:100%!important;padding:3px 2px!important;font-size:9px!important}
 .renai-bottom-nav .nav-icon{font-size:19px!important}
}
@media(max-width:380px){.renai-home-grid{grid-template-columns:1fr}.renai-menu-grid{grid-template-columns:1fr}.renai-home-actions button{font-size:11px!important;padding:10px 7px!important}}
@media(min-width:900px){
 .renai-home-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
 .renai-menu-sheet{display:none!important}
}
@media(prefers-reduced-motion:reduce){.renai-v156-loader,.renai-loader-bar:after{animation:none!important;transition:none!important}}
`;
document.head.appendChild(style);
// Add a dedicated branded home page without removing existing editor sections.
const pages=document.querySelector('.editor-pages');
if(pages&&!pages.querySelector('[data-page="home"]')){
 const home=document.createElement('section');home.className='editor-page';home.dataset.page='home';
 home.innerHTML=`<div class="renai-home">
 <div class="renai-home-hero"><div class="renai-home-kicker">Renai Studio Identity · DIGITAL IDENTITY SYSTEM</div><h2>Identity Studio</h2><p>Ruang kerja terpadu untuk merancang identitas perusahaan, mengelola proyek kartu, membuat stiker eksekutif, dan menyiapkan hasil cetak.</p><div class="renai-home-actions"><button type="button" data-home-action="new">＋ BUAT PROYEK BARU</button><button type="button" class="secondary" data-home-page="projects">BUKA PROJECT CENTER</button></div></div>
 <div class="renai-home-section-title">WORKSPACE</div><div class="renai-home-grid">
 <button class="renai-home-tile" data-home-page="company"><span class="tile-icon">▦</span><strong>Identitas perusahaan</strong><small>Profil organisasi dan informasi penerbit.</small></button>
 <button class="renai-home-tile" data-home-page="identity"><span class="tile-icon">♙</span><strong>Data pemegang</strong><small>Nama, jabatan, foto, dan informasi identitas.</small></button>
 <button class="renai-home-tile" data-home-page="design"><span class="tile-icon">◇</span><strong>Design Studio</strong><small>Layout kartu depan, belakang, dan elemen.</small></button>
 <button class="renai-home-tile" data-home-page="templates"><span class="tile-icon">▧</span><strong>Template Gallery</strong><small>Sepuluh varian komposisi kartu.</small></button>
 <button class="renai-home-tile" data-home-page="stickers"><span class="tile-icon">✦</span><strong>Sticker Studio</strong><small>Stiker dekoratif eksekutif.</small></button>
 <button class="renai-home-tile" data-home-page="export"><span class="tile-icon">▤</span><strong>Export & Print</strong><small>PNG, JPG, dan persiapan PDF.</small></button>
 </div><div class="renai-home-section-title">PROJECT ACTIVITY</div><div class="renai-home-recent"><strong>Proyek tersimpan</strong><div id="renaiHomeRecent" class="hint">Buka Project Center untuk melihat dan mengelola semua proyek.</div><button type="button" class="secondary" data-home-page="projects">LIHAT SEMUA PROYEK</button></div>
 </div>`;
 pages.insertBefore(home,pages.firstChild);
}
// Desktop navigation keeps every destination visible in a compact, adaptive grid.
const deskNav=document.querySelector('.editor-nav');
if(deskNav&&!deskNav.querySelector('[data-page="home"]')){
 const b=document.createElement('button');b.type='button';b.className='editor-nav-btn';b.dataset.page='home';b.textContent='Beranda';deskNav.insertBefore(b,deskNav.firstChild);
}
// Replace the cramped phone tab strip with five primary destinations and an all-pages menu.
const bottom=document.querySelector('.renai-bottom-nav');
if(bottom){
 bottom.innerHTML=`<button type="button" data-page="home" class="active"><span class="nav-icon">⌂</span><span class="nav-label">Beranda</span></button>
 <button type="button" data-page="design"><span class="nav-icon">◇</span><span class="nav-label">Desain</span></button>
 <button type="button" data-page="templates"><span class="nav-icon">▧</span><span class="nav-label">Template</span></button>
 <button type="button" data-page="projects"><span class="nav-icon">▣</span><span class="nav-label">Proyek</span></button>
 <button type="button" data-menu-open="1"><span class="nav-icon">☰</span><span class="nav-label">Menu</span></button>`;
}
// Existing delegated navigation handler listens on this nav element; new buttons keep the same data-page contract.
const menu=document.createElement('div');menu.className='renai-menu-sheet';menu.id='renaiV156Menu';menu.innerHTML=`<div class="renai-menu-card" role="dialog" aria-modal="true" aria-label="Menu aplikasi"><div class="renai-menu-head"><strong>Renai Studio Identity · MENU</strong><button type="button" class="secondary" data-menu-close>✕ TUTUP</button></div><div class="renai-menu-grid">
 <button data-menu-page="home">⌂ Beranda<span>Dashboard utama</span></button><button data-menu-page="company">▦ Perusahaan<span>Profil organisasi</span></button><button data-menu-page="identity">♙ Identitas<span>Data pemegang kartu</span></button><button data-menu-page="appearance">◉ Tampilan<span>Foto, warna, dan aset</span></button><button data-menu-page="design">◇ Desain kartu<span>Layout dan elemen</span></button><button data-menu-page="templates">▧ Template kartu<span>Sepuluh varian desain</span></button><button data-menu-page="stickers">✦ Sticker studio<span>Stiker eksekutif</span></button><button data-menu-page="export">▤ Cetak & ekspor<span>PNG, JPG, PDF</span></button><button data-menu-page="projects">▣ Project center<span>Simpan dan salin proyek</span></button><button data-menu-page="privacy">⚙ Pengaturan<span>Keamanan dan data</span></button>
 </div></div>`;
document.body.appendChild(menu);
function navigate(key){const target=deskNav?.querySelector(`[data-page="${key}"]`);if(target)target.click();else{document.querySelectorAll('.editor-page').forEach(p=>p.classList.toggle('active',p.dataset.page===key));document.querySelectorAll('.editor-nav-btn,.renai-bottom-nav [data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===key));}menu.classList.remove('open');}
bottom?.addEventListener('click',e=>{const open=e.target.closest('[data-menu-open]');if(open){menu.classList.add('open');return;}});
menu.addEventListener('click',e=>{if(e.target===menu||e.target.closest('[data-menu-close]')){menu.classList.remove('open');return;}const b=e.target.closest('[data-menu-page]');if(b)navigate(b.dataset.menuPage);});
document.addEventListener('click',e=>{const b=e.target.closest('[data-home-page]');if(b)navigate(b.dataset.homePage);const n=e.target.closest('[data-home-action="new"]');if(n){menu.classList.remove('open');$('newProjectBtn')?.click();}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.classList.remove('open');});
// Make home the initial landing page; preserve all existing project data and current editor state.
const activateHome=()=>{if(!pages)return;document.querySelectorAll('.editor-page').forEach(p=>p.classList.toggle('active',p.dataset.page==='home'));document.querySelectorAll('.editor-nav-btn,.renai-bottom-nav [data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page==='home'));};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',activateHome,{once:true});else activateHome();
// Render recent project names from the existing project workspace without opening or changing them.
async function renderRecent(){try{const db=indexedDB.open('renai-gvtl-projects-v151',1);db.onsuccess=()=>{const d=db.result;if(!d.objectStoreNames.contains('projects'))return;const q=d.transaction('projects','readonly').objectStore('projects').getAll();q.onsuccess=()=>{const target=$('renaiHomeRecent');if(!target)return;const list=(q.result||[]).sort((a,b)=>(b.updated||0)-(a.updated||0)).slice(0,3);if(!list.length){target.textContent='Belum ada proyek tersimpan.';return;}target.innerHTML='';list.forEach(p=>{const row=document.createElement('div');row.className='project-card';const name=document.createElement('strong');name.textContent=p.name||'Proyek tanpa nama';const date=document.createElement('small');date.textContent=p.updated?new Date(p.updated).toLocaleString('id-ID'):'Tersimpan';row.append(name,date);target.appendChild(row);});};};}catch(_){}}
window.addEventListener('load',renderRecent,{once:true});
// V1.3: startup overlay removed; project initialization and autosave remain active.
})();

;
/* ---- studio-v157 ---- */
/* Renai Studio Identity V157 — bulk data, welcome, settings and bank-card studio. */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const pages=document.querySelector('.editor-pages');
const nav=document.querySelector('.editor-nav');
const bottom=document.querySelector('.renai-bottom-nav');

function makePage(key,title,subtitle,html){if(!pages||pages.querySelector(`[data-page="${key}"]`))return;const s=document.createElement('section');s.className='editor-page';s.dataset.page=key;s.innerHTML=`<div class="page-intro"><h2>${title}</h2><p>${subtitle}</p></div>${html}`;pages.appendChild(s);}
function addNav(key,label){if(nav&&!nav.querySelector(`[data-page="${key}"]`)){const b=document.createElement('button');b.type='button';b.className='editor-nav-btn';b.dataset.page=key;b.textContent=label;nav.appendChild(b);}}
// Bulk paste widgets. Accept JSON, labelled lines, TSV/CSV with a header row, or ordered lines.
const aliases={
 companyNameInput:['company','company name','nama perusahaan','nama organisasi','perusahaan'],companyTaglineInput:['tagline','deskripsi perusahaan','company tagline'],companyFooterInput:['footer','bidang perusahaan','business field'],companySeriesInput:['seri kartu','nama seri','series'],returnNoteInput:['catatan pengembalian','return note'],
 nameInput:['nama','nama lengkap','full name','name','pemegang kartu'],nicknameInput:['nickname','nama panggilan'],roleInput:['jabatan','posisi','position','role'],idInput:['nomor id','id','employee id','nomor pegawai'],personalPhone:['telepon pribadi','hp pribadi','personal phone'],personalEmail:['email pribadi','personal email'],companyPhone:['telepon perusahaan','telepon kantor','company phone'],companyEmail:['email perusahaan','email kantor','company email'],addressInput:['alamat','alamat perusahaan','address'],statusInput:['status','status perusahaan'],birthDateInput:['tanggal lahir','lahir','birth date'],startDate:['berlaku mulai','tanggal mulai','start date'],endDate:['berlaku sampai','tanggal berakhir','end date'],urlInput:['qr','qr url','url','company profile','url company profile','tautan profil'],sideNameInput:['nama sisi','side name'],signatureTextInput:['tanda tangan','signature'],renaiCompanyTwo:['perusahaan kedua','company 2','company two'],renaiCompanyThree:['perusahaan ketiga','company 3','company three']
};
function norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();}
const aliasMap={};Object.entries(aliases).forEach(([id,arr])=>[id,...arr].forEach(a=>aliasMap[norm(a)]=id));
function assign(id,value){const el=$(id);if(!el||value==null||typeof value==='object')return false;el.value=String(value).trim();el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));return true;}
function parsePaste(text,scope){let pairs=[];const raw=text.trim();if(!raw)return pairs;
 try{const obj=JSON.parse(raw);if(obj&&typeof obj==='object'&&!Array.isArray(obj)){Object.entries(obj).forEach(([k,v])=>pairs.push([k,v]));return pairs;}}catch(_){}
 const lines=raw.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 if(lines.length>1&&/[\t,;]/.test(lines[0])){const split=l=>l.split(/\t|,(?=(?:[^"]*"[^"]*")*[^"]*$)|;(?=(?:[^"]*"[^"]*")*[^"]*$)/).map(x=>x.trim().replace(/^"|"$/g,''));const head=split(lines[0]);if(head.some(h=>aliasMap[norm(h)])){lines.slice(1).forEach(line=>split(line).forEach((v,i)=>{if(head[i])pairs.push([head[i],v]);}));return pairs;}}
 lines.forEach(line=>{let m=line.match(/^([^:=\t]+)\s*[:=\t]\s*(.*)$/);if(m)pairs.push([m[1],m[2]]);else pairs.push(['',line]);});
 if(pairs.every(p=>!p[0])){const ids=scope==='company'?['companyNameInput','companyTaglineInput','companyFooterInput','companySeriesInput','returnNoteInput']:['nameInput','nicknameInput','roleInput','idInput','personalPhone','personalEmail','companyPhone','companyEmail','addressInput','statusInput','birthDateInput','startDate','endDate','urlInput'];pairs=pairs.map((p,i)=>[ids[i]||'',p[1]]);}return pairs;
}
function addPasteBox(pageId,scope,title){const page=pages?.querySelector(`[data-page="${pageId}"]`);if(!page||page.querySelector(`[data-paste-scope="${scope}"]`))return;const box=document.createElement('div');box.className='renai-v157-paste';box.dataset.pasteScope=scope;box.innerHTML=`<h3>ISI OTOMATIS DARI TEKS</h3><p>Tempel data sekaligus. Format yang didukung: <b>Label: isi</b>, tab-separated, CSV dengan judul kolom, atau JSON. Kolom yang dikenali akan diisi otomatis.</p><textarea spellcheck="false" placeholder="${scope==='company'?'Nama perusahaan: Renai Studio Identity\nTagline: Digital Identity\nFooter: TECHNOLOGY · RESEARCH':'Nama lengkap: Nama Pemegang\nJabatan: Chief Executive Officer\nNomor ID: RG-001\nTelepon pribadi: +62...'}"></textarea><div class="actions"><button type="button" data-paste-apply>ISI FORM OTOMATIS</button><button type="button" class="secondary" data-paste-clear>KOSONGKAN</button></div><p class="renai-v157-note" aria-live="polite">${title}</p>`;page.insertBefore(box,page.children[2]||null);box.addEventListener('click',e=>{if(e.target.closest('[data-paste-clear]')){box.querySelector('textarea').value='';return;}if(!e.target.closest('[data-paste-apply]'))return;const pairs=parsePaste(box.querySelector('textarea').value,scope);let count=0,unknown=[];pairs.forEach(([label,val])=>{const id=aliasMap[norm(label)]|| ( $(label)?label:null );if(id&&assign(id,val))count++;else if(label)unknown.push(label);});if(scope==='company'||pairs.some(p=>['renaiCompanyTwo','renaiCompanyThree'].includes(aliasMap[norm(p[0])]||p[0]))){$('renaiApplyCompanyStack')?.click();}box.querySelector('.renai-v157-note').textContent=`${count} kolom terisi.${unknown.length?' Tidak dikenali: '+unknown.join(', '):''}`;});}
addPasteBox('company','company','Data perusahaan akan mengisi kolom yang cocok.');addPasteBox('identity','identity','Data identitas akan mengisi kolom yang cocok.');
// Remove personal sample values from placeholders and make the QR payload user-defined.
$('nicknameInput')?.setAttribute('placeholder','Opsional — isi jika diperlukan');$('companyFooterInput')?.setAttribute('placeholder','Bidang usaha / unit bisnis');$('companySeriesInput')?.setAttribute('placeholder','Nama seri kartu');
const url=$('urlInput');if(url){url.type='text';url.placeholder='URL, vCard, email, nomor telepon, atau teks QR';const label=url.closest('.field')?.querySelector('label');if(label)label.textContent='Konten QR Code (bebas diedit pengguna)';}
// Make QR Code accept arbitrary user-provided payloads rather than URLs only.
try{const scripts=[...document.scripts].filter(s=>!s.src&&s.textContent.includes('function makeQR()'));if(scripts.length){const s=scripts[scripts.length-1];s.textContent=s.textContent.replace("try{new URL(target);if(!window.QRCode)throw new Error('library');", "try{if(!window.QRCode)throw new Error('library');");s.textContent=s.textContent.replace("const parsed=new URL(target);if(!['http:','https:'].includes(parsed.protocol))throw new Error('protocol');new QRCode(printQr,{text:parsed.href", "new QRCode(printQr,{text:target");}}
catch(e){console.warn('QR payload compatibility patch skipped',e);}
// QR changes are already wired to urlInput; force redraw on every keystroke.
url?.addEventListener('input',()=>{const refresh=$('refreshQR');if(refresh)refresh.click();});
// Home page: add app guide, version, quick routes, and explore all capabilities.
const home=pages?.querySelector('[data-page="home"]');if(home){const hero=home.querySelector('.renai-home-hero');if(hero){const p=hero.querySelector('p');if(p)p.textContent='Selamat datang di ruang kerja Renai Studio Identity. Buat identitas perusahaan, desain kartu PVC, kelola proyek, susun kartu bank dekoratif, dan ekspor hasil siap cetak dalam satu aplikasi.';const k=hero.querySelector('.renai-home-kicker');if(k)k.textContent='WELCOME · Renai Studio Identity DIGITAL IDENTITY SYSTEM';}const tiles=home.querySelector('.renai-home-grid');if(tiles){const entries=[['Bank Card Studio','Rancang tampilan kartu rekening dan kartu bank dekoratif.','bankcards'],['Pengaturan aplikasi','Tema, preferensi, dan penyimpanan.','settings'],['Tentang aplikasi','Fungsi, panduan, versi, dan informasi aplikasi.','about']];entries.forEach(([t,d,k])=>{const b=document.createElement('button');b.className='renai-home-tile';b.dataset.homePage=k;b.innerHTML=`<span class="tile-icon">✧</span><strong>${t}</strong><small>${d}</small>`;tiles.appendChild(b);});}}
makePage('bankcards','Bank Card Studio','Template kartu rekening dan kartu bank dekoratif.','<p class="renai-v157-note">Studio ini untuk merancang visual kartu dekoratif atau mockup. Jangan masukkan nomor rekening, nomor kartu pembayaran, CVV, PIN, atau data keuangan asli.</p><div class="renai-v157-template-grid" id="renaiV157BankGrid"></div><div class="field"><label>Nama tampilan kartu</label><input id="renaiBankHolder" maxlength="40" placeholder="Nama pemegang / nama brand"></div><div class="field"><label>Label kartu</label><input id="renaiBankLabel" maxlength="30" placeholder="PRIVATE BANKING · EXECUTIVE"></div><div class="field"><label>Nomor dekoratif (bukan nomor kartu asli)</label><input id="renaiBankDigits" maxlength="24" placeholder="••••  ••••  ••••  0000"></div><div class="actions"><button type="button" id="renaiBankApply">TERAPKAN KE PREVIEW</button><button type="button" class="secondary" id="renaiBankClear">LEPAS GAYA KARTU BANK</button></div>');
makePage('settings','Pengaturan website','Preferensi tampilan dan penyimpanan lokal.','<div class="field"><label for="renaiTheme">Tema tampilan</label><select id="renaiTheme"><option value="system">Ikuti sistem</option><option value="dark">Dark</option><option value="light">Light</option></select></div><div class="field"><label>Pengalaman website</label><p class="renai-v157-note">RENAI Identity Studio berjalan langsung melalui browser. Tidak memerlukan instalasi aplikasi atau cache offline khusus.</p></div><div class="field"><label>Privasi dan penyimpanan</label><p class="renai-v157-note">Data proyek, foto, logo, tanda tangan, dan aset disimpan pada perangkat ini. Ekspor backup proyek secara berkala sebelum mengganti perangkat atau membersihkan data browser.</p></div>');
makePage('about','Tentang Renai Studio Identity','Informasi aplikasi dan panduan penggunaan.','<div class="renai-v157-hero"><div class="eyebrow">Renai Studio Identity · APPLICATION PROFILE</div><h2>Identity Studio</h2><p>Perangkat desain untuk menyusun identitas perusahaan, kartu pegawai, kartu eksekutif, kartu multi-perusahaan, mockup kartu bank dekoratif, stiker, serta keluaran PNG, JPG, dan PDF.</p><p><b>Versi aplikasi: V1.1</b><br>Build: 2026.12 · Responsive Workspace</p></div><h3>Fungsi utama</h3><ul><li>Profil perusahaan dan data pemegang kartu.</li><li>Editor kartu depan dan belakang dengan pengaturan elemen.</li><li>Template kartu, Double Company, dan Triple Company.</li><li>QR Code dengan konten yang dapat diedit.</li><li>Sticker Studio dan Bank Card Studio untuk mockup visual.</li><li>Manajemen proyek lokal, ekspor gambar, dan cetak PDF.</li><li>Website statis yang berjalan langsung melalui browser.</li></ul><h3>Panduan cepat</h3><ol><li>Buka Beranda dan pilih fitur yang ingin digunakan.</li><li>Isi data satu per satu atau tempel data sekaligus pada panel Isi Otomatis.</li><li>Pilih template, periksa sisi depan dan belakang, lalu simpan proyek.</li><li>Ekspor PNG/JPG atau gunakan Cetak / Simpan PDF.</li></ol><p class="renai-v157-note">Aplikasi ini merupakan alat desain dan pengelolaan mockup identitas. Bukan penerbit kartu identitas resmi, layanan perbankan, atau pemroses pembayaran.</p>');
addNav('bankcards','Bank Card');addNav('settings','Pengaturan');addNav('about','Tentang');
// Add settings/about destinations to existing menu sheet.
const menu=document.querySelector('#renaiV156Menu .renai-menu-grid');if(menu){[['bankcards','▣ Bank Card Studio','Template kartu rekening dekoratif'],['settings','⚙ Pengaturan aplikasi','Tema dan preferensi'],['about','ⓘ Tentang aplikasi','Panduan dan versi V162']].forEach(([key,title,desc])=>{if(menu.querySelector(`[data-menu-page="${key}"]`))return;const b=document.createElement('button');b.dataset.menuPage=key;b.innerHTML=`${title}<span>${desc}</span>`;menu.appendChild(b);});}
// Rebuild phone navigation with the home destination in the center; all other pages remain in Menu.
if(bottom){bottom.innerHTML=`<button type="button" data-page="projects"><span class="nav-icon">▣</span><span class="nav-label">Proyek</span></button><button type="button" data-page="design"><span class="nav-icon">◇</span><span class="nav-label">Desain</span></button><button type="button" data-page="home" class="active"><span class="nav-icon">⌂</span><span class="nav-label">Beranda</span></button><button type="button" data-page="templates"><span class="nav-icon">▧</span><span class="nav-label">Template</span></button><button type="button" data-menu-open="1"><span class="nav-icon">☰</span><span class="nav-label">Menu</span></button>`;}
// Theme selection: system default is represented by no explicit theme attribute.
const themeSelect=$('renaiTheme');function setTheme(v){if(v==='system'){document.documentElement.removeAttribute('data-renai-theme');localStorage.setItem('renai-theme-v157','system');}else{document.documentElement.setAttribute('data-renai-theme',v);localStorage.setItem('renai-theme-v157',v);}if(themeSelect)themeSelect.value=v;}
setTheme(localStorage.getItem('renai-theme-v157')||'system');themeSelect?.addEventListener('change',e=>setTheme(e.target.value));
// Bank card design presets. Applied as independent CSS classes and saved in current card markup snapshot.
const bankPresets=[['obsidian','Obsidian Reserve','Black titanium · champagne gold','linear-gradient(120deg,#090b10,#323942)'],['royal','Royal Blue','Deep blue · platinum','linear-gradient(120deg,#07172c,#2870a7)'],['emerald','Emerald Private','Emerald · brushed silver','linear-gradient(120deg,#071a16,#1c775a)'],['ivory','Ivory Signature','Ivory · warm gold','linear-gradient(120deg,#f4f0e6,#b8aa91)']];const bankGrid=$('renaiV157BankGrid');let activeBank='obsidian';
bankPresets.forEach(([id,name,desc,bg])=>{const b=document.createElement('button');b.type='button';b.className='renai-v157-template';b.dataset.bank=id;b.innerHTML=`<div class="renai-v157-swatch" style="background:${bg}"></div><b>${name}</b><div class="renai-v157-note">${desc}</div>`;b.addEventListener('click',()=>{activeBank=id;bankGrid.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));});bankGrid?.appendChild(b);});
$('renaiBankApply')?.addEventListener('click',()=>{['frontCard','backCard'].forEach(id=>{const c=$(id);if(!c)return;[...c.classList].filter(x=>x.startsWith('renai-bank-')).forEach(x=>c.classList.remove(x));c.classList.add('renai-bank-'+activeBank);});const holder=$('renaiBankHolder')?.value.trim(),label=$('renaiBankLabel')?.value.trim(),digits=$('renaiBankDigits')?.value.trim();if(holder&&$('nameInput'))assign('nameInput',holder);if(label&&$('companySeriesInput'))assign('companySeriesInput',label);if(digits&&$('idInput'))assign('idInput',digits);window.renaiQueueProjectSave?.();window.dispatchEvent(new Event('renai:studio-change'));});
$('renaiBankClear')?.addEventListener('click',()=>{['frontCard','backCard'].forEach(id=>$(id)?.classList.remove('renai-bank-obsidian','renai-bank-royal','renai-bank-emerald','renai-bank-ivory'));window.renaiQueueProjectSave?.();});
// Website-only mode: legacy install/update controls are not part of this workspace.
// App version marker in document metadata.
document.title='Renai Studio Identity | V3.0.5';const versionMeta=document.querySelector('meta[name="theme-color"]');if(versionMeta)versionMeta.content='#080d18';
// Preserve project snapshot compatibility: new bank styling is stored in card className; company fields remain native inputs.
window.RENAI_STUDIO_VERSION='V1.2';
})();

;
/* ---- page-router ---- */
(()=>{
'use strict';
const map={company:'company',identity:'identity',appearance:'appearance',design:'design',export:'export',projects:'projects',privacy:'privacy',templates:'templates',stickers:'stickers',bankcards:'bankcards',settings:'settings',about:'about'};
function route(){const key=(location.hash||'').replace(/^#/, '').split(/[?&]/)[0];if(!key||!map[key])return;const target=document.querySelector(`.editor-nav [data-page="${map[key]}"]`)||document.querySelector(`.renai-bottom-nav [data-page="${map[key]}"]`);if(target)target.click();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(route,80),{once:true});else setTimeout(route,80);window.addEventListener('hashchange',route);
})();

;
/* ---- v1.1-performance ---- */
/* Renai Studio Identity V1.1 — precision controls, smooth editing and side-aware navigation. */
(()=>{'use strict';
const $=id=>document.getElementById(id);


/* Add tactile one-step controls to every range slider, including dynamically-created sliders. */
function enhanceRange(input){
 if(!input||input.dataset.renaiStepper==='1'||input.type!=='range')return;
 input.dataset.renaiStepper='1';
 const wrap=document.createElement('div');wrap.className='renai-range-control';
 const minus=document.createElement('button'),plus=document.createElement('button');
 minus.type=plus.type='button';minus.className=plus.className='renai-range-step';
 minus.textContent='−';plus.textContent='+';
 minus.setAttribute('aria-label','Kurangi satu langkah');plus.setAttribute('aria-label','Tambah satu langkah');
 minus.title='Kurangi satu langkah';plus.title='Tambah satu langkah';
 input.parentNode.insertBefore(wrap,input);wrap.append(minus,input,plus);
 const decimals=n=>{const s=String(n);return s.includes('.')?s.split('.')[1].length:0;};
 const stepOf=()=>{const st=input.getAttribute('step');return !st||st==='any'?1:Math.max(Number(st)||1,0.000001);};
 const move=delta=>{
  const step=stepOf(),precision=Math.min(5,Math.max(decimals(step),decimals(input.min),decimals(input.max)));
  const min=Number(input.min||0),max=Number(input.max||100);
  const next=Math.min(max,Math.max(min,Number((Number(input.value)+delta*step).toFixed(precision))));
  if(next===Number(input.value))return;
  input.value=String(next);input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));
  minus.disabled=next<=min;plus.disabled=next>=max;
 };
 minus.addEventListener('click',()=>move(-1));plus.addEventListener('click',()=>move(1));
 input.addEventListener('input',()=>{minus.disabled=Number(input.value)<=Number(input.min||0);plus.disabled=Number(input.value)>=Number(input.max||100);});
 minus.disabled=Number(input.value)<=Number(input.min||0);plus.disabled=Number(input.value)>=Number(input.max||100);
}
document.querySelectorAll('input[type="range"]').forEach(enhanceRange);
const sliderObserver=new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(node=>{
 if(node.nodeType!==1)return;if(node.matches?.('input[type="range"]'))enhanceRange(node);node.querySelectorAll?.('input[type="range"]').forEach(enhanceRange);
})));
sliderObserver.observe(document.body,{childList:true,subtree:true});

/* Side-aware preview: the object picker and side-specific controls follow the visible card. */
const sideTools=document.getElementById('renaiSideContext');
let activeSide=document.getElementById('backCard')?.classList.contains('hidden')===false?'back':'front';
const sideState=sideTools?.querySelector('.renai-side-state');
const sideAction=sideTools?.querySelector('.renai-side-action');
function routeToAppearance(){const nav=document.querySelector('.editor-nav [data-page="appearance"]');if(nav)nav.click();else document.querySelector('.editor-page[data-page="appearance"]')?.classList.add('active');
 const target=$('layoutTarget'),grid=$('renaiObjectGrid'),key=activeSide==='back'?'back-head':'identity';
 if(target){target.value=key;target.dispatchEvent(new Event('change',{bubbles:true}));}
 const pick=grid?.querySelector(`[data-object="${key}"]`);if(pick)pick.click();
 document.querySelector('.editor-page[data-page="appearance"]')?.scrollIntoView({behavior:'smooth',block:'start'});
}
sideAction?.addEventListener('click',routeToAppearance);
function applySide(side){
 activeSide=side==='back'?'back':'front';document.documentElement.dataset.activeCardSide=activeSide;
 if(sideState)sideState.textContent='MODE EDIT: '+(activeSide==='back'?'BELAKANG':'DEPAN');
 const grid=$('renaiObjectGrid');
 grid?.querySelectorAll('[data-object]').forEach(btn=>{
  const isBack=btn.dataset.object.startsWith('back-');
  const visible=activeSide==='back'?isBack:!isBack;
  btn.hidden=!visible;btn.style.display=visible?'':'none';btn.setAttribute('aria-hidden',String(!visible));
 });
 const sideFields={
  front:['frontFontScale','frontFontBrightness','frontBgBrightness','ownerNameFontScale'],
  back:['backFontScale','backFontBrightness','backBgBrightness']
 };
 Object.entries(sideFields).forEach(([key,ids])=>ids.forEach(id=>{
  const el=$(id),field=el?.closest('.field');if(field)field.hidden=key!==activeSide;
 }));
 const target=$('layoutTarget'),key=activeSide==='back'?'back-head':'identity';
 if(target&&[...target.options].some(o=>o.value===key))target.value=key;
 const defaultButton=grid?.querySelector(`[data-object="${key}"]`);
 if(defaultButton&&document.querySelector('.editor-page[data-page="appearance"]')?.classList.contains('active'))defaultButton.click();
}
document.getElementById('frontTab')?.addEventListener('click',()=>applySide('front'));
document.getElementById('backTab')?.addEventListener('click',()=>applySide('back'));
applySide(activeSide);

/* One-pixel keyboard movement for precise placement; Shift moves by 10 px. */
document.addEventListener('keydown',e=>{
 const el=document.querySelector('.v14-selected');if(!el||!el.isConnected||e.altKey||e.ctrlKey||e.metaKey)return;
 if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)||document.activeElement?.isContentEditable)return;
 const delta=e.shiftKey?10:1;let dx=0,dy=0;
 if(e.key==='ArrowLeft')dx=-delta;else if(e.key==='ArrowRight')dx=delta;else if(e.key==='ArrowUp')dy=-delta;else if(e.key==='ArrowDown')dy=delta;else return;
 e.preventDefault();let v={};try{v=JSON.parse(el.dataset.v14||'{}')}catch(_){}
 v.x=(Number(v.x)||0)+dx;v.y=(Number(v.y)||0)+dy;el.dataset.v14=JSON.stringify(v);el.style.translate=`${v.x}px ${v.y}px`;
 const x=$('v14X'),y=$('v14Y');if(x)x.value=v.x;if(y)y.value=v.y;
 clearTimeout(window.__renaiNudgeHistoryTimer);window.__renaiNudgeHistoryTimer=setTimeout(()=>{document.getElementById('v14Save')?.click();},500);
});

/* Quick alignment actions use the selected element's real geometry, then save as one edit. */
function addAlignmentTools(){
 const x=$('v14X');if(!x||$('renaiAlignmentTools'))return;
 const section=x.closest('.v14-section')||x.parentElement.parentElement;
 const tools=document.createElement('div');tools.id='renaiAlignmentTools';tools.className='renai-align-tools';
 tools.innerHTML='<span>Perataan cepat</span><button type="button" data-align="x">TENGAH HORIZONTAL</button><button type="button" data-align="y">TENGAH VERTIKAL</button>';
 section.appendChild(tools);
 tools.addEventListener('click',e=>{
  const b=e.target.closest('[data-align]'),el=document.querySelector('.v14-selected');if(!b||!el)return;
  const card=el.closest('.card');if(!card)return;
  const cr=card.getBoundingClientRect(),er=el.getBoundingClientRect();
  let v={};try{v=JSON.parse(el.dataset.v14||'{}')}catch(_){}
  if(b.dataset.align==='x')v.x=(Number(v.x)||0)+(cr.left+cr.width/2-(er.left+er.width/2))*card.clientWidth/Math.max(1,cr.width);
  else v.y=(Number(v.y)||0)+(cr.top+cr.height/2-(er.top+er.height/2))*card.clientHeight/Math.max(1,cr.height);
  v.x=Math.round(v.x||0);v.y=Math.round(v.y||0);el.dataset.v14=JSON.stringify(v);el.style.translate=`${v.x}px ${v.y}px`;
  if($('v14X'))$('v14X').value=v.x;if($('v14Y'))$('v14Y').value=v.y;
  document.getElementById('v14Save')?.click();
 });
}
addAlignmentTools();
window.addEventListener('load',addAlignmentTools,{once:true});
window.RENAI_V11_PERFORMANCE=true;
})();
;
/* ---- v1.2-workflow ---- */
/* Renai Studio Identity V1.2 — project-centric workflow, independent footer and universal object actions. */
(()=>{'use strict';
const $=id=>document.getElementById(id);

let activeSide='front',footerMode='split',exitPending=false;
const footer=$('frontCard')?.querySelector('.front-foot');
const footerButtons=[...document.querySelectorAll('[data-footer-mode]')];
function setFooterMode(mode){
 footerMode=mode==='combined'?'combined':'split';
 if(footer){footer.dataset.footerMode=footerMode;footer.classList.toggle('renai-footer-combined',footerMode==='combined');}
 footerButtons.forEach(b=>b.classList.toggle('active',b.dataset.footerMode===footerMode));
 const hint=$('renaiFooterMode')?.querySelector('span');
 if(hint)hint.textContent=footerMode==='split'?'Footer kiri dan kanan dapat dipilih serta diedit sendiri-sendiri.':'Footer dipilih sebagai satu kelompok; teks kiri dan kanan tetap tersimpan terpisah.';
}
footerButtons.forEach(b=>b.addEventListener('click',()=>{
 if(activeSide!=='front'){$('frontTab')?.click();setSide('front');}
 setFooterMode(b.dataset.footerMode);
 const target=b.dataset.footerMode==='combined'?'front-foot':'front-footer-left';
 $('layoutTarget')?.value && ($('layoutTarget').value=target);
 const btn=document.querySelector(`#renaiObjectGrid [data-object="${target}"]`);btn?.click();
}));
setFooterMode('split');

const objectTargets={
 'front-footer-left':'frontFooterText','front-footer-right':'frontSeriesText',
 'front-name':'frontName','front-nickname':'frontNickname','front-role':'frontRole',
 'front-birthdate':'frontBirthDate','front-status-text':'frontStatus','front-phone-text':'frontPhone',
 'front-company-name':'frontCompanyName','front-company-tagline':'frontCompanyTagline',
 'back-company-name-text':'backCompanyName','back-address-text':'backAddress',
 'back-validity-text':'backValidity','back-return-text':'backReturnNote',
 'back-legal-title-text':'backLegalTitle','back-qr-caption':'__qr-caption__',
 'front-status':'frontStatus','back-status':'backStatus','phone':'frontPhone','birth-date':'frontBirthDate',
 'back-address':'backAddress','back-validity':'backValidity','back-emblem':'backEmblemSlot',
 'logo':'__logo__','seal-wrap':'__seal__','back-code':'backId','qr-box':'qr'
};
const grid=$('renaiObjectGrid');
grid?.addEventListener('click',e=>{
 const b=e.target.closest('[data-object]');if(!b)return;
 const id=objectTargets[b.dataset.object];if(!id)return;
 const el=id==='__logo__'?document.querySelector('#frontCard .logo:not(.hidden),#frontCard .logo-fallback:not(.hidden)'):id==='__seal__'?document.querySelector('#frontCard .seal-wrap'):id==='__qr-caption__'?document.querySelector('#backCard .qr-caption'):id==='backEmblemSlot'?document.querySelector('#backCard .emblem-slot'):($(id)||document.querySelector('#backCard .qr-box'));
 if(el)el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window}));
});
function setSide(side){
 activeSide=side==='back'?'back':'front';
 document.documentElement.dataset.activeCardSide=activeSide;
 const status=$('renaiSideContextLabel');if(status)status.textContent=activeSide==='back'?'BELAKANG':'DEPAN';
 grid?.querySelectorAll('[data-object]').forEach(b=>{
  const isBack=b.dataset.object.startsWith('back-');
  const show=activeSide==='back'?isBack:!isBack;
  b.hidden=!show;b.style.display=show?'':'none';b.setAttribute('aria-hidden',String(!show));
 });
 const target=activeSide==='back'?'back-head':'identity';
 const select=$('layoutTarget');if(select&&[...select.options].some(o=>o.value===target))select.value=target;
 const navButton=grid?.querySelector(`[data-object="${target}"]`);if(navButton)navButton.click();
}
$('frontTab')?.addEventListener('click',()=>setTimeout(()=>setSide('front'),0));
$('backTab')?.addEventListener('click',()=>setTimeout(()=>setSide('back'),0));
setSide($('backCard')&&!$('backCard').classList.contains('hidden')?'back':'front');

/* Add a small side label to the preview header. */
const tabs=document.querySelector('.preview-top .tabs');
if(tabs&&!$('renaiSideContextLabel')){const tag=document.createElement('span');tag.id='renaiSideContextLabel';tag.className='renai-side-pill';tag.textContent='DEPAN';tabs.appendChild(tag);setSide(activeSide);}

/* Keep the project manager separate from the editor and await a real IndexedDB save before leaving. */
const projectName=$('renaiCurrentProjectName'),saveLabel=$('renaiCurrentProjectSave');
function updateProjectBar(){
 const name=$('projectName')?.value||sessionStorage.getItem('renai-v12-project-name')||'Proyek baru';
 if(projectName)projectName.textContent=name;
 const statusText=$('projectStatus')?.textContent||'Autosave aktif';
 if(saveLabel)saveLabel.textContent=statusText;
}
async function readyProject(){
 try{await window.renaiProjectReady;}catch(_){}
 updateProjectBar();
 const n=$('projectName')?.value;if(n)sessionStorage.setItem('renai-v12-project-name',n);
}
readyProject();
$('projectName')?.addEventListener('input',()=>{sessionStorage.setItem('renai-v12-project-name',$('projectName').value);updateProjectBar();});
const projectStatus=$('projectStatus');
if(projectStatus&&saveLabel)new MutationObserver(updateProjectBar).observe(projectStatus,{childList:true,characterData:true,subtree:true});
$('renaiSaveNow')?.addEventListener('click',async()=>{
 const b=$('renaiSaveNow');b.disabled=true;b.textContent='MENYIMPAN…';
 try{await window.renaiSaveProject();updateProjectBar();b.textContent='TERSIMPAN';}
 catch(e){b.textContent='GAGAL';if(saveLabel)saveLabel.textContent='Gagal menyimpan. Coba lagi.';}
 finally{setTimeout(()=>{b.disabled=false;b.textContent='SIMPAN';},1100);}
});
async function goProjects(url){
 if(exitPending)return;exitPending=true;
 try{
  if(window.renaiFlushProjectSave)await window.renaiFlushProjectSave();
  else if($('saveProjectBtn'))$('saveProjectBtn').click();
  /* The awaited project flush above is the authoritative save; avoid a second unawaited save. */
  location.assign(url);
 }catch(e){exitPending=false;alert('Proyek belum berhasil disimpan. Periksa ruang penyimpanan lalu coba lagi.');}
}
document.addEventListener('click',e=>{
 const a=e.target.closest?.('a[data-project-hub]');
 const projectButton=e.target.closest?.('[data-page="projects"],[data-home-page="projects"],[data-menu-page="projects"]');
 const newButton=e.target.closest?.('[data-home-action="new"]');
 if(!a&&!projectButton&&!newButton)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(newButton)goProjects('./projects.html?new=1');
 else goProjects(a?.href||'./projects.html');
},true);
window.addEventListener('pagehide',()=>{if(window.renaiFlushProjectSave)window.renaiFlushProjectSave().catch(()=>{});});
window.RENAI_V12_WORKFLOW=true;
})();