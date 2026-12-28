# V1.4.5 — Reference-Accurate Card Layout

- Rebuilt landscape front/back sizing against the supplied CR80 reference proportions (85.60 × 53.98 mm).
- Removed the V1.4.4 `[data-v14]` selector exclusions that could bypass the readability baseline on editor-managed elements.
- Front: balanced 19% brand header, 19% portrait column, stronger name/role hierarchy, and card-relative details.
- Back: expanded two-column company details, full-width address, larger readable values, and a practical QR footprint.
- Preserved the existing editor scripts, project storage, templates, photo ratio controls, manual object movement, and export pipeline.
- Kept portrait templates and physical CR80 print sizing.
- Visual device/print QA remains required after deployment; CSS/source checks do not substitute for browser and printer validation.

# RENAI GVTL Identity Studio — Riwayat Perubahan Terpadu

Versi paket: **V1.3.5 — Structural Layout Repair**

Dokumen ini menggabungkan catatan rilis yang sebelumnya tersebar. Entri historis dipertahankan berdasarkan file changelog yang tersedia di paket sumber. Catatan audit dan pengujian dibedakan dari perubahan yang benar-benar diterapkan.


---

## Arsip: CHANGELOG-V1.0.md

# Changelog — RENAI GVTL Identity Studio V1.0

- Penamaan dan identitas antarmuka diperbarui ke V1.0.
- Struktur multi-halaman, navigasi, formulir perusahaan/identitas, pengelolaan proyek, upload aset, editor kartu, template dan modul yang tersedia pada referensi dipertahankan.
- Panel editor objek diperkuat dengan slider rotasi dan saturasi.
- Area sentuh slider diperbesar dan nilai slider dibuat lebih terbaca pada perangkat seluler.
- Ekspor JPG depan/belakang ditambahkan ke panel ekspor V14 yang sebelumnya hanya menampilkan PNG.
- Duplikasi ID tombol simpan pada panel editor dihilangkan.
- Tombol hapus semua data diperluas untuk menghapus database proyek V151 dan snapshot editor V14 setelah konfirmasi.
- Database dan key proyek V151/V152 tetap dipertahankan untuk kompatibilitas data lokal V163.
- Tidak mengaktifkan PWA/service worker baru.

---

## Arsip: CHANGELOG-V1.1.md

# RENAI GVTL Identity Studio V1.1

## Fokus rilis
Penyempurnaan kelancaran editor, ketelitian pengaturan, navigasi sisi kartu, dan konsistensi penyimpanan proyek.

## Perubahan
- Drag objek pada kartu dijadwalkan melalui `requestAnimationFrame`; posisi awal dan skala kartu dibaca sekali saat mulai drag agar tidak menghitung layout berulang pada setiap event pointer.
- Pengamatan perubahan DOM tidak lagi menjadwalkan autosave untuk perubahan posisi sementara saat drag berlangsung. Penyimpanan dijadwalkan setelah interaksi selesai.
- Semua slider mendapatkan tombol minus dan plus yang mengikuti nilai `step` slider, dibatasi nilai minimum/maksimum, dan tetap memicu event input/change asli.
- Penempatan objek mendukung nudging keyboard: panah = 1 px, Shift + panah = 10 px.
- Ditambahkan perataan cepat ke tengah horizontal dan vertikal untuk objek terpilih.
- Navigasi sisi aktif menampilkan status DEPAN/BELAKANG, menyaring daftar objek sesuai sisi, dan menyediakan tombol langsung menuju pengaturan sisi yang sedang diedit.
- Kontrol tipografi/kecerahan khusus depan atau belakang mengikuti sisi yang sedang aktif.
- Aksi simpan manual diserialkan ke antrean penyimpanan agar tidak berlomba dengan autosave.
- Tidak mengubah nama database IndexedDB V151 dan tidak menghapus data lokal lama.

## Fitur tambahan
- Tombol perataan cepat.
- Gerakan objek presisi menggunakan keyboard.
- Indikator konteks sisi kartu.
- Tombol stepper untuk seluruh slider, termasuk slider yang ditambahkan secara dinamis.

## Kompatibilitas
- Tetap menggunakan HTML/CSS/JavaScript statis dan dapat di-host pada GitHub Pages.
- Tidak menambahkan PWA atau service worker.
- Skema proyek dan database IndexedDB V151 dipertahankan.

---

## Arsip: CHANGELOG-V1.2.md

