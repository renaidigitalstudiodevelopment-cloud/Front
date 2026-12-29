/* ---- v1.3-navigation ---- */
/* Renai Studio Identity V1.3.1.1 — single owner for editor exit navigation. */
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
;
/* ---- v1.3.1-editor-navigation ---- */
/* Renai Studio Identity V1.3.4 — Android category routing and nested-scroll correction. */
(()=>{'use strict';
const nav=document.querySelector('[data-renai-editor-nav]');
const desktopNav=document.querySelector('.editor-nav');
const scroller=document.querySelector('.editor-pages');
if(!nav)return;
const map={appearance:'appearance',identity:'identity',assets:'design',design:'design'};
let current='identity';
function setActive(key){
 current=key;
 nav.querySelectorAll('[data-editor-category]').forEach(b=>{
  const active=b.dataset.editorCategory===key;
  b.classList.toggle('active',active);
  b.setAttribute('aria-current',active?'page':'false');
 });
}
function activate(key){
 const targetKey=map[key]||'identity';
 const targetBtn=desktopNav?.querySelector(`.editor-nav-btn[data-page="${targetKey}"]`);
 if(targetBtn) targetBtn.click();
 else {
  document.querySelectorAll('.editor-page').forEach(p=>p.classList.toggle('active',p.dataset.page===targetKey));
  desktopNav?.querySelectorAll('.editor-nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.page===targetKey));
 }
 setActive(key);
 if(key==='assets'){
  const page=document.querySelector('.editor-page[data-page="design"]');
  const heading=[...(page?.querySelectorAll('h2,h3,h4,strong')||[])].find(el=>/^\s*design assets\s*$/i.test(el.textContent||'') || /^\s*aset desain\s*$/i.test(el.textContent||''));
  if(scroller && heading){
   requestAnimationFrame(()=>{
    const top=heading.getBoundingClientRect().top-scroller.getBoundingClientRect().top+scroller.scrollTop;
    scroller.scrollTo({top:Math.max(0,top-12),behavior:'auto'});
   });
  }
 } else if(key==='design' && scroller){
  scroller.scrollTo({top:0,behavior:'auto'});
 }
}
nav.addEventListener('click',e=>{
 const b=e.target.closest('[data-editor-category]');
 if(b) activate(b.dataset.editorCategory);
});
desktopNav?.addEventListener('click',e=>{
 const b=e.target.closest('[data-page]');
 if(!b)return;
 const page=b.dataset.page;
 if(page==='design')setActive('design');
 else if(page==='appearance')setActive('appearance');
 else if(page==='identity'||page==='company')setActive('identity');
});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-open-editor-page]');
 if(!b)return;
 const key=b.dataset.openEditorPage;
 const target=desktopNav?.querySelector(`.editor-nav-btn[data-page="${key}"]`);
 if(target){
  target.click();
  requestAnimationFrame(()=>scroller?.scrollTo({top:0,behavior:'auto'}));
  setActive('identity');
 }
});
function start(){activate('identity');}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
window.RENAI_V131_EDITOR_NAV={activate,get active(){return current;}};
})();
;
/* ---- v1.3.9-live-preview-reset ---- */
/* Renai Studio Identity V1.3.9
 * One-time live-preview normalization: neutral transforms, consistent photo
 * fitting, and clean baseline typography. Identity data and media are kept.
 */
(function () {
  'use strict';
  const TRANSFORM_KEY = 'renai-v132-object-transform';
  const TYPOGRAPHY_KEY = 'renai-v133-typography';
  const $ = (id) => document.getElementById(id);
  const baseLayout = (source) => {
    const result = {};
    if (source && typeof source === 'object' && !Array.isArray(source)) {
      Object.keys(source).forEach((key) => {
        const current = source[key] && typeof source[key] === 'object' ? source[key] : {};
        result[key] = { ...current, x: 0, y: 0, scale: 100, fontScale: 100 };
        ['width', 'height', 'opacity', 'letterSpacing', 'weight', 'color', 'align', 'hidden', 'locked'].forEach((prop) => delete result[key][prop]);
      });
    }
    return result;
  };
  const readStoredLayout = () => {
    try { return JSON.parse(localStorage.getItem(TRANSFORM_KEY) || '{}') || {}; }
    catch (_) { return {}; }
  };
  const applyOriginal = window.renaiApplyObjectLayout;
  const readOriginal = window.renaiReadObjectLayout;
  if (typeof applyOriginal === 'function') {
    window.renaiApplyObjectLayout = (next) => applyOriginal(baseLayout(next));
  }
  if (typeof readOriginal === 'function') {
    window.renaiReadObjectLayout = () => baseLayout(readOriginal());
  }

  function setRange(id, value) {
    const input = $(id);
    if (!input) return;
    input.value = String(value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    const output = $(id + 'Value');
    if (output) output.textContent = (id.includes('X') || id.includes('Y')) ? value + ' px' : value + '%';
  }

  function clearAdvancedOverrides() {
    ['frontCard', 'backCard'].forEach((id) => {
      const card = $(id);
      if (!card) return;
      [card, ...card.querySelectorAll('*')].forEach((el) => {
        if (el.hasAttribute('data-v14')) {
          ['translate', 'rotate', 'scale', 'width', 'height', 'font-size', 'font-weight', 'letter-spacing', 'line-height', 'opacity', 'filter', 'text-shadow', 'font-family', 'font-style', 'text-align', 'text-decoration', 'border-width', 'border-color', 'padding', 'object-fit'].forEach((prop) => el.style.removeProperty(prop));
          delete el.dataset.v14;
          delete el.dataset.v14Locked;
        } else {
          el.style.removeProperty('translate');
          el.style.removeProperty('rotate');
        }
        el.classList.remove('v14-selected', 'renai-object-selected');
      });
    });
  }

  async function normalizeActivePreview() {
    const normalized = baseLayout(readStoredLayout());
    try { localStorage.setItem(TRANSFORM_KEY, JSON.stringify(normalized)); } catch (_) {}
    try { localStorage.setItem(TYPOGRAPHY_KEY, JSON.stringify({ frontFontScale: 100, backFontScale: 100, ownerNameFontScale: 100, frontFontBrightness: 100, backFontBrightness: 100 })); } catch (_) {}

    clearAdvancedOverrides();
    if (typeof window.renaiApplyObjectLayout === 'function') window.renaiApplyObjectLayout(normalized);

    // Neutral values are the baseline for every front/back object and both card faces.
    ['layoutFontScale', 'layoutScale'].forEach((id) => setRange(id, 100));
    ['layoutX', 'layoutY'].forEach((id) => setRange(id, 0));
    ['frontFontScale', 'backFontScale', 'ownerNameFontScale', 'frontFontBrightness', 'backFontBrightness'].forEach((id) => setRange(id, 100));
    ['frontBgBrightness', 'backBgBrightness'].forEach((id) => setRange(id, 72));

    if (typeof window.renaiApplyProjectExtra === 'function') window.renaiApplyProjectExtra();
    if (typeof window.renaiReadObjectLayout === 'function') {
      try { localStorage.setItem(TRANSFORM_KEY, JSON.stringify(window.renaiReadObjectLayout())); } catch (_) {}
    }
    if (typeof window.renaiFlushProjectSave === 'function') {
      try { await window.renaiFlushProjectSave(); } catch (error) { console.warn('Live preview baseline save deferred:', error); }
    }
    document.documentElement.dataset.renaiPreviewBaseline = '1';
  }

  const priorReady = window.renaiProjectReady || Promise.resolve();
  window.renaiProjectReady = Promise.resolve(priorReady)
    .then(normalizeActivePreview)
    .catch((error) => { console.error('Live preview normalization failed:', error); });
})();

;
/* ---- v1.4.0-restoration ---- */
/* Renai Studio Identity V1.4.0 — navigation, templates, export and storage restoration. */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const editorNav = document.querySelector('.editor-nav');
  const oldNav = document.querySelector('[data-renai-editor-nav]');
  if (oldNav) {
    const nav = document.createElement('nav');
    nav.id = 'renaiPrimaryNav';
    nav.className = 'renai-editor-bottom-nav renai-primary-nav';
    nav.setAttribute('aria-label', 'Navigasi utama editor');
    nav.innerHTML = `
      <button type="button" data-route="appearance"><span class="nav-icon">◉</span><span class="nav-label">Tampilan</span></button>
      <button type="button" data-route="identity"><span class="nav-icon">☷</span><span class="nav-label">Atur</span></button>
      <button type="button" data-route="design"><span class="nav-icon">◇</span><span class="nav-label">Desain</span></button>
      <button type="button" data-route="templates"><span class="nav-icon">▧</span><span class="nav-label">Template</span></button>
      <button type="button" data-route="export"><span class="nav-icon">▤</span><span class="nav-label">Cetak</span></button>
      <button type="button" data-route="menu"><span class="nav-icon">☰</span><span class="nav-label">Menu</span></button>`;
    oldNav.replaceWith(nav);

    const menu = document.createElement('div');
    menu.className = 'renai-restored-menu';
    menu.id = 'renaiRestoredMenu';
    menu.innerHTML = `<section class="renai-restored-menu-card" role="dialog" aria-modal="true" aria-label="Menu aplikasi">
      <header><strong>Renai Studio Identity · MENU UTAMA</strong><button type="button" data-close-menu aria-label="Tutup menu">✕</button></header>
      <div class="renai-restored-menu-grid">
        <button data-menu-route="home">⌂ <span>Beranda</span></button>
        <button data-menu-route="company">▦ <span>Perusahaan</span></button>
        <button data-menu-route="identity">♙ <span>Data identitas</span></button>
        <button data-menu-route="templates">▧ <span>Template kartu</span></button>
        <button data-menu-route="stickers">✦ <span>Sticker Studio</span></button>
        <button data-menu-route="bankcards">▣ <span>Bank Card Studio</span></button>
        <button data-menu-route="export">▤ <span>Cetak & ekspor</span></button>
        <button data-menu-route="projects">▤ <span>Manajemen proyek</span></button>
        <button data-menu-route="settings">⚙ <span>Pengaturan aplikasi</span></button>
        <button data-menu-route="privacy">⌑ <span>Keamanan data</span></button>
        <button data-menu-route="design">◇ <span>Desain & aset</span></button>
        <button data-menu-route="about">ⓘ <span>Tentang aplikasi</span></button>
      </div>
    </section>`;
    document.body.appendChild(menu);

    function setActive(key) {
      nav.querySelectorAll('[data-route]').forEach((b) => b.classList.toggle('active', b.dataset.route === key));
    }
    function go(key) {
      menu.classList.remove('open');
      if (key === 'settings') { location.href = './settings.html'; return; }
      if (key === 'projects') { location.href = './projects.html'; return; }
      const target = editorNav?.querySelector(`.editor-nav-btn[data-page="${key}"]`);
      if (target) target.click();
      else {
        document.querySelectorAll('.editor-page').forEach((p) => p.classList.toggle('active', p.dataset.page === key));
        editorNav?.querySelectorAll('[data-page]').forEach((b) => b.classList.toggle('active', b.dataset.page === key));
      }
      setActive(key);
      const scroller = document.querySelector('.editor-pages');
      if (scroller) scroller.scrollTo({ top: 0, behavior: 'smooth' });
    }
    nav.addEventListener('click', (e) => {
      const b = e.target.closest('[data-route]');
      if (!b) return;
      if (b.dataset.route === 'menu') menu.classList.add('open');
      else go(b.dataset.route);
    });
    menu.addEventListener('click', (e) => {
      if (e.target === menu || e.target.closest('[data-close-menu]')) { menu.classList.remove('open'); return; }
      const b = e.target.closest('[data-menu-route]');
      if (b) go(b.dataset.menuRoute);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') menu.classList.remove('open'); });
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-home-page]');
      if (b) go(b.dataset.homePage);
    });
    const activePage = document.querySelector('.editor-page.active')?.dataset.page || 'appearance';
    setActive(activePage === 'company' ? 'identity' : activePage);
  }

  // Add a true application settings center to the standalone settings page.

  // Restore the available high-resolution export choices without changing print dimensions.
  const resolution = $('v14Resolution');
  if (resolution && !resolution.dataset.v140Options) {
    resolution.innerHTML = '<option value="1080">Full HD · 1080 px sisi panjang</option><option value="1920">2K · 1920 px sisi panjang</option><option value="3840" selected>4K UHD · 3840 px sisi panjang</option><option value="4044">Resolusi cetak · 4044 px sisi panjang</option>';
    resolution.dataset.v140Options = '1';
  }
  // Avoid duplicate IDs for the undo/redo controls in the export panel.
  const printUndo = $('renaiPrintStudio')?.querySelector('#v14Undo');
  const printRedo = $('renaiPrintStudio')?.querySelector('#v14Redo');
  printUndo?.remove(); printRedo?.remove();
})();

