import unittest

from import_sheet_products import parse_merchant


class MerchantAssignmentTests(unittest.TestCase):
    def test_explicit_merchant_is_respected(self):
        self.assertEqual(parse_merchant("Merchant 4", "P01234"), "4")

    def test_invalid_explicit_merchant_defaults_to_five(self):
        self.assertEqual(parse_merchant("Merchant 8", "100123"), "5")

    def test_100_series_is_merchant_one(self):
        self.assertEqual(parse_merchant("", "100123"), "1")

    def test_p0_series_is_merchant_two(self):
        self.assertEqual(parse_merchant("", "P01234"), "2")

    def test_fochant_or_checking_warranty_is_merchant_three(self):
        self.assertEqual(parse_merchant("", "SKU-1", image="https://fochant.example/item.webp"), "3")
        self.assertEqual(parse_merchant("", "SKU-2", warranty="checking warranty"), "3")

    def test_numeric_merchant_four_codes(self):
        self.assertEqual(parse_merchant("", "1630"), "4")
        self.assertEqual(parse_merchant("", "1639"), "4")

    def test_p0_code_wins_over_a_numeric_name_suffix(self):
        self.assertEqual(parse_merchant("", "P08086"), "2")

    def test_unmatched_product_defaults_to_five(self):
        self.assertEqual(parse_merchant("", "OTHER-123"), "5")


if __name__ == "__main__":
    unittest.main()