# RENAI GVTL Identity Studio V1.2

## Fokus rilis
Pemisahan Project Manager dan Editor, penyuntingan objek lebih rinci pada kedua sisi kartu, footer depan kiri/kanan independen, dan alur simpan-keluar yang lebih aman.

## Perubahan utama
- `projects.html` kini menjadi halaman Project Manager mandiri: daftar, pencarian, buat proyek, buka, duplikasi, ganti nama, dan hapus.
- `workspace.html` menjadi Editor. Membuka proyek dari Project Manager mengaktifkan ID proyek yang tepat lalu memuat snapshot proyek tersebut.
- Navigasi Proyek pada editor, navigasi bawah, menu, dan halaman sambutan diarahkan ke Project Manager.
- Editor memiliki bar proyek dengan nama aktif, status penyimpanan, dan tombol Simpan.
- Navigasi keluar melalui tautan Proyek menunggu penyimpanan IndexedDB sebelum berpindah halaman.
- Database IndexedDB `renai-gvtl-projects-v151` dan object store `projects` tetap dipakai; tidak ada migrasi atau penghapusan data lama.
- Footer depan tetap memiliki dua elemen teks yang terpisah: footer kiri dan nomor seri/footer kanan. Keduanya dapat dipilih dan diedit sendiri-sendiri atau dipilih sebagai satu kelompok.
- Object picker diperluas untuk nama, panggilan, jabatan, tanggal lahir, status, telepon, nama perusahaan, tagline, footer kiri/kanan, alamat, masa berlaku, catatan pengembalian, judul legal, dan caption QR.
- Semua objek dapat diduplikasi; panel editor menyediakan Salin dan Tempel. Kloning membersihkan ID HTML agar tidak terjadi benturan ID.
- Elemen logo, emblem depan, emblem belakang, QR, serta teks individual dapat dipilih dari daftar objek.
- Objek belakang dan depan difilter mengikuti sisi kartu aktif.

## Proyek baru
Project Manager mengambil struktur kartu awal dari `workspace.html` saat membuat proyek baru agar desain global lama tidak ikut terbawa ke proyek kosong.

## Kompatibilitas
- Hosting statis/GitHub Pages.
- Tidak mengaktifkan PWA atau service worker.
- Proyek V1.0/V1.1 yang ada pada database V151 tetap dapat dibuka.

---

## Arsip: CHANGELOG-V1.3.md

# CHANGELOG — RENAI GVTL Identity Studio V1.3

## UI/UX and navigation
- Redesigned the home dashboard with the RENAI GVTL identity, concise hero, primary actions, seven module shortcuts, and recent-project summary.
- Simplified home navigation to Beranda, Proyek, Template, and Setelan.
- Refined the Project Manager title, description, return-to-home link, and empty-state copy.
- Removed the global bottom navigation from the editor and removed its redundant Proyek editor-nav link.
- Updated the editor header to use a save-first Kembali action.

## Stability and compatibility
- Kept the existing IndexedDB database `renai-gvtl-projects-v151`, object store `projects`, active project key `renai-active-project-v151`, and workspace key `renai-project-workspace-v152`.
- Kept the existing editor, project persistence, asset, and export implementation.
- Removed the full-screen startup loader injection while retaining project initialization and autosave.
- Added save-first browser/Android Back handling for the editor.
- Added recent-project reading on the home page; this feature is read-only.

## Scope
- Export/print internals were not rebuilt. Export and print modules remain as in V1.2.

---

## Arsip: CHANGELOG-V1.3.1.md

# CHANGELOG — RENAI GVTL Identity Studio V1.3.1

## Editor navigation restoration
- Added a dedicated four-item Android Editor bottom navigation: Tampilan, Atur, Aset, and Desain.
- Kept the bottom navigation fixed to the viewport with Android safe-area padding and independent panel scrolling.
- Added active-state and category synchronization with the existing desktop editor navigation.
- Mapped Aset to the existing Design page's asset section; mapped Desain to the top of that page.
- Retained existing editor pages and their controls rather than replacing them with a new settings screen.

## Header and responsive refinement
- Made the project bar sticky and refined its spacing for narrow screens.
- Styled the return control as a clear arrow button while retaining its accessible label and existing save-first navigation handler.
- Kept the dedicated mobile bottom navigation hidden on desktop; the existing desktop editor navigation remains.