;
/* ---- v1.4.1-storage-photo-ratios ---- */
/* Renai Studio Identity V1.4.1 — profile photo ratio presets + safe IndexedDB diagnostics. */
(() => {
  'use strict';
  const select = document.getElementById('renaiPhotoRatio');
  const frame = document.querySelector('#frontCard .portrait-wrap');
  const photo = document.getElementById('portrait');
  if (!select || !frame) return;
  const KEY = 'renai-photo-ratio-v141';
  const presets = {
    '3 / 4': '3 / 4', '2 / 3': '2 / 3', '1 / 1': '1 / 1',
    '4 / 5': '4 / 5', '3 / 2': '3 / 2', '16 / 9': '16 / 9'
  };
  function apply(value) {
    if (value === 'original') {
      const applyOriginal = () => {
        if (!photo || !photo.naturalWidth || !photo.naturalHeight) return;
        frame.style.setProperty('--renai-portrait-ratio', `${photo.naturalWidth} / ${photo.naturalHeight}`);
      };
      if (photo?.complete) applyOriginal();
      else photo?.addEventListener('load', applyOriginal, { once:true });
    } else {
      frame.style.setProperty('--renai-portrait-ratio', presets[value] || '3 / 4');
    }
    try { localStorage.setItem(KEY, value); } catch (_) {}
  }
  let saved = '3 / 4';
  try { saved = localStorage.getItem(KEY) || saved; } catch (_) {}
  if (![...Object.keys(presets), 'original'].includes(saved)) saved = '3 / 4';
  select.value = saved;
  apply(saved);
  select.addEventListener('change', () => apply(select.value));
  photo?.addEventListener('load', () => { if (select.value === 'original') apply('original'); });
})();

;
/* ---- v1.4.2-template-layout-navigation ---- */
/* Renai Studio Identity V1.4.2 — fix real photo-frame geometry, template presets and navigation routes. */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const select = $('renaiPhotoRatio');
  const card = $('frontCard');
  const frame = card?.querySelector('.portrait-wrap');
  const photo = $('portrait');
  if (!card || !frame) return;

  const ratioPresets = {
    '3 / 4':'3 / 4','2 / 3':'2 / 3','1 / 1':'1 / 1',
    '4 / 5':'4 / 5','3 / 2':'3 / 2','16 / 9':'16 / 9',
    '5 / 7':'5 / 7','2 / 3 landscape':'3 / 2'
  };
  const templateProfiles = {
    '01':{ratio:'3 / 4',name:'Executive Signature',desc:'Foto potret di kiri, identitas utama di kanan.'},
    '02':{ratio:'1 / 1',name:'Corporate Tech',desc:'Foto kotak dengan panel identitas digital.'},
    '03':{ratio:'3 / 4',name:'Royal Violet',desc:'Foto bulat di tengah dengan identitas terpusat.'},
    '04':{ratio:'2 / 3',name:'Green Holdings',desc:'Foto potret di sisi kanan, identitas di kiri.'},
    '05':{ratio:'4 / 5',name:'Ivory Minimal',desc:'Komposisi minimalis dengan foto tegak.'},
    '06':{ratio:'3 / 4',name:'Blue Authority',desc:'Foto besar di kiri dengan garis institusional.'},
    '07':{ratio:'2 / 3',name:'Copper Prestige',desc:'Foto tegak berbingkai tembaga.'},
    '08':{ratio:'1 / 1',name:'Graphite Industrial',desc:'Foto kotak di kanan, informasi di kiri.'},
    '09':{ratio:'3 / 4',name:'Double Company',desc:'Foto kiri dan ruang identitas dua perusahaan.'},
    '10':{ratio:'4 / 5',name:'Triple Company',desc:'Foto tengah dan susunan identitas bertingkat.'}
  };
  const key = 'renai-photo-ratio-v142';
  function ensureOptions() {
    if (!select) return;
    const options = [
      ['3 / 4','Pas foto KTP / identitas · 3:4'],
      ['2 / 3','Pas foto 2×3 / 4×6 · 2:3'],
      ['1 / 1','Kotak · 1:1'],
      ['4 / 5','Potret · 4:5'],
      ['5 / 7','Pas foto formal · 5:7'],
      ['3 / 2','Lanskap · 3:2'],
      ['16 / 9','Lebar · 16:9'],
      ['original','Ikuti rasio foto asli']
    ];
    select.innerHTML = options.map(([v,l]) => `<option value="${v}">${l}</option>`).join('');
  }
  ensureOptions();

  function applyRatio(value, persist=true) {
    const safe = ratioPresets[value] || (value === 'original' ? 'original' : '3 / 4');
    if (safe === 'original') {
      const setOriginal = () => {
        if (photo?.naturalWidth && photo?.naturalHeight) {
          frame.style.setProperty('--renai-portrait-ratio', `${photo.naturalWidth} / ${photo.naturalHeight}`);
        }
      };
      if (photo?.complete) setOriginal();
      else photo?.addEventListener('load', setOriginal, {once:true});
    } else {
      frame.style.setProperty('--renai-portrait-ratio', safe);
    }
    frame.dataset.photoRatio = safe;
    if (select && select.value !== safe) select.value = safe;
    if (persist) {
      try { localStorage.setItem(key, safe); } catch (_) {}
    }
  }
  let hasSavedRatio = false;
  function applyTemplateProfile(id, forceRatio=true) {
    const profile = templateProfiles[id];
    if (!profile) return;
    if (forceRatio || !hasSavedRatio) applyRatio(profile.ratio);
    let note = $('renaiV142TemplateNote');
    const templatePage = document.querySelector('.editor-page[data-page="templates"]');
    if (templatePage) {
      if (!note) {
        note = document.createElement('div');
        note.id = 'renaiV142TemplateNote';
        note.className = 'renai-v142-template-note';
        $('renaiV155Templates')?.after(note);
      }
      if (note) note.innerHTML = `<strong>Template aktif: ${profile.name}</strong>${profile.desc} Rasio foto profil otomatis diatur ke ${profile.ratio.replace(' / ', ':')}. Kamu masih bisa mengubahnya manual di bagian Perusahaan.`;
    }
  }
  if (select) {
    let saved = null;
    try { saved = localStorage.getItem(key); } catch (_) {}
    hasSavedRatio = !!saved;
    const initialTemplate = card.dataset.renaiTemplate || '01';
    applyRatio(saved && (ratioPresets[saved] || saved === 'original') ? saved : (templateProfiles[initialTemplate]?.ratio || '3 / 4'), false);
    select.addEventListener('change', () => applyRatio(select.value));
  }

  // Template engine updates data-renai-template on each card; observe it so
  // every selected design receives its own photo-frame ratio automatically.
  let currentTemplate = card.dataset.renaiTemplate || '01';
  applyTemplateProfile(currentTemplate, !hasSavedRatio);
  const observer = new MutationObserver(() => {
    const next = card.dataset.renaiTemplate;
    if (next && next !== currentTemplate) {
      currentTemplate = next;
      applyTemplateProfile(next, true);
    }
  });
  observer.observe(card, {attributes:true,attributeFilter:['data-renai-template']});

  // Keep the chosen crop ratio after photo uploads and when projects restore.
  photo?.addEventListener('load', () => {
    if (select?.value === 'original') applyRatio('original');
  });

  // Fix menu destinations that previously had no corresponding editor page.
  const menu = $('renaiRestoredMenu');
  menu?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-menu-route]');
    if (!button) return;
    const destinations = {
      home:'../index.html',
      bankcards:'./bank-card.html',
      about:'./about.html'
    };
    const destination = destinations[button.dataset.menuRoute];
    if (destination) {
      event.preventDefault();
      event.stopImmediatePropagation();
      location.href = destination;
    }
  }, true);

  // Explain the editor workflow once, without covering the card preview.
  const pages = document.querySelector('.editor-pages');
  const intro = pages?.querySelector('.editor-page[data-page="appearance"]');
  if (intro && !intro.querySelector('.renai-v142-guide')) {
    const guide = document.createElement('div');
    guide.className = 'renai-v142-guide';
    guide.innerHTML = '<strong>Alur kerja editor</strong>1. Perusahaan & data identitas → 2. Tampilan foto dan elemen → 3. Desain serta aset → 4. Template → 5. Cetak / ekspor. Perubahan dapat disimpan melalui tombol SIMPAN di bagian atas.';
    const first = intro.querySelector('.page-intro');
    first?.after(guide);
  }
  const nav = $('renaiPrimaryNav');
  nav?.querySelectorAll('[data-route]').forEach((button) => {
    const labels = {appearance:'Tampilan',identity:'Data',design:'Desain',templates:'Template',export:'Cetak',menu:'Menu'};
    const label = labels[button.dataset.route];
    if (label) {
      const span = button.querySelector('.nav-label');
      if (span) span.textContent = label;
      button.setAttribute('aria-label', label);
      button.title = label;
    }
  });

  // Template gallery deep-links now select the exact requested template.
  function applyRequestedTemplate() {
    const match = (location.hash || '').match(/[?&]template=(\d{2})/);
    if (!match) return;
    const id = match[1];
    const target = document.querySelector(`#renaiV155Templates [data-template="${id}"]`);
    if (target) {
      target.click();
      document.querySelector('.editor-page[data-page="templates"]')?.scrollIntoView({behavior:'smooth',block:'start'});
    }
  }
  window.addEventListener('load', () => setTimeout(applyRequestedTemplate, 350), {once:true});
  window.addEventListener('hashchange', () => setTimeout(applyRequestedTemplate, 100));
})();

