/* RENAI GVTL V1.4.1 — profile photo ratio presets + safe IndexedDB diagnostics. */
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