## Compatibility
- No IndexedDB database/store/key names were changed.
- No project IDs or stored asset records are intentionally modified.
- Existing rendering, card preview, object controls, project workflow, and export scripts remain in place.
- New functionality is isolated in `css/v1.3.1-editor-navigation.css` and `js/v1.3.1-editor-navigation.js`.

## Audit correction — V1.3.1.1
- Fixed the Editor return-link event conflict: the return link is no longer marked `data-project-hub`, preventing the earlier capture-phase project workflow listener from consuming the click.
- Consolidated return handling in `v1.3-navigation.js`; the project save flush is awaited before navigating to `projects.html`.
- Removed the redundant, unawaited V14 save click from the legacy project-exit handler.

---

## Arsip: CHANGELOG-V1.3.1.2.md

# RENAI GVTL Identity Studio — V1.3.1.2

## Fokus perbaikan
- Memperbaiki tombol `Kembali` pada Editor agar masuk ke alur penyimpanan dan navigasi Project Hub yang sudah ada.
- Menambahkan kembali atribut `data-project-hub` pada tautan `.renai-back-projects` di `workspace.html`.
- Dengan atribut tersebut, listener capture pada `js/v1.2-workflow.js` menangani klik lebih dahulu, mencegah navigasi langsung, menunggu `renaiFlushProjectSave()`, lalu menuju `projects.html`.
- Jika penyimpanan gagal, pengguna tetap berada di Editor dan menerima pesan kegagalan.

## Batas perubahan
- Tidak mengubah mesin rendering.
- Tidak mengubah nama database, object store, active-project key, workspace key, atau ID proyek.
- Tidak menghapus aset.
- Tidak mengubah sistem ekspor.
- Tidak mengganti keseluruhan UI; perubahan kode aplikasi hanya satu atribut pada tautan kembali.

---

## Arsip: CHANGELOG-V1.3.2-ANDROID.md

# RENAI GVTL Identity Studio V1.3.2 — Android layout patch

## Scope
Mobile/Android workspace layout only. Desktop layout and print/card physical dimensions are not changed.

## Changes
- Reworked the mobile workspace into a strict vertical viewport layout: project bar, card preview, scrollable editor sheet, and fixed four-item Editor navigation.
- Removed mobile overlap/clipping caused by the previous conflicting `.layout` flex/grid rules and the fixed-height workspace contract.
- Accounted for Android safe-area insets at the top and bottom, including gesture-navigation devices.
- Kept the preview within its own bounded region and scaled the landscape/portrait card preview to available space.
- Made only the active editor page scroll; controls use full-width touch-friendly fields and avoid horizontal overflow.
- Kept desktop breakpoints, project data logic, IndexedDB identifiers, save code, and physical print dimensions unchanged.

## Important
This is a front-end responsive layout patch. It does not migrate project data or change the local IndexedDB schema. Runtime/device verification must be reported separately from static checks.

---

## Arsip: CHANGELOG-V1.3.4-ANDROID.md

# RENAI GVTL V1.3.4 — Android navigation/layout correction

- Corrected stylesheet cascade order: the Android override is now loaded after all legacy stylesheets.
- Rebuilt phone layout as a compact preview region plus a separately scrolling editor panel.
- Kept the four bottom categories visible and touch-sized.
- Corrected Aset routing: it opens the Design page and scrolls the nested editor scroller directly to the Design assets heading (photo, logo, signature, emblem, card backgrounds).
- Desain opens the top of the card-format/design controls.
- Atur opens the identity data page; company and identity forms remain reachable through the existing in-page shortcut.
- Desktop styling and IndexedDB identifiers/schema were not intentionally changed.

---

## Arsip: CHANGELOG-V159.txt

RENAI GVTL Identity Studio V160 — CLEAN PACKAGE

- Menghapus file yang tidak direferensikan oleh halaman aktif atau runtime PWA.
- Menghapus ikon duplikat di assets/icons; ikon resmi tetap di /icons.
- Menghapus halaman projects-home.html yang tidak ditautkan oleh navigasi aktif.
- Menghapus js/app.js yang tidak dimuat oleh halaman aktif.
- Menghapus catatan deployment dan changelog versi lama dari paket distribusi.
- Memperbarui cache namespace dan query asset ke V160.
- Memperbarui daftar precache agar hanya menunjuk file yang masih ada.
- Mempertahankan editor.html sebagai jalur kompatibilitas.
- Tidak mengubah database proyek atau mekanisme penyimpanan pengguna.