;
/* ---- v1.4.2-card-proportions ---- */
/* RENAI V1.4.2 physical card geometry contract.
   All internal sizing is expressed against the card container, never the device viewport. */
(()=>{'use strict';
 const W=85.60,H=53.98,R=W/H;
 const cards=['frontCard','backCard'].map(id=>document.getElementById(id)).filter(Boolean);
 const apply=()=>{
  cards.forEach(card=>{
   card.style.setProperty('--renai-card-width-mm',`${W}mm`);
   card.style.setProperty('--renai-card-height-mm',`${H}mm`);
   card.style.setProperty('--renai-card-ratio',`${W} / ${H}`);
   card.dataset.physicalWidthMm=String(W);
   card.dataset.physicalHeightMm=String(H);
   card.dataset.physicalAspectRatio=R.toFixed(6);
   if(!card.classList.contains('card-vertical')){
    card.style.setProperty('--renai-card-layout-ratio',`${W} / ${H}`);
   }else{
    card.style.setProperty('--renai-card-layout-ratio',`${H} / ${W}`);
   }
  });
 };
 apply();
 const observer=new MutationObserver(apply);
 cards.forEach(card=>observer.observe(card,{attributes:true,attributeFilter:['class']}));
 window.addEventListener('beforeprint',apply);
})();

;
/* ---- v1.4.3-legibility-overhaul ---- */
/* RENAI V1.4.3 — reinforce the CR80 sizing contract without touching saved content. */
(()=>{'use strict';
 const W=85.60,H=53.98,R=W/H;
 const ids=['frontCard','backCard'];
 const apply=()=>ids.map(id=>document.getElementById(id)).filter(Boolean).forEach(card=>{
  card.style.setProperty('--renai-card-width-mm',W+'mm');
  card.style.setProperty('--renai-card-height-mm',H+'mm');
  card.style.setProperty('--renai-card-ratio',W+' / '+H);
  card.dataset.renaiCardStandard='CR80-85.60x53.98';
  card.dataset.physicalAspectRatio=R.toFixed(6);
 });
 apply();
 const root=document.getElementById('workspace')||document.body;
 new MutationObserver(apply).observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
 window.addEventListener('beforeprint',apply);
})();

;
/* ---- v1.4.7-live-overview-repair ---- */
/* RENAI V1.4.7 — Live Overview side state repair.
   Keeps the selected front/back side authoritative even when project snapshots
   replace the card DOM and restore stale visibility classes. */
(()=>{
 'use strict';
 const stage=document.querySelector('main.preview .stage');
 const frontTab=document.getElementById('frontTab'),backTab=document.getElementById('backTab');
 if(!stage||!document.getElementById('frontCard')||!document.getElementById('backCard')||!frontTab||!backTab)return;
 const active=()=>backTab.classList.contains('active')?'back':'front';
 const sync=(side=active())=>{
  stage.dataset.activeSide=side;
  const isFront=side==='front';
  const front=document.getElementById('frontCard'),back=document.getElementById('backCard');
  if(!front||!back)return;
  front.classList.toggle('hidden',!isFront);
  back.classList.toggle('hidden',isFront);
  frontTab.classList.toggle('active',isFront);
  backTab.classList.toggle('active',!isFront);
  frontTab.classList.toggle('secondary',!isFront);
  backTab.classList.toggle('secondary',isFront);
  const label=document.querySelector('#renaiSideContext .renai-side-state');
  if(label)label.textContent='MODE EDIT: '+(isFront?'DEPAN':'BELAKANG');
 };
 frontTab.addEventListener('click',()=>sync('front'));
 backTab.addEventListener('click',()=>sync('back'));
 // Snapshot/history restore can replace card nodes and reintroduce stale classes.
 const observer=new MutationObserver(records=>{
  if(records.some(r=>r.type==='childList'&&([...r.addedNodes].some(n=>n.nodeType===1&&(n.id==='frontCard'||n.id==='backCard'||n.querySelector?.('#frontCard,#backCard'))))))sync();
 });
 observer.observe(stage,{childList:true,subtree:true});
 sync();
})();

;
/* ---- locked-card ---- */
/* Kartu terkunci: pratinjau, PNG/JPG, dan cetak digambar oleh satu fungsi yang sama. */
(()=>{
let W=1579,H=996;const $=id=>document.getElementById(id),front=$('frontCard'),back=$('backCard');
if(!front||!back)return;
const v=id=>($(id)?.value||'').trim();
const SANS='Roboto,Inter,Arial,sans-serif',SERIF='"Noto Serif",Georgia,serif',DEF={c:'#f2c164',i:'#fff'};let GOLD=DEF.c,WHITE=DEF.i,V=false;
const cache={};
const BASE='renai-kartu-layout-v1',TKEY='renai-kartu-template';
const TPL={'01':['Executive Signature','classic','rounded'],'02':['Corporate Tech','right','square','#062a2c','#0b4a4c','#4fe0d0'],
'03':['Royal Violet','classic','circle','#180a2e','#43206e','#d3a8ff'],'04':['Green Holdings','big','rounded','#06210f','#11492a','#8be0a4'],
'05':['Ivory Minimal','right','rounded','#fbf7ee','#eadfc6','#8a6a22','#1d1a14'],'06':['Blue Authority','classic','hex','#07152f','#123a78','#8fc3ff'],
'07':['Copper Vertikal','vert','circle','#1c0d07','#5a2a14','#f0a878'],'08':['Graphite Vertikal','vert','square','#0d0e10','#33373d','#e4e7ec'],
'09':['Crimson Portrait','big','square','#22060b','#63101f','#ffb3a8'],'10':['Silver Vertikal','vert','hex','#e9ecf0','#b9c0c9','#2b4a70','#10151c'],
'11':['Platinum Polos','classic','rounded','#fdfdfd','#e7e9ee','#1f2a44','#111827','plain'],
'12':['Pinstripe Navy','right','rounded','#0a1530','#132a57','#d9b86c','#ffffff','lines'],
'13':['Diagonal Emas','classic','square','#0b0b0d','#1c1a15','#e8c36a','#ffffff','stripes'],
'14':['Emerald Wave','big','rounded','#03271f','#0b5a45','#e6cf8f','#ffffff','waves'],
'15':['Blueprint Grid','right','square','#08203a','#0d3563','#7fd4ff','#ffffff','grid'],
'16':['Carbon Dots','classic','hex','#101114','#1f2126','#ff8a3d','#ffffff','dots'],
'17':['Corporate Band','classic','rounded','#ffffff','#eef2f8','#0b4fa8','#0f172a','band'],
'18':['Maroon Frame','classic','circle','#2a0710','#4d0f1f','#e9c98a','#ffffff','frame'],
'19':['Hitam Polos Vertikal','vert','rounded','#08080a','#141418','#d8b56a','#ffffff','plain'],
'20':['Putih Garis Vertikal','vert','circle','#ffffff','#e9edf5','#9a1b2f','#14161c','lines'],
b5:['Bank · Carbon Garis','bank','','#0c0d10','#22242b','#9fe0ff','#ffffff','lines'],
b6:['Bank · Putih Polos','bank','','#ffffff','#e8ecf4','#0b3f8a','#101828','plain'],
b1:['Bank · Obsidian','bank','','#050506','#26262b','#e2c178'],b2:['Bank · Royal Blue','bank','','#041238','#1647a8','#dbe6ff'],
b3:['Bank · Emerald','bank','','#032219','#0f6b4f','#d7e8df'],b4:['Bank · Ivory','bank','','#f7f1e3','#dcc99c','#80601d','#201a10']};
let tpl='01',shape='';let CARD={};try{CARD=JSON.parse(localStorage.getItem('renai-card-colors')||'{}')}catch(_){}try{const t=JSON.parse(localStorage.getItem(TKEY)||'{}');if(TPL[t.tpl]){tpl=t.tpl;shape=t.shape||''}}catch(_){}
const bank={lcBankName:'NAMA BANK CONTOH',lcBankNo:'0000 0000 0000',lcBankType:'PLATINUM BUSINESS',lcBankHolder:'NAMA PEMEGANG',lcBankExp:'12/30'};
for(const[id,d]of Object.entries(bank)){const i=document.createElement('input');i.type='hidden';i.id=id;i.value=localStorage.getItem(id)||d;i.addEventListener('input',()=>localStorage.setItem(id,i.value));document.body.appendChild(i)}
const keyOf=t=>t==='01'?BASE:BASE+'-'+t;let KEY=keyOf(tpl);
const POS={right:{front:{photo:[1340,458],siglabel:[1340,682],sign:[1340,760,.85],exec:[310,306],name:[605,407],role:[410,508],phone:[266,641],birth:[628,633],status:[974,642],side:[745,787]}},
big:{front:{photo:[285,470,1.25],siglabel:[318,730],sign:[380,805,.8],exec:[700,306],name:[998,407,.97],role:[800,508]}},
vert:{front:{logo:[498,120],company:[498,235],tagline:[498,300],seal:[880,120,.8],photo:[498,575,1.3],exec:[498,850],name:[498,930,.9],role:[498,1020],id:[498,1085,1.2],phone:[175,1180,.9],birth:[498,1180,.9],status:[820,1180,.9],siglabel:[498,1260],sign:[498,1330,.8],side:[498,1440,.75],footer:[498,1520],series:[498,1550,.8]},
back:{emblem:[498,100],title:[498,200],company:[498,250],id:[498,310],address:[498,420,.85],phone:[270,570,.8],cphone:[730,570,.8],email:[270,690,.75],cemail:[730,690,.75],status:[270,810,.8],valid:[730,810,.75],qr:[498,1040],card:[498,1270],note:[498,1350,.8],series:[498,1500]}}};
function shapePath(c,k,x,y,w,h){c.beginPath();if(k==='circle')c.ellipse(x+w/2,y+h/2,w/2,w/2,0,0,7);else if(k==='square')c.rect(x,y+(h-w)/2,w,w);else if(k==='hex'){[[.5,0],[1,.25],[1,.75],[.5,1],[0,.75],[0,.25]].forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](x+a*w,y+b*h));c.closePath()}else c.roundRect(x,y,w,h,30)}
function masked(c,i,box,dst,path){const k=c.getTransform().a||1,[x,y,w,h]=box,o=document.createElement('canvas');o.width=Math.max(1,Math.round(w*k));o.height=Math.max(1,Math.round(h*k));
 const g=o.getContext('2d',{willReadFrequently:true});g.scale(o.width/w,o.height/h);g.translate(-x,-y);g.drawImage(i,...dst);g.globalCompositeOperation='destination-in';g.fillStyle='#000';path(g);g.fill();c.drawImage(o,x,y,w,h)}
