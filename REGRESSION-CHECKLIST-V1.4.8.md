# Regression Checklist — V1.4.8

Run in a real browser profile with a disposable copy of existing data first.

- [ ] Create a project, edit fields, save, reload, and reopen it.
- [ ] Upload each supported image type and verify persistence after reload.
- [ ] Export a backup containing at least one project and multiple assets.
- [ ] Import a valid backup into a test profile and verify project and asset records.
- [ ] Import malformed JSON and confirm no database writes occur.
- [ ] Import a backup containing an event-handler attribute or script in card HTML; confirm the imported snapshot is sanitized.
- [ ] Test oversized backup file rejection.
- [ ] Simulate an asset-store write failure and verify project records touched by the import are rolled back.
- [ ] Simulate localStorage quota failure and verify touched IndexedDB records are rolled back.
- [ ] Verify existing records not present in the backup remain untouched (merge semantics).
- [ ] Test live preview, front/back switching, undo/redo, template changes, PNG export and PDF/print.
- [ ] Repeat key flows on Android Chrome and desktop Chrome.