---

## Arsip: CHANGELOG-V160.txt

RENAI GVTL Identity Studio V160 — Rendering, Print & PWA Stability

PERBAIKAN
- Menambahkan satu stylesheet rendering final untuk menstabilkan komposisi kartu vertikal.
- Merapikan proporsi header, foto, identitas, informasi, tanda tangan, footer, QR, dan emblem pada kartu vertikal.
- Menambahkan pemilihan orientasi halaman A4: otomatis, Portrait, atau Landscape.
- Orientasi otomatis mengikuti format kartu: horizontal ke A4 Landscape, vertikal ke A4 Portrait.
- Mempertahankan ukuran fisik kartu PVC 85,60 × 53,98 mm atau 53,98 × 85,60 mm pada kertas A4.
- Menghapus penyalinan seluruh computed CSS pada salinan cetak karena dapat membekukan ukuran viewport editor.
- Memperbaiki aturan halaman terakhir agar cetak satu sisi tidak menyisakan halaman kosong.

PWA
- Menghapus pemanggilan registration.update() pada setiap pemuatan halaman.
- Memperbaiki precache agar menggunakan URL absolut terhadap scope aplikasi, termasuk GitHub Pages project-site.
- Menghapus aset background yang tidak tersedia dari daftar precache.
- Menambahkan ikon PWA 192 px dan 512 px yang sebelumnya dirujuk tetapi tidak tersedia.
- Menghindari penyimpanan respons HTTP gagal/404 ke cache.
- Menambahkan fallback offline untuk halaman utama dan halaman offline.
- Memperbarui namespace cache dan query asset menjadi V160.

AUDIT
- Seluruh 16 file JavaScript lolos node --check.
- Seluruh stylesheet lolos parsing CSS tanpa error.
- Seluruh halaman HTML lolos pemeriksaan ID duplikat.
- Seluruh referensi lokal HTML dan aset precache ditemukan.
- Manifest PWA valid JSON.

BATAS PENGUJIAN
- Pengujian visual browser, simulasi dialog cetak, unduhan PNG/JPG, instalasi PWA pada GitHub Pages, dan cetak fisik belum dapat dinyatakan lulus dalam lingkungan audit ini.
- Data IndexedDB dan LocalStorage tidak dihapus atau dimigrasikan.

---

## Arsip: CHANGELOG-V161.txt

RENAI GVTL Identity Studio V162 — Website-only cleanup

- Menghapus PWA manifest dan seluruh deklarasi instalasi.
- Menghapus Service Worker root dan core worker.
- Menghapus halaman offline dan skrip registrasi PWA.
- Menghapus ikon dan aset yang hanya digunakan oleh PWA.
- Menghapus tombol instalasi, event beforeinstallprompt, serta panel pemeriksaan pembaruan PWA.
- Menambahkan migrasi ringan untuk melepas Service Worker RENAI lama dan menghapus cache RENAI yang sudah tidak digunakan.
- Migrasi tidak menghapus Local Storage maupun IndexedDB.
- Mempertahankan editor, pengelolaan proyek, aset, dan fitur desain.
- Memperbarui cache-busting asset query menjadi V162.
- Memperbarui dokumentasi untuk deployment website statis GitHub Pages.

Catatan pengujian:
- Pemeriksaan sintaks JavaScript dan referensi file dilakukan setelah perubahan.
- Pengujian browser langsung, ekspor visual, cetak PDF, dan migrasi Service Worker pada domain GitHub Pages tetap memerlukan verifikasi setelah deployment.

---

## Arsip: CHANGELOG-V162.txt

RENAI GVTL IDENTITY STUDIO · V162

- Menambahkan lapisan CSS cetak final untuk ukuran kartu PVC horizontal dan vertikal.
- Menegaskan tata letak A4 satu kartu per halaman, terpusat, dengan orientasi portrait/landscape yang dapat dipilih.
- Mempertahankan pemisahan halaman depan dan belakang serta pilihan sisi cetak.
- Menghapus sisa metadata instalasi web-app dan teks pengaturan PWA yang tertinggal.
- Memperbarui cache-busting aset internal ke V162.
- Mempertahankan migrasi Service Worker lama tanpa menyentuh Local Storage maupun IndexedDB.
- Mencatat dependensi CDN dan pengujian visual/cetak yang masih perlu dilakukan.