function photo(c){const k=shape||TPL[tpl][2],[x,y,w,h]=[137,281,258,355],i=img(src('portrait'));
 if(tpl==='01'&&k!=='rounded'){c.fillStyle='#08080a';c.fillRect(x-14,y-14,w+28,h+28)}
 shapePath(c,k,x,y,w,h);c.fillStyle='#262b35';c.fill();if(i){const b=k==='circle'||k==='square'?[x,y+(h-w)/2,w,w]:[x,y,w,h],r=Math.max(b[2]/i.naturalWidth,b[3]/i.naturalHeight);masked(c,i,[x,y,w,h],[b[0]+(b[2]-i.naturalWidth*r)/2,b[1]+(b[3]-i.naturalHeight*r)/2,i.naturalWidth*r,i.naturalHeight*r],g=>shapePath(g,k,x,y,w,h))}
 if(tpl!=='01'||k!=='rounded'){shapePath(c,k,x,y,w,h);c.strokeStyle=GOLD;c.lineWidth=6;c.stroke()}}
function themed(c){const[,,,a,b,,,p]=TPL[tpl],g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H);
 c.save();c.strokeStyle=c.fillStyle=GOLD;c.lineWidth=3;c.globalAlpha=.2;const line=(...q)=>{c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[2],q[3]);c.stroke()};
 if(p==='lines')for(let y=30;y<H;y+=26){c.globalAlpha=.09;line(0,y,W,y)}
 else if(p==='stripes')for(let i=0;i<9;i++){c.lineWidth=i%3?4:22;line(W*.62+i*55,0,W*.38+i*55,H)}
 else if(p==='waves')for(let i=0;i<10;i++){c.beginPath();c.moveTo(0,H*.62+i*24);c.bezierCurveTo(W*.3,H*.4+i*30,W*.65,H+i*8,W,H*.5+i*26);c.stroke()}
 else if(p==='grid'){c.globalAlpha=.1;for(let x=0;x<W;x+=64)line(x,0,x,H);for(let y=0;y<H;y+=64)line(0,y,W,y)}
 else if(p==='dots')for(let x=30;x<W;x+=34)for(let y=30;y<H;y+=34){c.beginPath();c.arc(x,y,3,0,7);c.fill()}
 else if(p==='band'){c.globalAlpha=1;c.fillRect(0,0,W,18);c.fillRect(0,H-46,W,8);c.fillRect(0,H-24,W,24)}
 else if(p==='frame'){c.globalAlpha=.9;c.strokeRect(30,30,W-60,H-60);c.lineWidth=1.5;c.strokeRect(44,44,W-88,H-88)}
 else if(p!=='plain'){for(let i=0;i<7;i++){c.beginPath();c.arc(W,0,220+i*70,0,7);c.stroke()}c.globalAlpha=1;c.lineWidth=8;c.strokeRect(14,14,W-28,H-28)}
 c.restore()}
const FONTS={sans:'Roboto,Inter,Arial,sans-serif',serif:'"Noto Serif",Georgia,serif',script:'"Dancing Script",cursive',mono:'monospace'};
function sticker(c,o){if(o.st==='text'){txt(c,o.text,0,16,1400,48,{color:o.color||WHITE,weight:700,align:'center',font:FONTS[o.font]||FONTS.sans});return}if(o.st==='img'){const i=img(o.data);if(i){const r=360/Math.max(i.naturalWidth,i.naturalHeight);c.drawImage(i,-i.naturalWidth*r/2,-i.naturalHeight*r/2,i.naturalWidth*r,i.naturalHeight*r)}return}
 const col=o.color||GOLD;c.fillStyle='rgba(0,0,0,.65)';c.strokeStyle=col;c.lineWidth=6;c.beginPath();c.roundRect(-140,-45,280,90,45);c.fill();c.stroke();txt(c,o.st,0,11,250,30,{color:col,weight:800,align:'center'})}
