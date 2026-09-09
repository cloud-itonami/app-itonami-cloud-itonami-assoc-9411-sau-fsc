(ns association.facts-test
  (:require [clojure.string :as str]
            [clojure.test :refer [deftest is testing]]
            [association.facts :as facts]))

(deftest fsc-has-spec-basis
  (let [sb (facts/spec-basis "fsc")]
    (is (= 14 (count sb)))
    (is (every? #(= "9411" (:association-rule/isic %)) sb))
    (is (every? #(= "SAU" (:association-rule/country %)) sb))))

(deftest ids-are-unique-and-namespaced
  (let [ids (map :association-rule/id (facts/spec-basis "fsc"))]
    (is (= (count ids) (count (distinct ids))))
    (is (every? #(str/starts-with? % "fsc.") ids))))

(deftest every-entry-cites-a-source-it-can-be-checked-against
  ;; The two entries this catalog shipped with cited a path that now 404s, and
  ;; nothing here noticed, because reachability was never asserted and a quote
  ;; was never recorded. Both halves are required now: the page, and the span.
  (doseq [e (facts/spec-basis "fsc")]
    (testing (:association-rule/id e)
      (is (str/starts-with? (:association-rule/url e) "https://"))
      (is (seq (:association-rule/source-quote e)))
      (is (seq (:association-rule/source-article e)))
      (is (keyword? (:association-rule/url-provenance e))))))

(deftest a-date-is-either-given-or-explained
  (doseq [e (facts/spec-basis "fsc")]
    (testing (:association-rule/id e)
      (let [d (or (:association-rule/established-date e)
                  (:association-rule/last-revised-date e))]
        (if d
          (is (keyword? (:association-rule/date-precision e))
              "a dated entry says how precisely the source dates it")
          (is (keyword? (:association-rule/date-unknown-because e))
              "an undated entry says why the source gives no date"))))))

(deftest unknown-association-has-no-spec-basis
  (is (nil? (facts/spec-basis "cibn")))
  (is (nil? (facts/spec-basis "zzz"))))

(deftest coverage-is-honest
  (let [c (facts/coverage ["fsc" "cibn"])]
    (is (= 2 (:requested c)))
    (is (= 1 (:covered c)))
    (is (= ["cibn"] (:missing-associations c)))))

(deftest by-topic-filters
  (is (= 13 (count (facts/by-topic "fsc" :governance))))
  (is (= 3 (count (facts/by-topic "fsc" :board))))
  (is (= 3 (count (facts/by-topic "fsc" :membership))))
  (is (= 1 (count (facts/by-topic "fsc" :international))))
  (is (empty? (facts/by-topic "fsc" :labor)))
  (is (empty? (facts/by-topic "cibn" :governance))))
