# Audit & Patch Report — V1.4.8

## Changes
- Backup imports now validate schema, shape, counts, record IDs, asset keys and image payload types before storage writes.
- Card snapshot HTML is sanitized before being persisted from an imported backup.
- Import is guarded by compensating rollback for project records, asset records and RENAI localStorage values when a subsequent stage fails.
- Existing database names and store/keyPath contracts remain unchanged.

## Important limitation
IndexedDB cannot provide one atomic transaction spanning two separate databases plus localStorage. This implementation uses pre-import snapshots and compensating rollback, which substantially reduces partial-restore risk but is not equivalent to a single cross-database ACID transaction. A browser crash or storage quota failure during rollback can still require recovery from a separate backup.

## Not yet certified
No full browser automation or physical Android device test is claimed. Verify import/export, project opening, preview, undo/redo, image assets, PNG/PDF export and mobile layout before production use.