let L={front:{},back:{}};try{L=Object.assign(L,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(_){}
const migrate=()=>{const b=L.back||(L.back={});if(b.logo&&!b.emblem){b.emblem=b.logo;delete b.logo}};migrate();
let cur={},ITEMS={},unlocked=false,sel=null,undo=[],redo=[],FS=1;
const conf=(s,id)=>L[s][id]||(L[s][id]={x:0,y:0,s:100,f:100});
function img(src){if(!src)return null;let i=cache[src];if(!i){i=cache[src]=new Image();i.onload=()=>{last=''};i.src=src}return i.complete&&i.naturalWidth?i:null}
const src=id=>{const e=$(id);const s=e?.getAttribute('src');return s&&!e.classList.contains('hidden')?s:''};
function txt(c,t,x,y,max,size,{color=WHITE,weight=400,font=SANS,align='left',space=0,style=''}={}){
 if(cur.rec&&!cur.nested){const i=cur.n++;cur.rec[i]=t;if(cur.tx?.[i]!=null)t=cur.tx[i]}if(!t)return;if(V&&cur.cx!=null){align='center';x=cur.cx}size*=FS*(cur.f||100)/100;color=cur.color||color;c.fillStyle=color;c.textAlign=align;c.letterSpacing=space+'px';
 do{c.font=`${style} ${weight} ${size}px ${font}`}while(c.measureText(t).width>max&&--size>12);
 c.fillText(t,x,y,max)}
function wrap(c,t,max,size,weight,font,lines){
 for(;;size--){c.font=`${weight} ${size}px ${font}`;c.letterSpacing='0px';const out=[''];
  for(const w of t.split(/\s+/)){const k=(out.at(-1)+' '+w).trim();if(c.measureText(k).width>max&&out.at(-1))out.push(w);else out[out.length-1]=k}
  if(out.length<=lines||size<=14)return{out,size}}}
function block(c,t,x,y,max,size,lh,lines,o={}){if(cur.rec){const i=cur.n++;cur.rec[i]=t;if(cur.tx?.[i]!=null)t=cur.tx[i]}if(!t)return;cur.nested=true;size*=FS*(cur.f||100)/100;if(V)max=Math.min(max,1100);const r=wrap(c,t,max,size,o.weight||400,o.font||SANS,lines);r.out.forEach((l,i)=>txt(c,l,x,y+i*lh*(cur.f||100)/100,max,r.size/(FS*(cur.f||100)/100),o));cur.nested=false}
function pic(c,i,x,y,w,h,r,cover){if(!i)return false;
 const s=(cover?Math.max:Math.min)(w/i.naturalWidth,h/i.naturalHeight),dw=i.naturalWidth*s,dh=i.naturalHeight*s;
 masked(c,i,[x,y,w,h],[x+(w-dw)/2,y+(h-dh)/2,dw,dh],g=>{g.beginPath();g.roundRect(x,y,w,h,r)});return true}
function qrCanvas(url){if(!url||!window.QRCode)return null;if(qrCanvas.u!==url){const d=document.createElement('div');new QRCode(d,{text:url,width:440,height:440,correctLevel:QRCode.CorrectLevel.M});qrCanvas.u=url;qrCanvas.c=d.querySelector('canvas')}return qrCanvas.c}
let exporting=false,guides=[];
function draw(cv,side,width=W,marks=false){
 const T0=TPL[tpl],kind=T0[1];V=kind==='vert';W=V?996:1579;H=V?1579:996;{const a=$('accentColor')?.value;GOLD=a&&a.toLowerCase()!=='#c4a879'?a:T0[5]||DEF.c}WHITE=T0[6]||DEF.i;if(V&&width>H*0)width=Math.round(width*W/H);
 if(CARD.accent)GOLD=CARD.accent;if(CARD.text)WHITE=CARD.text;
 cv.width=width;cv.height=Math.round(width*H/W);const c=cv.getContext('2d',{willReadFrequently:!marks});c.scale(width/W,cv.height/H);
 const custom=($(side+'Card').dataset.renaiBaseBackground||'').match(/^url\("(data:[^"]+)"\)$/);
 const bg=tpl!=='01'&&!custom?null:img(custom?custom[1]:`../app/assets/backgrounds/${side}-default.png`);if(CARD.bg){c.fillStyle=CARD.bg;c.fillRect(0,0,W,H)}else if(bg)c.drawImage(bg,0,0,W,H);else if(tpl==='01'){c.fillStyle='#050506';c.fillRect(0,0,W,H)}else themed(c);
 if(custom&&!CARD.bg){const d=(100-(Number(v(side+'BgBrightness'))||100))/100*.72;c.fillStyle=`rgba(0,0,0,${d})`;c.fillRect(0,0,W,H)}
 const gold={color:GOLD},bold={weight:700},list={},glob=(Number(v(side+'FontScale'))||100)/100,light=Number(v(side+'FontBrightness'))||100;
 const item=(id,name,box,field,fn)=>{list[id]={name,box,field,fn}};
 const T=(k,d)=>cur.label??d;
 if(side==='front'){
  item('logo','Logo',[96, 46, 146, 148],'',()=>{pic(c,img(src('logoImage')),96,46,146,148,26)});
  item('company','Nama perusahaan',[277, 52, 800, 66],'companyNameInput',()=>{txt(c,v('companyNameInput'),277,105,800,61,{...gold,...bold})});
  item('tagline','Tagline',[278, 134, 800, 42],'companyTaglineInput',()=>{txt(c,v('companyTaglineInput'),278,165,800,35,{space:2})});
  item('seal','Emblem',[1158, 73, 126, 126],'',()=>{pic(c,img(src('sealImage')),1158,73,126,126,63)});
  item('id','Nomor ID',[1323, 120, 190, 36],'idInput',()=>{txt(c,v('idInput'),1418,146,170,24,{...gold,...bold,align:'center'})});
  item('photo','Foto',[137, 281, 258, 355],'',()=>{photo(c)});
  item('exec','Label Executive Identity',[460, 288, 420, 36],'',()=>{txt(c,T('exec','EXECUTIVE IDENTITY'),460,315,600,29,{...gold,space:4})});
  item('name','Nama lengkap',[460, 352, 1010, 110],'nameInput',()=>{{const k=(Number(v('ownerNameFontScale'))||100)/100;block(c,v('nameInput'),460,395,1010,48*k,54*k,2,{weight:700,font:SERIF})}});
  item('role','Jabatan',[460, 488, 620, 40],'roleInput',()=>{txt(c,v('roleInput').toUpperCase(),460,521,620,37,{...gold,...bold,space:3})});
  item('phone','Telepon pribadi',[461, 596, 330, 90],'personalPhone',()=>{{txt(c,T('phone','TELEPON PRIBADI'),461,624,330,30,{...gold,...bold});txt(c,v('personalPhone'),466,676,330,32,bold)}});
  item('birth','Tanggal lahir',[833, 588, 310, 90],'birthDateInput',()=>{{txt(c,T('birth','TANGGAL LAHIR'),833,615,310,30,{...gold,...bold});txt(c,v('birthDateInput'),841,666,300,32,bold)}});
  item('status','Status',[1184, 598, 300, 88],'statusInput',()=>{{txt(c,T('status','STATUS'),1185,625,280,30,{...gold,...bold});txt(c,v('statusInput'),1184,676,310,35,bold)}});
  item('siglabel','Label tanda tangan',[168, 668, 300, 28],'',()=>{txt(c,T('siglabel','TYPED SIGNATURE'),168,689,400,24,{...gold,space:2})});
  item('sign','Tanda tangan',[170, 705, 420, 110],'signatureTextInput',()=>{{if(!pic(c,img(src('signatureImage')),170,705,420,115,0))txt(c,v('signatureTextInput'),185,775,450,70,{...gold,font:'"Dancing Script",cursive'})}});
  item('side','Nama besar',[1020, 722, 330, 130],'sideNameInput',()=>{{const n=v('sideNameInput').toUpperCase().split(/\s+/),o={...gold,weight:800,style:'italic',align:'center'};n.length>1?[n[0],n.slice(1).join(' ')].forEach((t,i)=>txt(c,t,1182,776+i*66,330,66,{...o})):txt(c,n[0],1182,808,330,66,o)}});
  item('footer','Footer',[58, 896, 620, 28],'companyFooterInput',()=>{txt(c,v('companyFooterInput').toUpperCase(),58,917,620,18,{...gold,...bold,space:3})});
  item('series','Seri kartu',[1011, 894, 520, 30],'companySeriesInput',()=>{txt(c,v('companySeriesInput'),1531,917,520,21,{...gold,...bold,align:'right',space:1})});
 }else{
  item('emblem','Emblem belakang',[176, 45, 94, 100],'',()=>{pic(c,img(src('backEmblemImage')),176,45,94,100,16)});
  item('title','Judul',[333, 48, 560, 44],'',()=>{txt(c,T('title','CORPORATE IDENTITY'),333,85,800,43,{...gold,...bold,space:4})});
  item('company','Nama perusahaan',[333, 101, 600, 32],'companyNameInput',()=>{txt(c,v('companyNameInput'),333,126,800,26,{space:1})});
  item('id','Nomor ID',[1198, 72, 260, 40],'idInput',()=>{txt(c,v('idInput'),1328,100,240,27,{...gold,align:'center',space:2})});
  item('address','Alamat',[101, 190, 1085, 145],'addressInput',()=>{{txt(c,T('address','ALAMAT PERUSAHAAN'),101,220,540,33,{...gold,space:1});block(c,v('addressInput'),101,281,1085,34,46,2,bold)}});
  item('phone','Telepon pribadi',[101, 366, 590, 100],'personalPhone',()=>{{txt(c,T('phone','TELEPON PRIBADI'),101,396,540,33,{...gold,space:1});txt(c,v('personalPhone'),101,455,590,35,bold)}});
  item('cphone','Telepon perusahaan',[718, 366, 560, 100],'companyPhone',()=>{{txt(c,T('cphone','TELEPON PERUSAHAAN'),718,396,540,33,{...gold,space:1});txt(c,v('companyPhone'),718,455,560,35,bold)}});
  item('email','Email pribadi',[101, 508, 590, 100],'personalEmail',()=>{{txt(c,T('email','EMAIL PRIBADI'),101,538,540,33,{...gold,space:1});txt(c,v('personalEmail'),101,597,590,35,bold)}});
  item('cemail','Email perusahaan',[718, 508, 560, 100],'companyEmail',()=>{{txt(c,T('cemail','EMAIL PERUSAHAAN'),718,538,540,33,{...gold,space:1});txt(c,v('companyEmail'),718,597,560,35,bold)}});
  item('status','Status',[101, 650, 590, 100],'statusInput',()=>{{txt(c,T('status','STATUS PERUSAHAAN'),101,680,540,33,{...gold,space:1});txt(c,v('statusInput'),101,739,590,35,bold)}});
  item('valid','Masa berlaku',[718, 650, 570, 100],'',()=>{{txt(c,T('valid','MASA BERLAKU'),718,680,540,33,{...gold,space:1});txt(c,[v('startDate'),v('endDate')].filter(Boolean).join(' – '),718,740,560,35,bold)}});
  item('qr','Kode QR',[1240, 284, 250, 330],'urlInput',()=>{{const q=qrCanvas(v('urlInput'));if(!q&&exporting)return;c.fillStyle='#fff';c.beginPath();c.roundRect(1262,284,204,204,12);c.fill();if(q)c.drawImage(q,1274,296,180,180);else ['MASUKKAN URL','COMPANY PROFILE'].forEach((t,i)=>txt(c,t,1364,378+i*28,180,19,{color:'#222',...bold,align:'center'}));['SCAN COMPANY','PROFILE'].forEach((t,i)=>txt(c,t,1364,551+i*33,250,29,{...gold,align:'center',space:1}))}});
  item('card','Judul catatan',[117, 808, 520, 32],'',()=>{txt(c,T('card','KARTU IDENTITAS PERUSAHAAN'),117,834,700,26,{...gold,...bold,space:2})});
  item('note','Catatan pengembalian',[117, 856, 1150, 70],'returnNoteInput',()=>{block(c,v('returnNoteInput'),117,881,1340,28,35,2)});
  item('series','Seri kartu',[1000, 920, 530, 36],'companySeriesInput',()=>{txt(c,v('companySeriesInput'),1265,946,540,23,{...gold,...bold,align:'center',space:1})});
 }
 if(kind==='bank'){for(const k in list)delete list[k];
  if(side==='front'){
   item('bankname','Nama bank',[100,90,900,80],'lcBankName',()=>txt(c,v('lcBankName'),100,150,900,56,{color:GOLD,weight:800}));
   item('chip','Chip',[110,330,190,140],'',()=>{c.fillStyle='#d9b45a';c.beginPath();c.roundRect(110,330,190,140,24);c.fill();c.strokeStyle='#6d5320';c.lineWidth=4;c.strokeRect(160,330,90,140);c.strokeRect(110,375,190,50)});
   item('number','Nomor rekening / kartu',[110,545,1350,100],'lcBankNo',()=>txt(c,v('lcBankNo'),110,620,1350,82,{weight:600,space:4}));
   item('type','Jenis kartu',[110,190,700,60],'lcBankType',()=>txt(c,v('lcBankType'),110,230,700,32,{color:GOLD,space:5}));
   item('holder','Nama pemegang',[110,760,800,120],'lcBankHolder',()=>{txt(c,'CARD HOLDER',110,790,400,26,{color:GOLD});txt(c,v('lcBankHolder').toUpperCase(),110,855,800,48,{weight:700})});
   item('expiry','Berlaku sampai',[1000,760,250,120],'lcBankExp',()=>{txt(c,'VALID THRU',1000,790,250,26,{color:GOLD});txt(c,v('lcBankExp'),1000,855,250,48,{weight:700})});
   item('logo','Logo',[1330,80,160,160],'',()=>pic(c,img(src('logoImage')),1330,80,160,160,20));
  }else{
   item('stripe','Pita',[0,110,1579,170],'',()=>{c.fillStyle='#0a0a0a';c.fillRect(0,110,1579,170)});
   item('signpanel','Panel tanda tangan',[110,380,900,120],'lcBankHolder',()=>{c.fillStyle='#f4f4f0';c.fillRect(110,380,900,120);txt(c,v('lcBankHolder'),140,462,840,60,{color:'#222',font:'cursive'})});
   item('note','Catatan',[110,620,1350,60],'',()=>txt(c,T('note','DESAIN DEKORATIF · BUKAN ALAT PEMBAYARAN'),110,665,1350,36,{color:GOLD,weight:700}));
  }}
 ITEMS[side]=list;
 const P=(POS[kind]||{})[side]||{};for(const k in list){const[x,y,w,h]=list[k].box,m=P[k];list[k].home=m?[m[0],m[1],m[2]||1]:[x+w/2,y+h/2,1]}
 const paint=(id,base)=>{const it=list[base];if(!it)return;const o=conf(side,id);if(o.hide)return;cur={...o,cx:it.box[0]+it.box[2]/2,n:0,rec:[]};it.texts=cur.rec;const[x,y,w,h]=it.box,mx=x+w/2,my=y+h/2,[hx,hy,hs]=it.home;
  c.save();c.translate(hx+cur.x,hy+cur.y);c.scale(hs*cur.s/100,hs*cur.s/100);c.translate(-mx,-my);FS=glob;c.filter=`brightness(${light}%)`;it.fn();
  if(marks&&unlocked){c.filter='none';c.setLineDash(id===sel?[]:[8,8]);c.lineWidth=id===sel?7:2;c.strokeStyle=id===sel?'#35d0ff':'rgba(255,255,255,.35)';c.strokeRect(x,y,w,h)}
  c.restore();FS=1;cur={}};
 Object.keys(list).forEach(id=>paint(id,id));
 Object.entries(L[side]).forEach(([id,o])=>{if(o.of)paint(id,o.of)});
 Object.entries(L[side]).forEach(([id,o])=>{if(!o.st)return;list[id]={name:o.st==='text'?'Teks: '+String(o.text).slice(0,20).replace(/[<&"]/g,''):'Stiker '+(o.st==='img'?'gambar':String(o.st).replace(/[<&"]/g,'')),box:[-140,-70,280,140],home:[W/2,H/2,1]};if(o.hide)return;cur={f:o.f};c.save();c.translate(W/2+o.x,H/2+o.y);c.scale(o.s/100,o.s/100);sticker(c,o);
  if(marks&&unlocked){c.strokeStyle=id===sel?'#35d0ff':'#8888';c.lineWidth=5;c.strokeRect(-140,-70,280,140)}c.restore()});
 if(marks&&guides.length){c.save();c.setLineDash([]);c.lineWidth=4;c.strokeStyle='#ff3ea5';for(const[axis,p]of guides){c.beginPath();if(axis){c.moveTo(0,p);c.lineTo(W,p)}else{c.moveTo(p,0);c.lineTo(p,H)}c.stroke()}c.restore()}
 return cv}
const view=document.createElement('canvas');view.id='lcView';view.setAttribute('aria-label','Pratinjau kartu');front.parentNode.insertBefore(view,front);
let last='';
const side=()=>front.classList.contains('hidden')?'back':'front';
function refresh(){const key=tpl+shape+JSON.stringify(CARD)+side()+[...document.querySelectorAll('.editor-pages input:not([type=file]),.editor-pages textarea')].map(e=>e.value).join('|')+['logoImage','backEmblemImage','sealImage','portrait','signatureImage'].map(src).join('').length+JSON.stringify([L,unlocked,sel])+(($(side()+'Card').dataset.renaiBaseBackground)||'').length;
 if(key!==last){last=key;draw(view,side(),W,true);sync()}}

setInterval(refresh,300);document.fonts?.ready.then(()=>{last=''});
async function loaded(s){await ready();draw(document.createElement('canvas'),s,400);await Promise.all(Object.values(cache).map(i=>i.decode().catch(()=>{})));
 const gagal=['logoImage','backEmblemImage','sealImage','portrait','signatureImage'].map(src).filter(u=>u&&!img(u));if(gagal.length){alert('Ada gambar yang belum bisa dimuat. Coba unggah ulang dengan ukuran lebih kecil.');throw new Error('gambar gagal dimuat')}}
async function save(s,type){await loaded(s);exporting=true;const w=Number($('v14Resolution')?.value)||3840,cv=draw(document.createElement('canvas'),s,w);exporting=false;
 cv.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`RENAI-${tpl}-${s==='front'?'depan':'belakang'}.${type==='image/png'?'png':'jpg'}`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)},type,.95)}
