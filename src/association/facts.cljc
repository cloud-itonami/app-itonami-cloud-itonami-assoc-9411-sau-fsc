(ns association.facts
  "Industry rule/history catalog for the Federation of Saudi Chambers
  (FSC, formerly Council of Saudi Chambers / CSC, renamed 2021) -- a
  41st industry-association-level source per ADR-2607141700
  (cloud-itonami-compliance-fact-federation). The FIRST entry aligned
  to ISIC 9411 (activities of business, employers, and professional
  membership organizations) -- a new ISIC code for this catalog,
  fitting for a chambers-of-commerce umbrella federation (distinct
  from the more common ISIC 6419 banking-association pattern). Fills
  Saudi Arabia's previously-open association-axis gap (noted honestly
  at tick 120) -- Saudi Arabia now has real, individually verified
  facts across ALL THREE axes (municipality:
  cloud-itonami-municipality-sau-riyadh, tick 119; country:
  cloud-itonami-iso3166-sau statute.facts, tick 120; association:
  this entry, tick 121).

  Both entries directly WebFetch-verified against fsc.org.sa's own
  'Establishment of FSC' page, which states verbatim: 'The Council
  was formed as per the Royal Decree # R/6 dated 30/04/1400 Hijri
  (March 1980) with its head office in Riyadh.' -- and separately
  confirms the organization began operational activities in 1401H
  (1981) after establishing its General Secretariat as the executive
  arm.

  No Wikidata Q-id was found for FSC/CSC specifically --
  organization.edn's :wikidata is deliberately omitted rather than
  guessed, matching the pattern used for BAP at tick 108.

  An association not in `catalog` has NO spec-basis, full stop; never
  fabricate one.")

(def catalog
  "association-slug -> vector of association-rule entries."
  {"fsc"
   [{:association-rule/id "fsc.founding-royal-decree-r6-1400h"
     :association-rule/title "FSC founding (Establishment of FSC)"
     :association-rule/association "fsc"
     :association-rule/isic "9411"
     :association-rule/country "SAU"
     :association-rule/kind :governance-program
     :association-rule/url "https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
     :association-rule/url-provenance :official-fsc-org-sa
     :association-rule/established-date "1980-03"
     :association-rule/retrieved-at "2026-07-17"
     :association-rule/topic #{:governance}}
    {:association-rule/id "fsc.operational-commencement-1401h"
     :association-rule/title "FSC operational commencement via General Secretariat (Establishment of FSC)"
     :association-rule/association "fsc"
     :association-rule/isic "9411"
     :association-rule/country "SAU"
     :association-rule/kind :governance-program
     :association-rule/url "https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
     :association-rule/url-provenance :official-fsc-org-sa
     :association-rule/established-date "1981"
     :association-rule/retrieved-at "2026-07-17"
     :association-rule/topic #{:governance}}]})

(defn spec-basis [association] (get catalog association))

(defn coverage
  ([] (coverage (keys catalog)))
  ([associations]
   (let [have (filter catalog associations)
         missing (remove catalog associations)]
     {:requested (count associations)
      :covered (count have)
      :covered-associations (vec (sort have))
      :missing-associations (vec (sort missing))
      :note (str "cloud-itonami-assoc-9411-sau-fsc Wave 0 (ADR-2607141700): "
                 (count (get catalog "fsc")) " FSC entries seeded "
                 "with fsc.org.sa citations. "
                 "Extend `association.facts/catalog`, never fabricate an id/url.")})))

(defn by-topic [association topic]
  (filterv #(contains? (:association-rule/topic %) topic) (spec-basis association)))