---

## Arsip: CHANGELOG-V163.txt

RENAI GVTL IDENTITY STUDIO · V1.0

PERUBAHAN
- Menghilangkan background, border, outline, box-shadow, dan padding dekoratif dari logo perusahaan sisi depan.
- Menghilangkan bingkai lingkaran dan background pada emblem RG sisi depan tanpa mengubah seal-wrap maupun card-code.
- Menghilangkan bingkai, background, shadow, dan padding dari slot emblem RG sisi belakang serta gambarnya.
- Mempertahankan ukuran/posisi layout, object-fit: contain, dan alpha transparency file gambar asli.
- Menambahkan stylesheet khusus V1.0 paling akhir setelah lapisan CSS lama agar hasil editor, preview, ekspor berbasis DOM, dan cetak memakai aturan yang sama.
- Tidak mengubah JavaScript, mekanisme upload, struktur penyimpanan, template, ukuran kartu, atau alur ekspor.
- Tidak menghapus LocalStorage/IndexedDB dan tidak menambahkan PWA/manifest/service worker.

---

## V1.3.5 — Structural Layout Repair

### Perubahan layout
- Menambahkan satu lapisan CSS final yang secara eksplisit mengatur kontrak viewport Android, tinggi header proyek, tinggi area preview, panel editor, dan navigasi bawah.
- Menghilangkan stylesheet Android V1.3.2 dari urutan aktif workspace; layout Android kini ditangani oleh satu lapisan final V1.3.5 setelah stylesheet lama.
- Memperbaiki ruang scroll bawah editor dengan memperhitungkan tinggi navigasi aplikasi dan safe-area perangkat, sehingga bagian akhir formulir tidak berada di balik navigasi.
- Menetapkan batas ukuran preview dan menjaga rasio kartu horizontal 85,60 × 53,98 mm serta vertikal 53,98 × 85,60 mm di layar.
- Membatasi overflow horizontal pada formulir dan memperkuat ukuran minimum area sentuh.
- Menambahkan aturan pembungkusan teks untuk nama panjang, jabatan, alamat, email, dan detail kartu agar tidak menimpa elemen lain.
- Menjaga aturan ukuran fisik cetak tetap dikelola oleh stylesheet cetak yang sudah ada; CSS baru hanya mengatur preview dan layout aplikasi.

### Pembersihan paket
- Menggabungkan catatan perubahan historis menjadi dokumen ini.
- Menghapus laporan audit, laporan tes, catatan build, README terpisah, dan dokumen sementara dari paket distribusi.
- Mempertahankan seluruh halaman HTML, stylesheet CSS, dan modul JavaScript yang dirujuk agar navigasi, project manager, editor, dan workflow lama tidak terputus.
- Mempertahankan nama database IndexedDB, object store, key proyek, dan format data lokal. Tidak ada migrasi atau penghapusan data pengguna.

### Batas verifikasi
- Perubahan CSS dan struktur HTML diperiksa secara statis.
- Pengujian visual langsung pada browser Android, interaksi sentuh, IndexedDB, serta ekspor PNG/JPG/PDF harus tetap dilakukan pada perangkat target setelah paket dipasang.

## V1.3.6 — Adaptive Card Preview

- Reworked mobile live-card sizing to measure the available preview stage rather than derive card width from device viewport height.
- Enforced the CR80 physical aspect ratio for horizontal (85.6 × 53.98) and vertical (53.98 × 85.6) live previews.
- Added a final stylesheet loaded after legacy layers so older `!important` width rules cannot override preview geometry.
- Kept print/export physical dimensions and underlying project data structures unchanged.
- Browser zoom at 80%, 90%, 100%, or other supported levels should now scale the preview uniformly while preserving its aspect ratio.

### Verification status
- Source-level CSS and HTML patch applied.
- Runtime rendering on Android devices and browser zoom levels still requires device testing; no claim of visual runtime verification is made.


## V1.3.7 — Interface & Preview Repair

- Moved the LIVE CARD PREVIEW context label into the project header beside the Back navigation and project status.
- Moved the front/back selector buttons from the preview toolbar into the Tampilan (Appearance) section.
- Moved the side-edit status and “Atur sisi ini” action into the same Tampilan controls panel.
- Reworked mobile preview geometry to use the actual stage height and a fixed CR80 aspect ratio, avoiding container-query length units that may not be supported consistently by older Android WebViews.
- Increased the usable preview region on tall mobile screens and added a shorter-screen fallback.
- Refined the project header, Back control, project status, and Save control for a more consistent editor hierarchy.
- Preserved print dimensions, project data schema, IndexedDB logic, and existing card design elements.

