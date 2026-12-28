/* RENAI GVTL V1.4.2 — fix real photo-frame geometry, template presets and navigation routes. */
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
      home:'./index.html',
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
