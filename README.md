# cloud-itonami-assoc-9411-sau-fsc

Industry rule/history catalog for the **Federation of Saudi Chambers**
(FSC, formerly Council of Saudi Chambers / CSC, renamed 2021), aligned
to **ISIC 9411** (activities of business, employers, and professional
membership organizations) — the umbrella federation of the Saudi
chambers of commerce and industry, distinct from the more common ISIC
6419 banking-association pattern used for
[`-6419-jpn-zenginkyo`](https://github.com/cloud-itonami/cloud-itonami-assoc-6419-jpn-zenginkyo),
[`-6419-deu-bankenverband`](https://github.com/cloud-itonami/cloud-itonami-assoc-6419-deu-bankenverband),
[`-6419-fra-fbf`](https://github.com/cloud-itonami/cloud-itonami-assoc-6419-fra-fbf), and
[`-6419-aus-aba`](https://github.com/cloud-itonami/cloud-itonami-assoc-6419-aus-aba).
Part of the [`cloud-itonami`](https://github.com/cloud-itonami)
compliance-fact family (ADR-2607141700,
`cloud-itonami-compliance-fact-federation`, in `com-junkawasaki/root`).

## Checking it

```bash
kbb --backend sci scripts/verify-catalog.cljk          # structural, offline
kbb --backend sci scripts/verify-catalog.cljk --live   # fetch every source, require every span
kbb --backend sci scripts/gen-kotoba-port.cljk --check # the .kotoba port matches the data
kbb -M:test                          # .cljc and .kotoba, field by field
```

`--live` does not ask whether a citation resolves. It asks whether the
document still says the thing the entry says it says: every
`:association-rule/source-quote` must still be found in the page its
`:association-rule/url` serves. Exit is three-valued — `0` checked and
clean, `1` findings, `2` refused (could not check, which must not leave
the same trace as checked-and-fine).

## Sourcing: the first-party site is gone, so every URL is an archive

fsc.org.sa served this catalog's pages until at least 2026-02 — one
snapshot still carries a 2026 copyright line. It now answers a single
Arabic *coming soon* placeholder, and **every deep path under it
returns 404**, including
`/about-fsc/introduction-about-csc/establ-of-csc/`.

That path is the one the two entries this repo shipped with cited.
Those citations were dead, and **a dead citation is indistinguishable
from a live one until something fetches it** — nothing here did, so
they sat in the catalog as evidence while supporting nothing. They are
the first two entries now, repaired: same claims, same words, pointing
at a Wayback snapshot that can actually be read.

The claims are still FSC speaking about itself; the Wayback Machine is
only who serves that speech today, and
`:url-provenance :official-fsc-org-sa-archived` says both halves. The
verifier reads the *original* URL back out of the snapshot path and
requires it to be an `fsc.org.sa` page, because "served by
web.archive.org" is a thing any page in the world can be.

Three distinct sources, all verified live:

| page | entries |
|---|---|
| Establishment of FSC | founding, operational commencement, 28 chambers, board, chairman term limit, executive committee, General Secretariat, 32 national committees, 31 business councils |
| FSC and Saudi Chambers of Commerce Relationship | chambers formed by ministerial decision, legal personality, sole legitimate representative, role in drafting regulations |
| Vision 2030 — Vision Realization Office | VRO formed by board decision M/90/3 |

## Dates at the precision the source gives, and no finer

Two entries are dated: one month-precise (`March 1980`, printed in
parentheses after the Hijri date) and one year-precise (`1401 H
(1981)`). Eleven describe a standing arrangement the page simply does
not date, and say so in `:date-unknown-because` rather than being
quietly undated. One — the Vision Realization Office decision — is
dated `23/3/1438H`, **in Hijri only**; converting that to a Gregorian
date would be this catalog's arithmetic rather than the source's claim,
so it too carries `:date-unknown-because`.

For a dated entry the verifier also requires the quote to *name* that
date. A span that is on the page but does not carry the date supports
some other entry, not this one — and reads identically until asked.

No personal names: the archived pages carry the sitting chairperson's
name in a sidebar on every page read here, and only institutional
titles are recorded (see `organization.edn`'s `:head-role-note`).

No Wikidata Q-id was found for FSC/CSC specifically —
`organization.edn`'s `:wikidata` is deliberately omitted rather than
guessed.

## Scope

A **read-only reference/archive** catalog — not an Advisor⊣Governor
actuation actor. It proposes or executes nothing on FSC's behalf.

Coverage is reported honestly (see `association.facts/coverage`): an
association not in `catalog` has **no spec-basis**, full stop — never
fabricate one.

## Data

- `src/association/facts.cljc` — the catalog, source of truth.
- `data/datascript-tx.edn` — the same catalog as DataScript tx-data
  (query it alongside other `cloud-itonami`/`etzhayyim` compliance-fact
  sources via `com-junkawasaki/root`'s
  `scripts/compliance-fact-query.cljs`). This is what both scripts read.
- `src/association_facts.kotoba` — **generated** by
  `scripts/gen-kotoba-port.cljs`; do not hand-edit. It reaches the
  Kotoba oracle, wasm and both native ISAs, which the `.cljc` cannot.
  `test/association_facts_kotoba_parity_test.clj` compares every field
  of every entry against the `.cljc`, so it cannot drift silently.
- `schema/association-rule.edn` — DataScript schema.

## License

AGPL-3.0-or-later (matches the `cloud-itonami-iso3166-*` /
`-municipality-*` / `-assoc-*` / `-lei-*` convention). Policy text
itself remains FSC's; this repo stores only citation metadata
(id/title/url/dates) and short verbatim spans quoted for verification,
not full text.