const ready=()=>Promise.all(['front','back'].map(s=>{const u=`../app/assets/backgrounds/${s}-default.png`;img(u);return cache[u].decode().catch(()=>{})}));ready();
async function print(){await loaded('front');await loaded('back');let box=$('lcPrint');if(!box){box=document.createElement('div');box.id='lcPrint';document.body.appendChild(box)}
 const vert=TPL[tpl][1]==='vert',a4=$('printPaperMode')?.value==='a4';let page=$('lcPage');if(!page){page=document.createElement('style');page.id='lcPage';document.head.appendChild(page)}
 page.textContent=`@media print{@page{size:${a4?'A4':vert?'53.98mm 85.6mm':'85.6mm 53.98mm'};margin:0}#lcPrint div{height:${a4?'296mm':vert?'85.6mm':'53.98mm'}}#lcPrint img{width:${vert?'53.98mm':'85.6mm'}!important;height:${vert?'85.6mm':'53.98mm'}!important}}`;
 box.innerHTML='';for(const s of ['front','back']){const d=document.createElement('div'),i=new Image();exporting=true;i.src=draw(document.createElement('canvas'),s,2022).toDataURL('image/png');d.appendChild(i);box.appendChild(d);exporting=false;await i.decode()}
 window.print()}
const page=document.querySelector('.editor-page[data-page="appearance"]');
const panel=document.createElement('div');panel.id='lcPanel';
panel.innerHTML=`<h3>EDITOR TATA LETAK</h3>
<div class="g2"><button type="button" data-a="lock"></button><button type="button" data-a="zoom">PERBESAR</button></div>
<label>Elemen<select id="lcSel"></select></label>
<div hidden><input id="lcText">
<label>Judul elemen<input id="lcLabel" type="text" placeholder="bawaan"></div><div id="lcTexts"></div><div class="g2"><button type="button" data-a="newtext">＋ TEKS BARU</button><button type="button" data-a="textreset">TEKS ASLI</button></div>
<div class="g3"><span></span><button type="button" data-m="0,-5">▲</button><span></span><button type="button" data-m="-5,0">◀</button><button type="button" data-a="center">⟲ posisi</button><button type="button" data-m="5,0">▶</button><span></span><button type="button" data-m="0,5">▼</button><span></span></div>
<label>Ukuran elemen <output id="lcSo"></output><input id="lcS" type="range" min="40" max="220"></label>
<label>Ukuran huruf <output id="lcFo"></output><input id="lcF" type="range" min="50" max="200"></label>
<label>Warna teks<input id="lcC" type="color" value="#ffffff"></label>
<div class="g2"><button type="button" data-a="dup">DUPLIKAT</button><button type="button" data-a="hide"></button><button type="button" data-a="undo">URUNGKAN</button><button type="button" data-a="redo">ULANGI</button><button type="button" data-a="reset">RESET ELEMEN</button><button type="button" data-a="all">RESET SISI INI</button></div>`;
page?.insertBefore(panel,page.children[1]||null);
const esc=v=>String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const q=id=>panel.querySelector('#'+id),base=()=>L[side()][sel]?.of||sel,info=()=>ITEMS[side()]?.[base()];
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(L))}catch(_){alert('Penyimpanan penuh: perubahan terakhir belum tersimpan. Hapus beberapa stiker gambar dari kartu.')}};
const mark=()=>{undo.push(JSON.stringify(L));if(undo.length>60)undo.shift();redo=[]};
const redraw=()=>{last='';refresh()};
function sync(){const s=side(),list=ITEMS[s];if(!list)return;if(!sel||!(list[sel]||L[s][sel]?.of||L[s][sel]?.st))sel=Object.keys(list)[0];
 const ids=[...Object.keys(list).filter(k=>!L[s][k]?.st),...Object.keys(L[s]).filter(k=>L[s][k].of||L[s][k].st)];
 q('lcSel').innerHTML=ids.map(k=>`<option value="${esc(k)}">${esc(list[k]?.name||(list[L[s][k].of]?.name+' (salinan)'))}${L[s][k]?.hide?' — tersembunyi':''}</option>`).join('');q('lcSel').value=sel;
 const o=conf(s,sel),f=info()?.field;
 if(document.activeElement!==q('lcText'))q('lcText').value=f?v(f):'';q('lcText').disabled=!unlocked||!f;
 if(document.activeElement!==q('lcLabel'))q('lcLabel').value=o.label??'';
 q('lcS').value=o.s;q('lcSo').value=o.s+'%';q('lcF').value=o.f;q('lcFo').value=o.f+'%';q('lcC').value=o.color||'#ffffff';
 panel.querySelector('[data-a=lock]').textContent=unlocked?'🔓 KUNCI TATA LETAK':'🔒 BUKA KUNCI';
 panel.querySelector('[data-a=hide]').textContent=o.hide?'TAMPILKAN':'HAPUS';
 panel.querySelectorAll('select~*,input,[data-m],[data-a]:not([data-a=lock]):not([data-a=zoom])').forEach(e=>{if(e.id!=='lcSel'&&e.id!=='lcText')e.disabled=!unlocked});
 q('lcLabel').disabled=!unlocked||!!o.of||!String(info()?.fn).includes('T(');
 pickBtn.hidden=!(o.of||o.st==='img');
 texts();
 view.style.touchAction=unlocked?'none':'auto'}
