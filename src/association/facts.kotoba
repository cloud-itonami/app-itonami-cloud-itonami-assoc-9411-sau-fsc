(ns association.facts
  "Industry rule/history catalog for the Federation of Saudi Chambers
  (FSC, formerly Council of Saudi Chambers / CSC, renamed 2021) -- an
  industry-association-level source per ADR-2607141700
  (cloud-itonami-compliance-fact-federation), aligned to ISIC 9411
  (activities of business, employers, and professional membership
  organizations). Saudi Arabia has real, individually verified facts
  across all three axes: municipality
  (cloud-itonami-municipality-sau-riyadh), country
  (cloud-itonami-iso3166-sau statute.facts), and association (this
  entry).

  Every entry carries the verbatim span its claim rests on
  (`:association-rule/source-quote`), the page that span was read from
  (`:association-rule/source-article`), and either how precisely that
  page dates the fact (`:association-rule/date-precision`) or why it
  gives no date at all (`:association-rule/date-unknown-because`).
  scripts/verify-catalog.cljs --live fetches each source and requires
  the span to still be there. A URL that resolves and does not support
  the claim looks exactly like one that does.

  THE FIRST-PARTY SITE IS GONE, AND THAT IS WHY EVERY :url IS AN
  ARCHIVE. fsc.org.sa served these pages until at least 2026-02 -- one
  of them still carries a 2026 copyright line. It now answers a single
  Arabic `coming soon` placeholder, and every deep path under it
  returns 404, including /about-fsc/introduction-about-csc/establ-of-csc/,
  which is the path the two entries this catalog shipped with cited.
  Those two citations were dead, and a dead citation is indistinguishable
  from a live one until something fetches it: nothing here did, so they
  sat as evidence while supporting nothing. They are the first two
  entries below, repaired -- same claims, same words, now pointing at a
  snapshot that can actually be read. The claims are still FSC speaking
  about itself; the Wayback Machine is only who serves that speech now.
  `:url-provenance` says both halves of that
  (`:official-fsc-org-sa-archived`), and the verifier reads the original
  URL back out of the snapshot path rather than accepting `served by
  web.archive.org` as provenance, which any page in the world can claim.

  DATES ARE RECORDED AT THE PRECISION THE SOURCE GIVES AND NO FINER.
  Two entries are dated -- one month-precise (`March 1980`, which the
  page prints in parentheses after the Hijri date) and one year-precise
  (`1401 H (1981)`). Eleven describe a standing arrangement that the
  page simply does not date. One, the Vision Realization Office
  decision, is dated `23/3/1438H` and in Hijri only; converting that to
  a Gregorian date would be this catalog's arithmetic rather than the
  source's claim, so it carries `:date-unknown-because` instead of a
  date the page never gave.

  NO PERSONAL NAMES. The archived pages carry the sitting chairperson's
  name in a sidebar on every page read for this catalog; institutional
  titles are recorded and personal names are not, matching
  organization.edn's `:head-role-note`.

  No Wikidata Q-id was found for FSC/CSC specifically --
  organization.edn's :wikidata is deliberately omitted rather than
  guessed, matching the pattern used for BAP at tick 108.

  An association not in `catalog` has NO spec-basis, full stop; never
  fabricate one.")

(def catalog
  "association-slug -> vector of association-rule entries."
  {"fsc"
   [
    {:association-rule/id "fsc.founding-royal-decree-r6-1400h"
     :association-rule/title "FSC was formed by Royal Decree R/6 of 30/04/1400 Hijri (March 1980), with its head office in Riyadh"
     :association-rule/association "fsc"
     :association-rule/isic "9411"
     :association-rule/country "SAU"
     :association-rule/kind :governance-program
     :association-rule/url "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
     :association-rule/url-provenance :official-fsc-org-sa-archived
     :association-rule/source-article "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
     :association-rule/source-quote "The Council was formed as per the Royal Decree # R/6 dated 30/04/1400 Hijri (March 1980) with its head office in Riyadh."
     :association-rule/established-date "1980-03"
     :association-rule/date-precision :month
     :association-rule/retrieved-at "2026-09-09"
     :association-rule/topic #{:governance}}
    {:association-rule/id "fsc.operational-commencement-1401h"
     :association-rule/title "FSC began its actual tasks in 1401 H (1981), once it had formed the General Secretariat as its executive arm"
     :association-rule/association "fsc"
     :association-rule/isic "9411"
     :association-rule/country "SAU"
     :association-rule/kind :governance-program
     :association-rule/url "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
     :association-rule/url-provenance :official-fsc-org-sa-archived
     :association-rule/source-article "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
     :association-rule/source-quote "When the Council formed its executive arm, the General Secretariat of the Council, it started its actual tasks as of 1401 H (1981)."
     :association-rule/established-date "1981"
     :association-rule/date-precision :year
     :association-rule/retrieved-at "2026-09-09"
     :association-rule/topic #{:governance}}
    {:association-rule/id "fsc.federation-of-28-saudi-chambers"
     :association-rule/title "FSC is the official federation for the 28 Saudi Chambers"
     :association-rule/association "fsc"
     :association-rule/isic "9411"
     :association-rule/country "SAU"
     :association-rule/kind :governance-program
     :association-rule/url "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
     :association-rule/url-provenance :official-fsc-org-sa-archived
     :association-rule/source-article "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
     :association-rule/source-quote "The Federation for Saudi Chambers of Commerce and Industry is the official federation for the 28 Saudi Chambers."
     :association-rule/date-unknown-because :source-states-a-standing-fact-without-a-date
     :association-rule/retrieved-at "2026-09-09"
     :association-rule/topic #{:governance :membership}}
    {:association-rule/id "fsc.board-of-directors-56-members-three-year-tenure"
     :association-rule/title "FSC's Board of Directors is drawn from member Chambers and totals 56 members with a tenure of three years"
     :association-rule/association "fsc"
     :association-rule/isic "9411"
     :association-rule/country "SAU"
     :association-rule/kind :governance-program
     :association-rule/url "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
     :association-rule/url-provenance :official-fsc-org-sa-archived
     :association-rule/source-article "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
     :association-rule/source-quote "The Board of Directors is composed of the heads of member Chambers and elected members from the board of directors of each Chamber. This makes the total number of members to 56 with a tenure of three years."
     :association-rule/date-unknown-because :source-states-a-standing-fact-without-a-date
     :association-rule/retrieved-at "2026-09-09"
     :association-rule/topic #{:board :governance}}
    {:association-rule/id "fsc.chairman-not-elected-for-two-successive-terms"
     :association-rule/title "The FSC board elects its Chairman and two Deputies at its first meeting, and the same Chairman may not be elected for two successive terms"
     :association-rule/association "fsc"
     :association-rule/isic "9411"
     :association-rule/country "SAU"
     :association-rule/kind :governance-program
     :association-rule/url "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
     :association-rule/url-provenance :official-fsc-org-sa-archived
     :association-rule/source-article "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
     :association-rule/source-quote "In its first meeting the board elects its Chairman and two Deputies. The same Chairman shall not be elected for two successive terms."
     :association-rule/date-unknown-because :source-states-a-standing-fact-without-a-date
     :association-rule/retrieved-at "2026-09-09"
     :association-rule/topic #{:board :governance}}
    {:association-rule/id "fsc.executive-committee-composition-and-terms"
     :association-rule/title "FSC's Executive Committee is the chairman, his two deputies and six chamber chairmen taken in alphabetical order, the six serving one year and the chairman and deputies the full three-year session"
     :association-rule/association "fsc"
     :association-rule/isic "9411"
     :association-rule/country "SAU"
     :association-rule/kind :governance-program
     :association-rule/url "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
     :association-rule/url-provenance :official-fsc-org-sa-archived
     :association-rule/source-article "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
     :association-rule/source-quote "It consists of the chairman, his two deputies and six members of the chambers’ chairmen to be selected in the alphabetical order of the chambers. The Committee’s membership duration period is only one year for the six members, but as for the chairman and his deputies, it lasts throughout the council’s session of three years."
     :association-rule/date-unknown-because :source-states-a-standing-fact-without-a-date
     :association-rule/retrieved-at "2026-09-09"
     :association-rule/topic #{:board :governance}}
    {:association-rule/id "fsc.general-secretariat-is-the-executive-arm"
     :association-rule/title "The General Secretariat is FSC's executive arm and is headed by the Secretary General"
     :association-rule/association "fsc"
     :association-rule/isic "9411"
     :association-rule/country "SAU"
     :association-rule/kind :governance-program
     :association-rule/url "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
     :association-rule/url-provenance :official-fsc-org-sa-archived
     :association-rule/source-article "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
     :association-rule/source-quote "The General Secretariat of the Council is the executive arm that carries out the tasks and realizes the objectives of the Council. The General Secretariat is also the base of the institutional activities of the Council and is headed by the Secretary General."
     :association-rule/date-unknown-because :source-states-a-standing-fact-without-a-date
     :association-rule/retrieved-at "2026-09-09"
     :association-rule/topic #{:governance}}
    {:association-rule/id "fsc.thirty-two-national-committees"
     :association-rule/title "FSC hosts 32 national committees representing various sectors in the Kingdom"
     :association-rule/association "fsc"
     :association-rule/isic "9411"
     :association-rule/country "SAU"
     :association-rule/kind :governance-program
     :association-rule/url "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
     :association-rule/url-provenance :official-fsc-org-sa-archived
     :association-rule/source-article "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
     :association-rule/source-quote "There are 32 national committees representing various sectors in the Kingdom."
     :association-rule/date-unknown-because :source-states-a-standing-fact-without-a-date
     :association-rule/retrieved-at "2026-09-09"
     :association-rule/topic #{:committees :governance}}
    {:association-rule/id "fsc.thirty-one-saudi-foreign-business-councils"
     :association-rule/title "FSC enhances Saudi exports via 31 Saudi-foreign business councils"
     :association-rule/association "fsc"
     :association-rule/isic "9411"
     :association-rule/country "SAU"
     :association-rule/kind :governance-program
     :association-rule/url "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
     :association-rule/url-provenance :official-fsc-org-sa-archived
     :association-rule/source-article "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
     :association-rule/source-quote "In addition to fostering the Kingdom’s relations with its trade partners, worldwide, and enhancing Saudi exports via 31 Saudi-foreign business councils at FSC."
     :association-rule/date-unknown-because :source-states-a-standing-fact-without-a-date
     :association-rule/retrieved-at "2026-09-09"
     :association-rule/topic #{:international}}
    {:association-rule/id "fsc.chambers-formed-by-decision-of-the-minister"
     :association-rule/title "Saudi Chambers of Commerce and Industry are formed by a decision from the Minister of Commerce and Investment and are non-profit organizations"
     :association-rule/association "fsc"
     :association-rule/isic "9411"
     :association-rule/country "SAU"
     :association-rule/kind :governance-program
     :association-rule/url "https://web.archive.org/web/20230924134251/https://fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/?lang=en"
     :association-rule/url-provenance :official-fsc-org-sa-archived
     :association-rule/source-article "Federation of Saudi Chambers, 'FSC and Saudi Chambers of Commerce Relationship' (fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/), Wayback Machine snapshot of 24 September 2023"
     :association-rule/source-quote "Chambers of Commerce and Industry are formed by a decision from the Minister of Commerce and Investment. They are non-profit organizations that represent the interests of the business community within their jurisdiction, and covey their concerns to relevant bodies."
     :association-rule/date-unknown-because :source-states-a-standing-fact-without-a-date
     :association-rule/retrieved-at "2026-09-09"
     :association-rule/topic #{:governance :membership}}
    {:association-rule/id "fsc.chambers-have-legal-personality"
     :association-rule/title "Saudi Chambers of Commerce have their own legal personality and are represented by their board of directors before the judiciary"
     :association-rule/association "fsc"
     :association-rule/isic "9411"
     :association-rule/country "SAU"
     :association-rule/kind :governance-program
     :association-rule/url "https://web.archive.org/web/20230924134251/https://fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/?lang=en"
     :association-rule/url-provenance :official-fsc-org-sa-archived
     :association-rule/source-article "Federation of Saudi Chambers, 'FSC and Saudi Chambers of Commerce Relationship' (fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/), Wayback Machine snapshot of 24 September 2023"
     :association-rule/source-quote "Chambers of Commerce shall have their legal personality, and be represented by their board of directors before the judiciary and others."
     :association-rule/date-unknown-because :source-states-a-standing-fact-without-a-date
     :association-rule/retrieved-at "2026-09-09"
     :association-rule/topic #{:governance}}
    {:association-rule/id "fsc.umbrella-and-only-legitimate-representative"
     :association-rule/title "FSC describes itself as the umbrella and only legitimate representative of the Saudi business community in all its groups, sectors and regions"
     :association-rule/association "fsc"
     :association-rule/isic "9411"
     :association-rule/country "SAU"
     :association-rule/kind :governance-program
     :association-rule/url "https://web.archive.org/web/20230924134251/https://fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/?lang=en"
     :association-rule/url-provenance :official-fsc-org-sa-archived
     :association-rule/source-article "Federation of Saudi Chambers, 'FSC and Saudi Chambers of Commerce Relationship' (fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/), Wayback Machine snapshot of 24 September 2023"
     :association-rule/source-quote "The Federation of Saudi Chambers is the umbrella and only legitimate representative of the Saudi business community in all its various groups, sectors and regions"
     :association-rule/date-unknown-because :source-states-a-standing-fact-without-a-date
     :association-rule/retrieved-at "2026-09-09"
     :association-rule/topic #{:governance :membership}}
    {:association-rule/id "fsc.role-in-drafting-regulations-shura-and-bureau-of-experts"
     :association-rule/title "FSC participates in drafting regulations and decisions governing the Saudi business community through its membership in various committees, the Shura Council, and the Bureau of Experts"
     :association-rule/association "fsc"
     :association-rule/isic "9411"
     :association-rule/country "SAU"
     :association-rule/kind :governance-program
     :association-rule/url "https://web.archive.org/web/20230924134251/https://fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/?lang=en"
     :association-rule/url-provenance :official-fsc-org-sa-archived
     :association-rule/source-article "Federation of Saudi Chambers, 'FSC and Saudi Chambers of Commerce Relationship' (fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/), Wayback Machine snapshot of 24 September 2023"
     :association-rule/source-quote "The Federation of Saudi Chambers has the primary role in participating in the drafting of regulations and decisions governing and serving the Saudi business community through its membership in various committees, the Shura Council, and the Bureau of Experts."
     :association-rule/date-unknown-because :source-states-a-standing-fact-without-a-date
     :association-rule/retrieved-at "2026-09-09"
     :association-rule/topic #{:governance :public-policy}}
    {:association-rule/id "fsc.vision-realization-office-board-decision-m90-3"
     :association-rule/title "FSC's board of directors formed the Vision Realization Office (VRO) under the General Secretariat by decision No. M/90/3 dated 23/3/1438H"
     :association-rule/association "fsc"
     :association-rule/isic "9411"
     :association-rule/country "SAU"
     :association-rule/kind :governance-program
     :association-rule/url "https://web.archive.org/web/20230924144234/https://fsc.org.sa/about-fsc/introduction-about-csc/vision-2030/?lang=en"
     :association-rule/url-provenance :official-fsc-org-sa-archived
     :association-rule/source-article "Federation of Saudi Chambers, 'Vision 2030 -- Vision Realization Office (VRO)' (fsc.org.sa/about-fsc/introduction-about-csc/vision-2030/), Wayback Machine snapshot of 24 September 2023"
     :association-rule/source-quote "the Council of Saudi Chambers’ board of directors issued decision No. M/90/3 dated 23/3/1438H to form the Vision Realization Office (VRO) under its General Secretariat."
     :association-rule/date-unknown-because :source-dates-the-decision-in-hijri-only
     :association-rule/retrieved-at "2026-09-09"
     :association-rule/topic #{:governance :vision-2030}}]})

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
                 (count (get catalog "fsc")) " FSC entries, each citing a source "
                 "with the page and the verbatim span it rests on. Every source "
                 "is a Wayback snapshot because fsc.org.sa's deep pages now "
                 "return 404. "
                 "Extend `association.facts/catalog`, never fabricate an id/url.")})))

(defn by-topic [association topic]
  (filterv #(contains? (:association-rule/topic %) topic) (spec-basis association)))
