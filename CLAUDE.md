# HA Cards

Public repository for the Home Assistant community.

- Commit messages, code comments, test titles, error messages, issues and release notes are in English.
- `README.md` is English, `README.de.md` is its German counterpart; change both together.
- UI texts live in `src/i18n.ts` (en and de); a test checks that both have the same keys and placeholders.
- Before committing: `npm test`, `npm run typecheck`, `npm run build`; commit `dist/ha-cards.js` with the source.
