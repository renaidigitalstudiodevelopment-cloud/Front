/* RENAI GVTL Identity Studio V1.4.0 — navigation, templates, export and storage restoration. */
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
      <header><strong>RENAI GVTL · MENU UTAMA</strong><button type="button" data-close-menu aria-label="Tutup menu">✕</button></header>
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
  const settingsRoot = document.querySelector('[data-renai-settings-root]');
  if (settingsRoot) {
    const theme = $('renaiAppTheme');
    const storedTheme = localStorage.getItem('renai-theme-v157') || 'system';
    if (theme) {
      theme.value = storedTheme;
      theme.addEventListener('change', () => {
        if (theme.value === 'system') document.documentElement.removeAttribute('data-renai-theme');
        else document.documentElement.setAttribute('data-renai-theme', theme.value);
        try { localStorage.setItem('renai-theme-v157', theme.value); } catch (_) {}
      });
      if (storedTheme !== 'system') document.documentElement.setAttribute('data-renai-theme', storedTheme);
    }
    const status = $('renaiStorageStatus');
    const details = $('renaiStorageDetails');
    const setStatus = (title, detail, good = true) => {
      if (status) { status.textContent = title; status.dataset.state = good ? 'ok' : 'error'; }
      if (details) details.textContent = detail;
    };
    function openDb(name, store) {
      return new Promise((resolve, reject) => {
        const req = indexedDB.open(name);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }
    async function readAll(name, store) {
      const db = await openDb(name, store);
      try { return await new Promise((resolve, reject) => { const tx = db.transaction(store, 'readonly'); const req = tx.objectStore(store).getAll(); req.onsuccess = () => resolve(req.result || []); req.onerror = () => reject(req.error); }); }
      finally { db.close(); }
    }
    async function testStorage() {
      setStatus('Memeriksa penyimpanan…', 'Menguji localStorage dan IndexedDB proyek/aset.');
      try {
        const probe = '__renai_storage_probe__'; localStorage.setItem(probe, 'ok'); localStorage.removeItem(probe);
        const [projects, assets] = await Promise.all([
          readAll('renai-gvtl-projects-v151', 'projects'),
          readAll('renai-gvtl-studio-assets-v106', 'assets')
        ]);
        let estimate = '';
        if (navigator.storage?.estimate) { const e = await navigator.storage.estimate(); if (e.quota) estimate = ` · Kuota ${(e.usage / 1048576).toFixed(1)} MB / ${(e.quota / 1048576).toFixed(0)} MB`; }
        let dbInfo = '';
        if (typeof indexedDB.databases === 'function') {
          const all = await indexedDB.databases();
          dbInfo = ' · DB: ' + all.filter(x => /^renai-/i.test(x.name || '')).map(x => `${x.name} (v${x.version || '?'})`).join('; ');
        }
        setStatus('Penyimpanan terhubung', `Origin: ${location.origin} · ${projects.length} proyek · ${assets.length} aset tersimpan${estimate}${dbInfo}`, true);
      } catch (err) { setStatus('Penyimpanan bermasalah', `${err.message || err} Periksa izin data situs dan pastikan alamat serta port localhost tetap sama.`, false); }
    }
    $('renaiTestStorage')?.addEventListener('click', testStorage);
    testStorage();
    $('renaiPersistStorage')?.addEventListener('click', async () => {
      try { const ok = await navigator.storage?.persist?.(); setStatus(ok ? 'Penyimpanan persisten aktif' : 'Permintaan belum disetujui browser', ok ? 'Browser akan berusaha melindungi data situs dari pembersihan otomatis.' : 'Periksa pengaturan penyimpanan situs pada browser.'); }
      catch (e) { setStatus('Tidak dapat mengaktifkan penyimpanan persisten', e.message || String(e), false); }
    });
    $('renaiBackupData')?.addEventListener('click', async () => {
      try {
        const [projects, assets] = await Promise.all([readAll('renai-gvtl-projects-v151', 'projects'), readAll('renai-gvtl-studio-assets-v106', 'assets')]);
        const local = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && (k.startsWith('renai-') || k.startsWith('renai_'))) local[k] = localStorage.getItem(k); }
        const db = await openDb('renai-gvtl-studio-assets-v106', 'assets');
        const assetPairs = await new Promise((resolve, reject) => { const tx = db.transaction('assets', 'readonly'); const store = tx.objectStore('assets'); const keys = store.getAllKeys(); const vals = store.getAll(); tx.oncomplete = () => resolve(keys.result.map((k, i) => [k, vals.result[i]])); tx.onerror = () => reject(tx.error); }); db.close();
        const payload = { app: 'RENAI GVTL Identity Studio', schema: 1, exportedAt: new Date().toISOString(), projects, assets: assetPairs, localStorage: local };
        const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `RENAI-GVTL-BACKUP-${new Date().toISOString().slice(0,10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1500);
        setStatus('Backup berhasil dibuat', `${projects.length} proyek dan ${assets.length} aset dimasukkan ke file backup.`);
      } catch (e) { setStatus('Backup gagal', e.message || String(e), false); }
    });
    // V1.4.8: validate untrusted backup data before writing anything to storage.
    const BACKUP_LIMIT_BYTES = 100 * 1024 * 1024;
    const BACKUP_MAX_RECORDS = 10000;
    const BACKUP_MAX_ITEM_BYTES = 12 * 1024 * 1024;
    const isPlainObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value) && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);
    const jsonBytes = (value) => new Blob([JSON.stringify(value)]).size;
    function sanitizeSnapshotHtml(html) {
      if (typeof html !== 'string' || html.length > BACKUP_MAX_ITEM_BYTES) throw new Error('Markup kartu dalam backup tidak valid atau terlalu besar.');
      const template = document.createElement('template');
      template.innerHTML = html;
      template.content.querySelectorAll('script,iframe,object,embed,base,meta,link,form,style,foreignObject').forEach(node => node.remove());
      template.content.querySelectorAll('*').forEach(node => {
        [...node.attributes].forEach(attr => {
          const name = attr.name.toLowerCase();
          const value = String(attr.value || '').trim().replace(/[\u0000-\u0020]+/g, '').toLowerCase();
          const dangerousStyle = name === 'style' && /(url\s*\(|expression\s*\(|-moz-binding|behavior\s*:)/i.test(attr.value);
          const dangerousSet = name === 'srcset' && /(javascript:|vbscript:|data:text\/html)/i.test(attr.value);
          if (name.startsWith('on') || name === 'srcdoc' || name === 'formaction' || dangerousStyle || dangerousSet || ((name === 'href' || name === 'src' || name === 'xlink:href' || name === 'action') && (value.startsWith('javascript:') || value.startsWith('vbscript:') || value.startsWith('data:text/html')))) node.removeAttribute(attr.name);
        });
      });
      return template.innerHTML;
    }
    function validateBackup(data) {
      if (!isPlainObject(data) || data.app !== 'RENAI GVTL Identity Studio' || data.schema !== 1) throw new Error('Format atau versi file backup tidak didukung.');
      if (!Array.isArray(data.projects) || !Array.isArray(data.assets)) throw new Error('Daftar proyek atau aset tidak ditemukan.');
      if (data.projects.length > BACKUP_MAX_RECORDS || data.assets.length > BACKUP_MAX_RECORDS) throw new Error('Jumlah record backup melebihi batas aman.');
      const seenProjects = new Set();
      const projects = data.projects.map((record) => {
        if (!isPlainObject(record) || !['string','number'].includes(typeof record.id) || String(record.id).length < 1 || String(record.id).length > 256) throw new Error('Terdapat record proyek tanpa ID yang valid.');
        const id = String(record.id); if (seenProjects.has(id)) throw new Error('Backup memiliki ID proyek duplikat: ' + id); seenProjects.add(id);
        if (jsonBytes(record) > BACKUP_MAX_ITEM_BYTES) throw new Error('Salah satu data proyek melebihi batas 12 MB.');
        const copy = JSON.parse(JSON.stringify(record));
        const texts = copy.data && copy.data.texts;
        if (isPlainObject(texts)) Object.keys(texts).forEach(k => { if (typeof texts[k] === 'string') texts[k] = sanitizeSnapshotHtml(texts[k]); });
        const cards = copy.data && copy.data.cards;
        if (isPlainObject(cards)) ['front','back','frontCard','backCard'].forEach(side => { if (isPlainObject(cards[side]) && typeof cards[side].html === 'string') cards[side].html = sanitizeSnapshotHtml(cards[side].html); });
        return copy;
      });
      const seenAssets = new Set();
      const assets = data.assets.map((pair) => {
        if (!Array.isArray(pair) || pair.length !== 2 || !['string','number'].includes(typeof pair[0])) throw new Error('Format record aset tidak valid.');
        const key = String(pair[0]); if (!key || key.length > 256 || seenAssets.has(key)) throw new Error('Key aset kosong, terlalu panjang, atau duplikat.'); seenAssets.add(key);
        const value = pair[1];
        if (typeof value !== 'string' || value.length > BACKUP_MAX_ITEM_BYTES || !/^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml);base64,/i.test(value)) throw new Error('Aset ' + key + ' bukan gambar base64 yang didukung atau terlalu besar.');
        return [pair[0], value];
      });
      const local = data.localStorage === undefined ? {} : data.localStorage;
      if (!isPlainObject(local)) throw new Error('Data preferensi backup tidak valid.');
      const localEntries = Object.entries(local);
      if (localEntries.length > 2000) throw new Error('Jumlah preferensi backup melebihi batas aman.');
      localEntries.forEach(([key,value]) => {
        if (!(key.startsWith('renai-') || key.startsWith('renai_')) || typeof value !== 'string' || value.length > BACKUP_MAX_ITEM_BYTES) throw new Error('Ditemukan preferensi backup dengan nama atau nilai yang tidak valid.');
      });
      return { projects, assets, localStorage: Object.fromEntries(localEntries) };
    }
    async function getByKeys(dbName, storeName, keys) {
      const db = await openDb(dbName, storeName);
      try { return await new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readonly'), store = tx.objectStore(storeName), out = new Map();
        keys.forEach(key => { const req = store.get(key); req.onsuccess = () => { if (req.result !== undefined) out.set(String(key), req.result); }; req.onerror = () => reject(req.error); });
        tx.oncomplete = () => resolve(out); tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error || new Error('Pembacaan data cadangan dibatalkan.'));
      }); } finally { db.close(); }
    }
    async function writeRecords(dbName, storeName, records, keyOf, previous) {
      const db = await openDb(dbName, storeName);
      try { await new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readwrite'), store = tx.objectStore(storeName);
        records.forEach(record => { if (store.keyPath) store.put(record); else store.put(record.value, record.key); });
        tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error || new Error('Transaksi penyimpanan dibatalkan.'));
      }); } finally { db.close(); }
    }
    async function rollbackRecords(dbName, storeName, keys, previous) {
      const db = await openDb(dbName, storeName);
      try { await new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readwrite'), store = tx.objectStore(storeName);
        keys.forEach(key => { const old = previous.get(String(key)); if (old === undefined) store.delete(key); else if (store.keyPath) store.put(old); else store.put(old, key); });
        tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error || new Error('Rollback dibatalkan.'));
      }); } finally { db.close(); }
    }
    $('renaiRestoreBackup')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0]; if (!file) return;
      let projectKeys = [], assetKeys = [], previousProjects = new Map(), previousAssets = new Map(), previousLocal = new Map();
      let projectsWritten = false, assetsWritten = false, localWritten = false;
      try {
        if (file.size > BACKUP_LIMIT_BYTES) throw new Error('File backup melebihi batas 100 MB.');
        const parsed = JSON.parse(await file.text());
        const data = validateBackup(parsed);
        projectKeys = data.projects.map(record => record.id);
        assetKeys = data.assets.map(pair => pair[0]);
        [previousProjects, previousAssets] = await Promise.all([
          getByKeys('renai-gvtl-projects-v151', 'projects', projectKeys),
          getByKeys('renai-gvtl-studio-assets-v106', 'assets', assetKeys)
        ]);
        Object.keys(data.localStorage).forEach(key => previousLocal.set(key, localStorage.getItem(key)));
        await writeRecords('renai-gvtl-projects-v151', 'projects', data.projects, record => record.id, previousProjects); projectsWritten = true;
        await writeRecords('renai-gvtl-studio-assets-v106', 'assets', data.assets.map(([key,value]) => ({key,value})), record => record.key, previousAssets); assetsWritten = true;
        localWritten = true;
        Object.entries(data.localStorage).forEach(([key,value]) => localStorage.setItem(key, value));
        setStatus('Backup berhasil dipulihkan', `${data.projects.length} proyek dan ${data.assets.length} aset divalidasi dan dipulihkan. Muat ulang aplikasi untuk memuat data terbaru.`);
      } catch (err) {
        const rollbackErrors = [];
        if (localWritten) { try { previousLocal.forEach((value,key) => value === null ? localStorage.removeItem(key) : localStorage.setItem(key,value)); } catch (rollbackError) { rollbackErrors.push('preferensi lokal: ' + rollbackError.message); } }
        if (assetsWritten) { try { await rollbackRecords('renai-gvtl-studio-assets-v106', 'assets', assetKeys, previousAssets); } catch (rollbackError) { rollbackErrors.push('aset: ' + rollbackError.message); } }
        if (projectsWritten) { try { await rollbackRecords('renai-gvtl-projects-v151', 'projects', projectKeys, previousProjects); } catch (rollbackError) { rollbackErrors.push('proyek: ' + rollbackError.message); } }
        const suffix = rollbackErrors.length ? ' PERINGATAN: rollback tidak lengkap (' + rollbackErrors.join('; ') + '). Jangan tutup halaman sebelum membuat backup data yang masih tersedia.' : ' Perubahan parsial dibatalkan sejauh memungkinkan; data lama pada record yang disentuh dipulihkan.';
        setStatus('Pemulihan backup gagal', (err.message || String(err)) + suffix, false);
      } finally { e.target.value = ''; }
    });
    $('renaiClearAllData')?.addEventListener('click', async () => {
      if (!confirm('Hapus SEMUA proyek, foto, logo, background, tanda tangan, preferensi, dan data RENAI GVTL dari browser ini? Buat backup terlebih dahulu jika masih diperlukan.')) return;
      try {
        const keys = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && (k.startsWith('renai-') || k.startsWith('renai_'))) keys.push(k); }
        keys.forEach(k => localStorage.removeItem(k));
        const known = ['renai-gvtl-projects-v151','renai-gvtl-studio-assets-v106','renai-gvtl-studio-assets-v104'];
        let names = known;
        if (indexedDB.databases) { try { const all = await indexedDB.databases(); names = [...new Set([...known, ...all.filter(x => /^renai-/i.test(x.name || '')).map(x => x.name)])]; } catch (_) {} }
        await Promise.all(names.map(name => new Promise(resolve => { const req = indexedDB.deleteDatabase(name); const timer = setTimeout(resolve, 2500); req.onsuccess = req.onerror = req.onblocked = () => { clearTimeout(timer); resolve(); }; })));
        setStatus('Data RENAI GVTL dihapus', 'Muat ulang halaman untuk memulai dengan penyimpanan kosong.');
        setTimeout(() => location.href = './index.html', 900);
      } catch (err) { setStatus('Penghapusan data tidak selesai', err.message || String(err), false); }
    });
  }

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
