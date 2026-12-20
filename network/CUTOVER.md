# M4ST network consolidation: staged 2026-12-20

Target: four distinct public destinations, including Cloudflare Pages and three Vercel projects. No new project is required. This is a migration candidate, not a production cutover.

## Verify before changing any aliases or projects

1. Confirm the exact Cloudflare Pages build source and deployment; public site differs from the current flagship authority repository. Verify current portfolio claims, contact flow, route metadata and sanitized proof.
2. Record each existing deployment ID, production alias list, latest known good deployment, Git commit or uploaded source manifest, and any integrations/storage/dependencies. Back up all unique manually uploaded files before retirement, especially **m4stanuj** and **mast-designs-footer**, which contain additional bundled historical pages.
3. Build the design archive from repository snapshots: `node scripts/build-gallery.mjs && node scripts/verify-gallery.mjs`. Gallery previews use original repository artwork associated with each style. Historical archive pages are explicitly labelled and noindexed; their old technical claims are not current evidence.
4. Preview on the existing mast-anuj-site project (or a local static server); verify every archive route, images, mobile/keyboard interaction, external links, and 404s. Verify the project Git/root-directory configuration before setting root to repository root, build command to `node scripts/build-gallery.mjs && node scripts/verify-gallery.mjs`, output directory to `dist-gallery`, and framework to Other.
5. Test MAST workspace authentication/config review without exposing private configuration; it currently deploys from a non-main branch. Review production-hardening branch differences and choose a verified release commit, rather than overwriting production blindly.
6. Test Sky City production separately. The Nexus gateway preview is newer than its current production deployment; run build and WebGL/mobile smoke test, assess rights to any third-party media, then promote only after verification.
7. Stage the gallery and move professional identity links to the Cloudflare flagship. Preserve useful backlinks by validated redirects, including old path mappings. Confirm whether provider-assigned domains can be reassigned; where not supported, keep a minimal redirect project during migration or retain the old deployment until an approved retirement.
8. Do not delete/deactivate any project until unique files, domains, traffic, integrations, production aliases and rollback paths are verified and the exact retirement batch is approved. Recheck public routes after each cutover. Do not change billing, authentication, DNS or security access without explicit authorization.
9. Replace the legacy sites.json/README/footer inventory after actual cutover; until then keep it as historical inventory and use network/consolidation.json as the target mapping.

## Observed deployment facts

- One accessible Vercel team, 18 projects. Latest states: 16 READY and 2 BLOCKED; READY is not an HTTP or functional guarantee.
- m4st and m4stanuj.github.io both have blocked production deployments for the same commit and repository. Previous READY versions exist. Their deployment error link points to Vercel account configuration; build logs are empty, so exact cause is not proven.
- m4st-sky-city latest READY is a preview; production is older.
- mast-workspace production comes from codex/production-hardening-2026-11, not the main branch.
- Nine single-page style variants have separately uploaded deployments with distinct source file hashes. The archive uses current repository snapshots, not exact byte-for-byte deployment backups. Preserve exact deployed assets before cutover.
- Only one project exposes enabled Vercel Web Analytics in inspected project details. Obtain traffic and Search Console coverage before deciding redirects and decommissioning.

## Rollback

Before promotion, retain previous READY deployments and original project settings. Revert the gallery build-settings change and restore previous production deployment if any smoke check fails. Domain moves and retirement are separate, explicitly approved operations.
