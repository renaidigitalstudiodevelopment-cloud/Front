/* RENAI GVTL Identity Studio V1.3.9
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
