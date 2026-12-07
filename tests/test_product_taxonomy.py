import unittest
from product_taxonomy import classify_product

class TargetedTaxonomyRegressionTests(unittest.TestCase):
    def test_health_patch_misfile(self):
        self.assertEqual(classify_product("Home & Storage", "Height Growth Patch"),
                         ("Health & Beauty", "Growth & Support Products"))

    def test_digital_wristwatch_misfile(self):
        self.assertEqual(classify_product("Health & Beauty", "K-Sport digital wristwatch"),
                         ("Audio & Smartwatches", "Digital & Wristwatches"))

    def test_wristlet_pouch_not_haircare(self):
        self.assertEqual(classify_product("Health & Beauty", "Burgundy Woven Wristlet Pouch"),
                         ("Bags & Accessories", "Wristlet Bags & Pouches"))

    def test_jewelry_cleaning_machine(self):
        self.assertEqual(classify_product("Home Appliances", "Jewelry Cleaning Machine"),
                         ("Jewellery", "Jewellery Care & Cleaning"))

    def test_garbage_bags_and_holders_split(self):
        self.assertEqual(classify_product("Kitchen & Dining", "5PCS Drawstring Garbage Bag"),
                         ("Cleaning", "Garbage Bags & Bin Liners"))
        self.assertEqual(classify_product("Bags & Accessories", "Garbage Bag Holder"),
                         ("Home & Storage", "Waste Bag Holders & Hooks"))

    def test_travel_toothbrush_case(self):
        self.assertEqual(classify_product("Bathroom & Laundry", "Travel Toothbrush Case"),
                         ("Fashion & Travel", "Travel & Toiletry Cases"))

    def test_small_legacy_categories_normalize(self):
        self.assertEqual(classify_product("watch", "GP7 Mens Gold Chain Watch")[0], "Audio & Smartwatches")
        self.assertEqual(classify_product("Light", "Animal Design Mini Lamp")[0], "Lighting & Solar")

    def test_unrelated_title_not_broadly_reclassified(self):
        self.assertEqual(classify_product("Kitchen & Dining", "Stainless Steel Rice Spoon")[0], "Kitchen & Dining")

if __name__ == "__main__":
    unittest.main()


def test_mixed_electrical_kitchen_alias_is_home_appliances():
    assert classify_product("Electrical items / Kitchen", "2Kg Rice Cooker")[0] == "Home Appliances"
