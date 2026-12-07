from decimal import Decimal

from generate_seo_pages import product_description, usable_description


def test_unverified_island_wide_delivery_claim_is_removed_from_product_copy():
    product = {
        "id": "52-NEW-ARIVVAL-FINIPO-DRESS",
        "name": "New arivval finipo dress",
        "description": "All size available. Island wide caze on dlivery available",
    }
    assert usable_description(product) == "All size available."
    assert "island" not in product_description(product, Decimal("5420")).lower()


def test_safe_product_details_are_retained():
    product = {"id": "A1", "name": "Travel Bottle", "description": "500 ml bottle. Stainless steel body."}
    assert usable_description(product) == "500 ml bottle. Stainless steel body."