function texts(){const box=q('lcTexts'),s=side(),o=L[s][sel]||{},it=ITEMS[s]?.[base()];if(box.contains(document.activeElement)&&box.dataset.sel===s+sel)return;box.dataset.sel=s+sel;box.replaceChildren();
 const add=(label,val,fn)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=label;i.value=val??'';let fresh=true;i.oninput=()=>{if(fresh){mark();fresh=false}fn(i.value);store();redraw()};i.onblur=()=>setTimeout(texts,50);l.appendChild(i);box.appendChild(l)};
 if(o.st==='text'){add('Isi teks',o.text,x=>conf(s,sel).text=x);const f=document.createElement('select');f.innerHTML=Object.keys(FONTS).map(k=>`<option>${k}</option>`).join('');f.value=o.font||'sans';f.onchange=()=>{mark();conf(s,sel).font=f.value;store();redraw()};box.appendChild(f);return}
 (it?.texts||[]).forEach((orig,i)=>{const linked=!o.of&&it.field&&$(it.field)&&String(orig).toLowerCase()===v(it.field).toLowerCase()&&o.tx?.[i]==null;
  add('Teks '+(i+1)+' (kosongkan = hapus)',o.tx?.[i]??orig,x=>{if(linked){const el=$(it.field);el.value=x;el.dispatchEvent(new Event('input',{bubbles:true}))}else{const c=conf(s,sel);(c.tx||(c.tx={}))[i]=x}})})}
const pickBtn=document.createElement('label');pickBtn.textContent='Ganti salinan dengan gambar sendiri';pickBtn.innerHTML+='<input type="file" accept="image/*">';q('lcTexts').after(pickBtn);
pickBtn.lastChild.onchange=async e=>{const file=e.target.files[0];e.target.value='';if(!file||!unlocked)return;const s=side(),id=sel;
 try{const bm=await createImageBitmap(file),k=Math.min(1,800/Math.max(bm.width,bm.height)),cv=document.createElement('canvas');cv.width=Math.round(bm.width*k);cv.height=Math.round(bm.height*k);cv.getContext('2d').drawImage(bm,0,0,cv.width,cv.height);
  const o=conf(s,id),home=ITEMS[s][o.of||id].home;mark();L[s][id]={x:o.of?Math.round(home[0]+o.x-W/2):o.x,y:o.of?Math.round(home[1]+o.y-H/2):o.y,s:o.s,f:100,st:'img',data:cv.toDataURL('image/png')};store();redraw()}catch(_){alert('Gambar tidak bisa dibaca.')}};
panel.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a,s=side();
 if(a==='newtext'){addSticker({st:'text',text:'Teks baru'});return}
 if(a==='lock'){unlocked=!unlocked;}else if(a==='zoom')window.renaiZoom(view);
 else if(a==='undo'||a==='redo'){const from=a==='undo'?undo:redo,to=a==='undo'?redo:undo;if(!from.length)return;to.push(JSON.stringify(L));L=JSON.parse(from.pop())}
 else{mark();const o=conf(s,sel);
  if(b.dataset.m){const[x,y]=b.dataset.m.split(',').map(Number);o.x+=x;o.y+=y}
  else if(a==='center'){o.x=o.y=0}else if(a==='textreset'){delete o.tx;delete o.label}else if(a==='hide')o.hide=!o.hide;
  else if(a==='dup'){const id=base()+'_'+Date.now();L[s][id]={...JSON.parse(JSON.stringify(o)),x:o.x+25,y:o.y+25,hide:false};if(!o.st){L[s][id].of=base();L[s][id].tx=Object.assign({},info()?.texts,o.tx)}sel=id}
  else if(a==='reset'){if(o.of){delete L[s][sel]}else delete L[s][sel]}
  else if(a==='all'){L[s]={}}}
 store();redraw()});
q('lcSel').onchange=e=>{sel=e.target.value;redraw()};
q('lcText').oninput=e=>{const el=$(info()?.field);if(!el)return;el.value=e.target.value;el.dispatchEvent(new Event('input',{bubbles:true}))};
q('lcLabel').onchange=e=>{mark();conf(side(),sel).label=e.target.value||undefined;store();redraw()};
for(const[id,k]of[['lcS','s'],['lcF','f'],['lcC','color']]){let fresh=true;q(id).oninput=e=>{if(fresh){mark();fresh=false}conf(side(),sel)[k]=k==='color'?e.target.value:Number(e.target.value);store();redraw()};q(id).onchange=()=>{fresh=true}}
/* Garis bantu: tengah & tepi kartu, serta tengah & tepi elemen lain. */
function snap(){const s=side(),frame=(id,o)=>{const it=ITEMS[s][o.of||id];if(!it)return null;const[hx,hy,hs]=it.home,[,,w,h]=it.box;return{c:[hx+o.x,hy+o.y],half:[w*hs*o.s/200,h*hs*o.s/200]}};
 const me=frame(drag.id,drag.o),others=[...new Set([...Object.keys(ITEMS[s]),...Object.keys(L[s])])].filter(k=>k!==drag.id&&!conf(s,k).hide).map(k=>frame(k,conf(s,k))).filter(Boolean);
 guides=[];if(!me)return;
 for(const a of[0,1]){const size=a?H:W;let best=null;
  const targets=[size/2,...others.flatMap(f=>[f.c[a]-f.half[a],f.c[a],f.c[a]+f.half[a]])];
  for(const off of[0,-me.half[a],me.half[a]])for(const t of targets){const d=t-(me.c[a]+off),score=Math.abs(d)-(t===size/2&&!off?4:0);if(Math.abs(d)<=14&&(!best||score<best.score))best={d,t,score}}
  if(best){drag.o[a?'y':'x']+=best.d;guides.push([a,best.t])}}}
let drag=null;const at=e=>{const r=view.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
view.addEventListener('pointerdown',e=>{if(!unlocked)return;const[px,py]=at(e),s=side();
 const hit=[...Object.keys(ITEMS[s]).filter(k=>!L[s][k]?.st),...Object.keys(L[s]).filter(k=>L[s][k].of||L[s][k].st)].filter(k=>{const o=conf(s,k),it=ITEMS[s][o.of||k];if(!it||o.hide)return false;const[,,w,h]=it.box,[hx,hy,hs]=it.home;return Math.abs(px-(hx+o.x))<=w*hs*o.s/200&&Math.abs(py-(hy+o.y))<=h*hs*o.s/200}).pop();
 if(!hit)return;sel=hit;mark();const o=conf(s,hit);drag={o,id:hit,dx:o.x-px,dy:o.y-py};view.setPointerCapture(e.pointerId);redraw()});
view.addEventListener('pointermove',e=>{if(!drag)return;const[px,py]=at(e);drag.o.x=Math.round(px+drag.dx);drag.o.y=Math.round(py+drag.dy);snap();redraw()});
for(const t of['pointerup','pointercancel'])view.addEventListener(t,()=>{if(drag){drag=null;guides=[];store();redraw()}});
view.addEventListener('click',()=>{if(!unlocked)window.renaiZoom(view)});
const extra=document.createElement('div');extra.innerHTML=`<button type="button" class="st-open">✦ BUKA GALERI STIKER</button>`;panel.appendChild(extra);
const sheet=document.createElement('dialog');sheet.className='rn-sheet';sheet.innerHTML=`<header><b>Galeri Stiker</b><button type="button">Tutup</button></header><input type="search" placeholder="Cari stiker…"><div></div>`;document.body.appendChild(sheet);
let galReady=false;extra.querySelector('button').onclick=()=>{if(!galReady){galReady=true;window.renaiGallery?.(sheet.lastElementChild,data=>{addSticker({st:'img',data});sheet.close()})}sheet.showModal()};
sheet.querySelector('button').onclick=()=>sheet.close();
sheet.querySelector('input').oninput=e=>{const k=e.target.value.toLowerCase();sheet.querySelectorAll('.st-item').forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(k))};
const addSticker=o=>{mark();const id='st'+Date.now();L[side()][id]={x:0,y:0,s:100,f:100,...o};sel=id;unlocked=true;store();redraw()};
window.renaiGallery?.(extra.appendChild(document.createElement('div')),data=>addSticker({st:'img',data}));
window.renaiAddSticker=addSticker;
{const page=document.querySelector('.editor-page[data-page="stickers"]');if(page){
 page.innerHTML='<div class="page-intro"><h2>Stiker</h2><p>Teks atau gambar, langsung tampil di kartu</p></div><div class="field"><label for="stText">Teks stiker</label><input id="stText" maxlength="30"></div><button type="button" id="stAdd">Pasang teks</button><div id="stGal"></div>';
 page.querySelector('#stAdd').onclick=()=>{const t=page.querySelector('#stText').value.trim();if(t)addSticker({st:t})};
 window.renaiGallery?.(page.querySelector('#stGal'),data=>addSticker({st:'img',data}));}}
