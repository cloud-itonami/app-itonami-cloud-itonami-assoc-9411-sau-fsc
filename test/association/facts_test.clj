(ns association.facts-test
  (:require [clojure.test :refer [deftest is]]
            [association.facts :as facts]))

(deftest fsc-has-spec-basis
  (let [sb (facts/spec-basis "fsc")]
    (is (= 2 (count sb)))
    (is (every? #(= "9411" (:association-rule/isic %)) sb))
    (is (every? #(= "SAU" (:association-rule/country %)) sb))))

(deftest unknown-association-has-no-spec-basis
  (is (nil? (facts/spec-basis "cibn")))
  (is (nil? (facts/spec-basis "zzz"))))

(deftest coverage-is-honest
  (let [c (facts/coverage ["fsc" "cibn"])]
    (is (= 2 (:requested c)))
    (is (= 1 (:covered c)))
    (is (= ["cibn"] (:missing-associations c)))))

(deftest by-topic-filters
  (is (= 2 (count (facts/by-topic "fsc" :governance))))
  (is (empty? (facts/by-topic "fsc" :labor)))
  (is (empty? (facts/by-topic "cibn" :governance))))
