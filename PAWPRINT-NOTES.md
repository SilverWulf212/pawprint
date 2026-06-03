# Pawprint — white-label notes & AGPL-3.0 compliance

**Pawprint** is a white-label deployment of **Shelf** (`Shelf-nu/shelf.nu`), the
open-source asset-tracking platform, licensed **AGPL-3.0**. Deployed as a demo
for Omega at `https://pawprint.silverwulf.com`.

This file records what was changed and *why the deployment is license-compliant*.
It lives in the source tree, **not** in the product UI.

## Lineage

- Upstream: `https://github.com/Shelf-nu/shelf.nu`
- Forked at commit `72e5b6792bde2b3b4bda99228ef353cddecea753` (2026-06-03).
- License: GNU Affero General Public License v3.0 (`LICENSE`, kept verbatim).

## What we changed

UI / asset layer only — the product brand a user sees is "Pawprint":

- `apps/webapp/app/config/shelf.config.ts` — logo/favicon paths → `pawprint-*`,
  `emailPrimaryColor` → `#14857C`.
- `apps/webapp/app/root.tsx`, `.../utils/append-to-meta-title.ts` — page titles.
- `apps/webapp/app/emails/**` — logo, alt text, sign-offs, footers, subjects.
- `apps/webapp/app/routes/_auth+/_auth.tsx` — marketing link → pawprint.silverwulf.com.
- `apps/webapp/public/static/manifest.json` — PWA name/description/icon.
- Marketing logo alt, onboarding copy, PDF/QR watermarks, workspace branding
  labels, transactional email subjects/closings.
- New `pawprint-*` brand assets under `apps/webapp/public/static/`.

The runtime app is configured (not modified) to use a **self-hosted Supabase**
stack instead of Supabase cloud.

## What we did NOT change (AGPL requires this)

- `LICENSE` (AGPL-3.0) — kept verbatim.
- All copyright notices and license headers in source.
- Code identifiers, internal references, package names (`ShelfError`,
  `@shelf/webapp`, `shelf.config.ts`, etc.) — these are not user-facing brand.

The brand is hidden in the UI; the **lineage is not hidden in the source**. That
distinction is what AGPL permits.

## AGPL §13 (network-use) compliance

Pawprint is a *modified* AGPL program offered to users over a network, so we
must offer those users the **Complete Corresponding Source of the running,
modified version**, prominently.

How we satisfy it:

1. **Public source repo:** `https://github.com/SilverWulf212/pawprint` — a
   standalone public repo (not a private fork) containing *this exact tree*,
   AGPL `LICENSE` intact.
2. **Prominent in-app offer:** a "Source" link in the app footer points at that
   repo (added to the rendered UI — the one place AGPL forbids us from removing
   the source offer).
3. **Published source == running binary:** the deployed image is built from this
   tree at the published commit. Any change to the running app must be committed
   and pushed before/with deploy, so the offered source always matches the
   binary users interact with (§13 / §1 "Corresponding Source").

Brand may be hidden in the UI; the source offer and license may not.

## Re-applying after an upstream pull

This is a tracked fork. To take upstream changes: merge/rebase onto upstream,
re-verify the brand strings above (they may move), rebuild the image, **push the
updated source to the public repo before deploying**, and confirm the footer
"Source" link still resolves.
