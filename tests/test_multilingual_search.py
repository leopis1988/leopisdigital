from pathlib import Path
import subprocess


ROOT = Path(__file__).resolve().parents[1]


def test_sinhala_and_tamil_queries_expand_to_relevant_catalog_terms():
    script = r'''const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const source = fs.readFileSync("leopis-shop.js", "utf8");
const start = source.indexOf("const searchIndex = new Map();");
const end = source.indexOf("const waUrl =", start);
assert(start >= 0 && end > start, "search implementation block should exist");
const api = vm.runInNewContext(source.slice(start, end) +
  "\n({ buildSearchIndex, scoreSearch, normalizeSearch, SEARCH_STOP_WORDS_NORMALIZED });");
const products = [
  { id: "K1", name: "Kitchen Vegetable Chopper", category: "Home & Kitchen", subcategory: "Kitchen Tools", description: "Food preparation accessory" },
  { id: "P1", name: "Mobile Phone Case", category: "Electronics & Gadgets", subcategory: "Phone Accessories", description: "Protective case for smartphone" },
  { id: "C1", name: "USB Phone Charger", category: "Electronics & Gadgets", subcategory: "Chargers & Adapters", description: "Charging accessory" },
  { id: "F1", name: "Everyday Running Shoes", category: "Fashion & Travel", subcategory: "Shoes & Footwear", description: "Comfortable footwear" },
  { id: "B1", name: "Vitamin C Serum", category: "Health & Beauty", subcategory: "Skin Care", description: "Face care cosmetic" }
];
api.buildSearchIndex(products);
function score(product, input) {
  const terms = api.normalizeSearch(input).split(" ").filter(Boolean)
    .filter(term => !api.SEARCH_STOP_WORDS_NORMALIZED.has(term));
  return api.scoreSearch(product, terms.join(" "), terms);
}
const byId = Object.fromEntries(products.map(product => [product.id, product]));
assert(score(byId.K1, "சமையலறை பொருட்கள்") > 0, "Tamil kitchen query should find kitchen products");
assert.equal(score(byId.P1, "சமையலறை பொருட்கள்"), 0, "Tamil kitchen query must not return unrelated phone products");
assert(score(byId.K1, "මුළුතැන්ගෙයි භාණ්ඩ") > 0, "Sinhala kitchen query should find kitchen products");
assert(score(byId.P1, "கைபேசி") > 0, "Tamil mobile-phone query should find phone products");
assert(score(byId.P1, "ජංගම දුරකථනය") > 0, "Sinhala mobile-phone query should find phone products");
assert(score(byId.C1, "சார்ஜர்") > 0, "Tamil charger query should find chargers");
assert(score(byId.C1, "චාජරය") > 0, "Sinhala charger query should find chargers");
assert(score(byId.B1, "அழகு") > 0, "Tamil beauty query should find beauty products");
assert(score(byId.B1, "රූපලාවණ්‍ය") > 0, "Sinhala beauty query should find beauty products");
assert(score(byId.F1, "சமையலறை") === 0, "Tamil kitchen query must not return unrelated footwear");
console.log("Sinhala/Tamil search expansion regression checks passed");
'''
    result = subprocess.run(
        ["node", "-e", script],
        cwd=ROOT,
        capture_output=True,
        text=True,
        check=False,
    )
    assert result.returncode == 0, result.stdout + result.stderr
    assert "passed" in result.stdout
