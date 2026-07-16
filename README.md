# cloud-itonami-assoc-9411-sau-fsc

Industry rule/history catalog for the **Federation of Saudi Chambers**
(FSC, formerly Council of Saudi Chambers / CSC, renamed 2021) — the
FIRST entry aligned to **ISIC 9411** (activities of business,
employers, and professional membership organizations), a new ISIC
code for this catalog (distinct from the more common ISIC 6419
banking-association pattern used for
[`-6419-jpn-zenginkyo`](https://github.com/cloud-itonami/cloud-itonami-assoc-6419-jpn-zenginkyo),
[`-6419-deu-bankenverband`](https://github.com/cloud-itonami/cloud-itonami-assoc-6419-deu-bankenverband),
[`-6419-fra-fbf`](https://github.com/cloud-itonami/cloud-itonami-assoc-6419-fra-fbf),
[`-6419-aus-aba`](https://github.com/cloud-itonami/cloud-itonami-assoc-6419-aus-aba),
[`-6419-are-ubf`](https://github.com/cloud-itonami/cloud-itonami-assoc-6419-are-ubf),
[`-6419-vnm-vnba`](https://github.com/cloud-itonami/cloud-itonami-assoc-6419-vnm-vnba),
[`-6419-phl-bap`](https://github.com/cloud-itonami/cloud-itonami-assoc-6419-phl-bap),
[`-6419-esp-aeb`](https://github.com/cloud-itonami/cloud-itonami-assoc-6419-esp-aeb),
[`-6419-tur-tbb`](https://github.com/cloud-itonami/cloud-itonami-assoc-6419-tur-tbb), and
[`-6419-nga-cibn`](https://github.com/cloud-itonami/cloud-itonami-assoc-6419-nga-cibn)).
Part of the [`cloud-itonami`](https://github.com/cloud-itonami)
compliance-fact family (ADR-2607141700,
`cloud-itonami-compliance-fact-federation`, in `com-junkawasaki/root`).

## Sourcing note

This repo fills Saudi Arabia's previously-open association-axis gap
(noted honestly at tick 120). Saudi Arabia now has real, individually
verified facts across all three axes: municipality
([`cloud-itonami-municipality-sau-riyadh`](https://github.com/cloud-itonami/cloud-itonami-municipality-sau-riyadh)),
country
([`cloud-itonami-iso3166-sau`](https://github.com/cloud-itonami/cloud-itonami-iso3166-sau)),
and association (this repo).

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
- `schema/association-rule.edn` — DataScript schema.
- `data/datascript-tx.edn` — derived DataScript tx-data (query this
  alongside other `cloud-itonami`/`etzhayyim` compliance-fact sources via
  `com-junkawasaki/root`'s `scripts/compliance-fact-query.cljs`).

Both entries directly WebFetch-verified against `fsc.org.sa`'s own
"Establishment of FSC" page: the Royal Decree No. R/6 founding (March
1980) and the 1981 operational commencement via the General
Secretariat.

## License

AGPL-3.0-or-later (matches the `cloud-itonami-iso3166-*` /
`-municipality-*` / `-assoc-*` / `-lei-*` convention). Policy text
itself remains FSC's; this repo stores only citation metadata
(id/title/url/dates), not full text.
