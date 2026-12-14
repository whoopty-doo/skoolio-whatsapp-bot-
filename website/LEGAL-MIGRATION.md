# Published PlaySmart policies

Migrated from the public Skoolio WordPress REST API on 14 December 2026 at the owner's request. This migration preserves published wording and dates; it does not draft new policy terms or independently verify the operational/legal statements in those documents.

| Markdown file | Canonical route | Preserved WordPress route |
| --- | --- | --- |
| `src/content/legal/privacy.en.md` | `/privacy/` | `/playsmart-privacy-policy/` |
| `src/content/legal/terms.en.md` | `/terms/` | `/playsmart-terms/` |
| `src/content/legal/refunds.en.md` | `/refunds/` | `/playsmart-refund-policy/` |
| `src/content/legal/cancellation.en.md` | `/cancellation/` | `/playsmart-cancelation-policy/` |
| `src/content/legal/centre-parent-student.en.md` | `/centre-parent-student/` | `/playsmart-tenant-parent-student-policy/` |

All original paths render the complete document directly, without a login or redirect. The original single-l spelling of `cancelation` is intentionally preserved. Canonical metadata points to the shorter routes. All routes also work under `/af/`, with Afrikaans navigation and a visible explanation that the published document is in English. The policy article itself has `lang="en"`. No Afrikaans legal translation has been invented.

When a published Afrikaans translation is supplied, add a separate Markdown file with the same `slug`, `locale: af` and its own source metadata. The routes will select that translation automatically; absent translations continue to use the English source. The original URL aliases remain available in both languages.

`account-deletion.en.md` reproduces section 19 of the published privacy policy, with a descriptive page title. Its page explicitly identifies it as an excerpt and links to the full policy. Update this excerpt whenever section 19 changes.

Each document records `sourceUrl`, the WordPress `sourceModified` timestamp, and `sourceTextSha256`. The hash represents the decoded source text with whitespace removed, so formatting changes do not change its meaning. These are historical provenance fields: if policy wording is later amended, retain its source/version history rather than implying WordPress published the amendments. `published-source` means imported from a published document, not a new legal approval or compliance finding.

The privacy document says “Last Updated: 11 December 2026”; WordPress reports a modification on 12 December. Both values are retained in their respective places. Dates have not been silently reconciled or changed to the migration date.

## Verification

After `npm run build`, run `python3 scripts/verify-legal.py` to compare every rendered policy route against its recorded source text hash. This uses only Python's standard library. Intentional policy amendments require a corresponding source/version and checksum update; formatting changes do not.

- All five rendered documents match their WordPress source text after whitespace normalisation, including heading/list content and punctuation.
- The account-deletion excerpt matches source section 19, excluding its added descriptive page title.
- The same comparisons cover all 22 canonical, legacy and Afrikaans routes.
- The browser checks cover original policy URLs, language disclosure, contents links and responsive layout.

The WordPress origin at `skoolio.co.za` is unchanged. The new site serves these routes on its Pages address and will serve them on `www.skoolio.co.za` once the pending DNS change is completed. Moving the apex `skoolio.co.za` itself is a separate routing change; no apex, email or application records were modified by this migration.