const pick=document.createElement('div');pick.id='lcPick';pick.className='lcbox';
pick.innerHTML=`<h3>TEMPLATE KARTU</h3><div class="g2">${Object.entries(TPL).map(([k,t])=>`<button type="button" data-t="${k}" style="background:linear-gradient(135deg,${t[3]||'#111'},${t[4]||'#8a6a22'});color:${t[6]||'#fff'}">${t[0]}</button>`).join('')}</div>
<label>Bentuk foto<select id="lcShape"><option value="">Bawaan template</option><option value="rounded">Sudut bulat</option><option value="square">Persegi</option><option value="circle">Lingkaran</option><option value="hex">Segi enam</option></select></label>
<div id="lcBank"><h3>DATA KARTU BANK (contoh)</h3>${[['lcBankName','Nama bank'],['lcBankNo','Nomor rekening / kartu'],['lcBankType','Jenis kartu'],['lcBankHolder','Nama pemegang'],['lcBankExp','Berlaku sampai']].map(([i,n])=>`<label>${n}<input data-b="${i}" value="${$(i).value.replace(/"/g,'&quot;')}"></label>`).join('')}</div>`;
const old=$('renaiV155Templates');if(old){old.parentNode.insertBefore(pick,old);old.style.display='none'}else page?.appendChild(pick);
function apply(t,sh=shape){if(!TPL[t])return;store();tpl=t;shape=sh;KEY=keyOf(t);L={front:{},back:{}};try{Object.assign(L,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(_){}migrate();undo=[];redo=[];sel=null;localStorage.setItem(TKEY,JSON.stringify({tpl,shape}));
 view.classList.toggle('vert',TPL[t][1]==='vert');pick.querySelector('#lcBank').hidden=TPL[t][1]!=='bank';pick.querySelector('#lcShape').value=shape;pick.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===t));redraw()}
pick.addEventListener('click',e=>{const t=e.target.closest('[data-t]')?.dataset.t;if(t)apply(t,'')});
pick.querySelector('#lcShape').onchange=e=>apply(tpl,e.target.value);
pick.addEventListener('input',e=>{const i=e.target.dataset.b&&$(e.target.dataset.b);if(i){i.value=e.target.value;i.dispatchEvent(new Event('input'));redraw()}});
const openTab=(word,el)=>setTimeout(()=>{[...document.querySelectorAll('button,a')].find(x=>x.offsetParent&&x.closest('nav')&&x.textContent.includes(word))?.click();setTimeout(()=>el.scrollIntoView({block:'start'}),250)},400);
const route=()=>{const h=window.__h||location.hash;window.__h='';const m=h.match(/template=(\w+)/);if(m){apply(m[1].padStart(2,'0'),'');openTab('Template',pick)}else if(h.startsWith('#bankcards')){if(TPL[tpl][1]!=='bank')apply('b1','');openTab('Template',pick)}else if(h.startsWith('#stickers'))openTab('Tampilan',extra)};
const saveColors=()=>{localStorage.setItem('renai-card-colors',JSON.stringify(CARD));redraw()};
window.renaiCard={get:()=>({tpl,shape,layout:L,colors:CARD}),colors:()=>CARD,color(o){CARD={...CARD,...o};saveColors()},
 set(o){if(!o||!TPL[o.tpl])return;CARD={...(o.colors||{})};apply(o.tpl,o.shape||'');L=Object.assign({front:{},back:{}},o.layout);migrate();store();saveColors()}};
addEventListener('hashchange',route);apply(tpl);route();
const actions={v14ExportFront:()=>save('front','image/png'),v14ExportBack:()=>save('back','image/png'),v14ExportFrontJpg:()=>save('front','image/jpeg'),v14ExportBackJpg:()=>save('back','image/jpeg'),printBtn:print};
document.addEventListener('click',e=>{const b=e.target.closest?.('button');const f=b&&actions[b.id];if(f){e.preventDefault();e.stopImmediatePropagation();f()}},true);
})();
/* Halaman editor terkunci: fokus/ketukan tidak boleh menggeser bilah Kembali keluar layar. */
addEventListener('scroll',()=>{for(const e of [document.documentElement,document.body,document.querySelector('.app')])if(e&&e.scrollTop&&getComputedStyle(document.body).overflowY!=='auto'&&getComputedStyle(document.body).overflowY!=='visible')e.scrollTop=0},true);

;
/* ---- studio-ui ---- */
(()=>{
const $=id=>document.getElementById(id),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
/* Penampil kartu: zoom hanya pada gambar, menu editor tidak ikut membesar. */
window.renaiZoom=cv=>{
 if($('rzBox'))return;
 const box=el('div','','<div id="rzStage"><img alt="Pratinjau kartu"></div><div id="rzBar"><button type="button" data-z="-">−</button><button type="button" data-z="0">PAS</button><button type="button" data-z="+">+</button><button type="button" data-z="x">TUTUP</button></div>');box.id='rzBox';
 const img=box.querySelector('img'),stage=box.firstChild,pts=new Map();let s=1,x=0,y=0,d=0;
 const show=()=>{s=Math.min(6,Math.max(1,s));if(s===1)x=y=0;img.style.transform=`translate(${x}px,${y}px) scale(${s})`};
 img.src=cv.toDataURL('image/png');
 const close=()=>{box.remove();removeEventListener('popstate',close)};
 box.lastChild.onclick=e=>{const z=e.target.dataset.z;if(!z)return;if(z==='x')return history.back();s=z==='0'?1:s*(z==='+'?1.4:1/1.4);show()};
 stage.onpointerdown=e=>{pts.set(e.pointerId,e);stage.setPointerCapture(e.pointerId);d=0};
 stage.onpointermove=e=>{const o=pts.get(e.pointerId);if(!o)return;pts.set(e.pointerId,e);
  if(pts.size===2){const[a,b]=[...pts.values()],n=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(d)s*=n/d;d=n}else{x+=e.clientX-o.clientX;y+=e.clientY-o.clientY}show()};
 stage.onpointerup=stage.onpointercancel=e=>{pts.delete(e.pointerId);d=0};
 document.body.appendChild(box);history.pushState({rz:1},'');addEventListener('popstate',close);
};
/* Kotak unggah dengan pratinjau gambar. */
const src=id=>{const e=$(id);return e&&!e.classList.contains('hidden')&&e.getAttribute('src')||''};
const bg=id=>($(id)?.dataset.renaiBaseBackground||'').match(/^url\("(data:[^"]+)"\)$/)?.[1]||'';
const ASSET={frontBgUpload:()=>bg('frontCard'),backBgUpload:()=>bg('backCard'),photoUpload:()=>src('portrait'),logoUpload:()=>src('logoImage'),signatureUpload:()=>src('signatureImage'),sealUpload:()=>src('sealImage'),backEmblemUpload:()=>src('backEmblemImage'),globeUpload:()=>src('globeImage')};
const picked={};
for(const id in ASSET){const i=$(id),l=i?.closest('label');if(!l)continue;l.classList.add('rz-tile');
 const name=l.textContent.replace('＋','').replace('Upload ','').trim();
 [...l.childNodes].forEach(n=>{if(n!==i)n.remove()});
 l.append(el('span','rz-thumb'),el('b'),el('small'));l.querySelector('b').textContent=name.charAt(0).toUpperCase()+name.slice(1);
 i.addEventListener('change',()=>{const f=i.files[0];if(f?.type.startsWith('image/'))picked[id]=URL.createObjectURL(f)})}
setInterval(()=>{for(const id in ASSET){const l=$(id)?.closest('.rz-tile');if(!l)continue;const u=ASSET[id]()||picked[id]||'';if(l._u===u)continue;l._u=u;
 l.querySelector('.rz-thumb').style.backgroundImage=u?`url("${u}")`:'';l.classList.toggle('has',!!u);l.querySelector('small').textContent=u?'Ketuk untuk mengganti':'Ketuk untuk memilih'}},500);
/* Warna kartu */
const page=document.querySelector('.editor-page[data-page="appearance"]');
if(page&&window.renaiCard){
 const C=[['Bawaan',''],['Hitam','#000000'],['Putih','#ffffff'],['Emas','#c4a879'],['Biru','#1463d8'],['Hijau','#00875a'],['Merah','#c62839'],['Ungu','#7c4dff'],['Navy','#0b1f3a'],['Krem','#f6efdd'],['Abu','#8d949e']];
 const box=el('div','','<h3>WARNA KARTU</h3><button type="button" data-preset="light">Latar putih + tulisan hitam</button>');box.id='rzColors';
 for(const[key,title]of[['text','Tulisan utama'],['accent','Judul & garis'],['bg','Latar kartu']]){
  const row=el('div','rz-row');row.dataset.key=key;box.append(el('label','',title),row);
  for(const[n,v]of C){const b=el('button','rz-dot');b.type='button';b.title=n;b.setAttribute('aria-label',title+' '+n);b.dataset.v=v;if(v)b.style.background=v;else b.textContent='A';row.append(b)}
  const custom=el('input');custom.type='color';custom.setAttribute('aria-label',title+' bebas');custom.oninput=()=>window.renaiCard.color({[key]:custom.value});row.append(custom)}
 box.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.preset)window.renaiCard.color({bg:'#ffffff',text:'#000000',accent:'#000000'});else window.renaiCard.color({[b.parentNode.dataset.key]:b.dataset.v})};
 page.insertBefore(box,page.children[1]||null);
 document.querySelectorAll('[data-accent]').forEach(b=>b.addEventListener('click',()=>window.renaiCard.color({accent:''})));
}
})();

;
/* 3.0.5: tautan #export, #appearance, dst. membuka tab yang benar */
(()=>{const go=(h=location.hash)=>{const k=h.slice(1).split(/[?&]/)[0];if(!k||k==='templates'||k==='editor')return;document.querySelector(`#renaiPrimaryNav [data-route="${k}"],#renaiRestoredMenu [data-menu-route="${k}"]`)?.click()};
const first=(window.__h0=window.__h0||location.hash);addEventListener('load',()=>setTimeout(()=>go(first),600));addEventListener("hashchange",()=>go());})();