### Verification status
- HTML structure and IDs checked for duplicate identifiers.
- JavaScript syntax checked with Node.js where available.
- CSS/HTML patch and ZIP integrity checked.
- Visual behavior at multiple Android browser zoom levels still requires device confirmation.


## V1.3.8 — Global UI Polish (2026-12-27)
- Added one shared global stylesheet for consistent typography, spacing, cards, boxed back links, and bottom navigation.
- Standardized the primary five-destination mobile navigation across landing pages and added a project-hub navigation bar.
- Corrected home menu typography, tile hierarchy, wrapping, and active navigation state.
- Preserved the existing identity theme, project storage, editor logic, card artwork, and print dimensions.


## V1.3.9 — Live Card Preview Reset & Polish
- Normalize object font scale and element scale to 100%, horizontal and vertical offsets to 0 px.
- Reset front/back typography and brightness controls to neutral defaults; restore background brightness to 72%.
- Clear stale per-object transforms and advanced inline overrides while preserving identity data, portrait files, logos, and card backgrounds.
- Normalize the active project snapshot after restore so legacy saved slider values no longer reapply.
- Improve portrait crop, image containment, and long-text wrapping within both card faces.
- Keep physical CR80 print dimensions and responsive preview ratio unchanged.


## V1.4.0 — Feature & Storage Restoration (2026-12-27)
- Replaced the four-tab editor strip with unified navigation: Tampilan, Atur, Desain, Template, Cetak, Menu.
- Combined design and asset access under one Desain destination; assets remain in the same scrollable design page.
- Exposed the existing ten-card template gallery, Sticker Studio, Bank Card Studio, and print/export module through navigation.
- Rebuilt the standalone application settings page with IndexedDB diagnostics, persistent-storage request, JSON backup/restore, and full app-data deletion.
- Added 1080, 1920, 3840 (4K UHD), and 4044 px image export choices while preserving physical PDF card dimensions.
- Changed the portrait window to square 1:1 geometry with cover fitting.
- Kept existing project and asset database names to preserve compatibility with saved projects.
- Important: browser storage is scoped to the exact origin (scheme, hostname, and port). Changing localhost ports creates a different storage namespace.


## V1.4.1 — IndexedDB diagnostics & flexible portrait ratios

- Removed hard-coded IndexedDB version 1 from the V1.4 settings diagnostic/backup opener. Existing database versions are now opened without forcing a downgrade.
- Storage checks now verify database existence and object-store presence, and report the browser origin and discovered RENAI database versions.
- Missing databases are reported instead of silently creating empty databases during diagnostics.
- Added selectable profile-photo frame ratios: identity/KTP portrait 3:4, 2:3, square 1:1, 4:5, landscape 3:2, wide 16:9, and original-image ratio.
- Photo ratio preference is stored locally and affects the portrait frame only; PVC card dimensions remain unchanged.


## V1.4.2 — Template layout & navigation repair
- Fixed the photo frame ratio override: V1.4.0 square `!important` rules no longer override the selected ratio.
- Added template-specific portrait ratios and distinct card compositions for all ten templates.
- Added a clear workflow guide and corrected menu destinations for Home, Bank Card Studio, and About.
- Template gallery links now deep-link to the exact selected template.
- IndexedDB logic intentionally unchanged because the user confirmed it is working normally.


## V1.4.2 — CR80 Card Proportion Standardization
- Standardized landscape card geometry to 85.60 × 53.98 mm (85.60 / 53.98 ratio).
- Added card-container-relative sizing for logo, seal, portrait, identity typography, metadata, QR, signature, and reverse-side details.
- Isolated responsive preview sizing from internal card proportions; preview scaling does not rescale internal layout independently.
- Preserved existing templates, portrait ratio controls, IndexedDB/project features, Sticker Studio, bank-card designs, and export workflows.
- Kept vertical template variants available with their own card-relative sizing.
- Added a physical geometry contract script and final stylesheet layer for the editor workspace.


## V1.4.8 — Security & Storage Integrity Repair
See `CHANGELOG-V1.4.8.md` and `AUDIT-REPORT-V1.4.8.md`.
