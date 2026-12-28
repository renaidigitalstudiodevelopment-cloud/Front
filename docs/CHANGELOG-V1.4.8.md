# RENAI GVTL Identity Studio — V1.4.8

## Security & Storage Integrity Repair

- Added strict validation for backup schema, record counts, project IDs, asset keys, image data URLs, and RENAI localStorage entries.
- Added a 100 MB backup file limit and 12 MB per-record/value limit.
- Sanitizes stored front/back card snapshot HTML during backup import by removing executable elements, event-handler attributes, dangerous URL schemes, and embedded document content.
- Added per-record pre-import snapshots and compensating rollback if a later storage stage fails.
- Preserved the existing IndexedDB database names, object-store names, project keyPath, and merge-style restore behavior.
- Removed a no-op IndexedDB diagnostic expression.
- Updated cache-busting query strings for the restoration script in workspace and settings pages.

## Compatibility

This patch retains the V1.4.7 project and asset database identifiers and does not change the visual design or card dimensions. The restore operation continues to merge imported records by their existing keys rather than clearing the user's databases.

## Verification scope

Static syntax and archive-integrity checks are included in the release verification. Browser runtime, export rendering, and real-device Android behavior still require manual regression testing.
